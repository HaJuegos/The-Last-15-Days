import * as mc from "@minecraft/server";

import { afterEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

import { DebuffId, PersistentTimerData, PersistentTimerId } from "../customTypes";

/**
 * Clase principal encargada de la centralizacion de los timers para la persistencia de contadores y estructura sistematizada y centralizada.
 * @class GlobalTimersTL15DManager
 * @author HaJuegos - 30-12-2026
 * @export
 */
class GlobalTimersTL15DManager {
    /**
     * Variable general para la configuracion de timers persistentes en todo el add-on.
     * @type {Record<PersistentTimerId, { secondsScore: string; minutesScore?: string; comboScore?: string; }>}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly timersConfig: Record<PersistentTimerId, { secondsScore: string; minutesScore?: string; comboScore?: string; }> = {
        dolphin: {
            secondsScore: 'ha:dolphin_s',
            minutesScore: 'dolphinTimer'
        },
        bear_trap: {
            secondsScore: 'timerBearTrap'
        },
        debuff_abyssal: {
            secondsScore: 'ha:abyssal_s',
            minutesScore: 'abyssalTimer',
            comboScore: 'abyssalCombo'
        },
        debuff_colossus: {
            secondsScore: 'ha:colossus_s',
            minutesScore: 'colossusTimer',
            comboScore: 'colossusCombo'
        },
        debuff_hunger: {
            secondsScore: 'ha:hunger_s',
            minutesScore: 'hungerTimer',
            comboScore: 'hungerCombo'
        },
        debuff_shadows: {
            secondsScore: 'ha:shadows_s',
            minutesScore: 'shadowsTimer',
            comboScore: 'shadowsCombo'
        },
        debuff_soul: {
            secondsScore: 'ha:soul_s',
            minutesScore: 'soulTimer',
            comboScore: 'soulCombo'
        },
        debuff_fury: {
            secondsScore: 'ha:fury_s',
            minutesScore: 'furyTimer',
            comboScore: 'furyCombo'
        },
        debuff_void: {
            secondsScore: 'ha:void_s',
            minutesScore: 'voidTimer',
            comboScore: 'voidCombo'
        }
    };

    /**
     * Variable de los IDs de los debuffs a considerar en el add-on.
     * @type {readonly DebuffId[]}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly debuffIds: readonly DebuffId[] = [
        'abyssal',
        'colossus',
        'hunger',
        'shadows',
        'soul',
        'fury',
        'void'
    ];

    /**
     * Variable general que contiene los timers activos por jugador persistente en el add-on.
     * @type {Map<string, Map<PersistentTimerId, PersistentTimerData>>}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly activeTimers: Map<string, Map<PersistentTimerId, PersistentTimerData>> = new Map<string, Map<PersistentTimerId, PersistentTimerData>>();

    /**
     * Lista de permisos que activa y desactiva la trampa de osos.
     * @type {mc.InputPermissionCategory[]}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly bearTrapPermissions: mc.InputPermissionCategory[] = [
        mc.InputPermissionCategory.Movement,
        mc.InputPermissionCategory.Sneak,
        mc.InputPermissionCategory.Mount,
        mc.InputPermissionCategory.Jump,
        mc.InputPermissionCategory.Dismount
    ];

    /**
     * Parametros principales de la clase cuando es llamada o inicializada.
     * @author HaJuegos - 30-12-2026
     * @constructor
     */
    constructor () {
        this.registerTimerEvents();
        this.registerPlayerEvents();
        this.startTimersLoop();
        this.startBearTrapLoop();
    }

    // Logica interna

    /**
     * Metodo auxiliar que registra los sensores principales de los eventos de timers a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private registerTimerEvents(): void {
        worldToolsSimplified.listenerScriptEvents(({ id, sourceEntity, message: msg }) => {
            if (!(sourceEntity instanceof mc.Player)) return;
            if (!sourceEntity.isValid) return;

            const ply = sourceEntity;

            switch (id) {
                case 'ha:timer_dolphin_add': {
                    const data = this.addTime(ply, 'dolphin', 180);
                    const minutes = Math.ceil((data.deadline - Date.now()) / 60000);

                    ply.sendMessage({ rawtext: [{ translate: 'chat.system.hit_by_dolphin', with: { rawtext: [{ text: `${minutes}` }] } }] });
                } break;
                case 'ha:timer_sync': {
                    this.syncPlayerTimers(ply);
                } break;
                case 'ha:timer_debuff_add': {
                    const [rawId, rawAssignment] = msg.trim().split(/\s+/);
                    const debuffId = rawId as DebuffId;
                    const assignment = Number(rawAssignment);

                    if (!this.debuffIds.includes(debuffId)) return;
                    if (!Number.isSafeInteger(assignment)) return;

                    const current = worldToolsSimplified.getScoreInObj(ply, 'ha:stack_debuffs');

                    if (assignment !== current + 1) return;

                    this.addDebuff(ply, debuffId);

                    worldToolsSimplified.changeScoreInObj(ply, 'ha:stack_debuffs', 'set', assignment);
                } break;
                case 'ha:timer_bear_trap_add': {
                    this.addBearTrap(ply);
                } break;
            }
        });
    }

    /**
     * Metodo auxiliar que registra los eventos principales de los sensores para jugadores.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private registerPlayerEvents(): void {
        worldToolsSimplified.setRun(() => {
            for (const ply of mc.world.getAllPlayers()) {
                this.syncPlayerTimers(ply);
            }
        });

        afterEventsSimplified.onPlayerSpawns(({ player: ply }) => {
            if (!ply.isValid) return;

            this.syncPlayerTimers(ply);
        });

        mc.world.afterEvents.playerLeave.subscribe(({ playerId }) => {
            this.activeTimers.delete(playerId);
        });
    }

    /**
     * Metodo auxiliar que actualiza los scores de los timers persistentes en cuestion.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @param {PersistentTimerId} id ID del timer a considerar.
     * @param {number} seconds Segundos a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026 
     * @private
     */
    private updateTimerScores(ply: mc.Player, id: PersistentTimerId, seconds: number): void {
        const config = this.timersConfig[id];

        if (!config) return;

        const updateScore = (objective: string, value: number) => {
            const current = worldToolsSimplified.getScoreInObj(ply, objective);

            if (current === value) return;

            worldToolsSimplified.changeScoreInObj(ply, objective, 'set', value);
        };

        updateScore(config.secondsScore, seconds);

        if (config.minutesScore) {
            updateScore(config.minutesScore, Math.ceil(seconds / 60));
        }

        if (config.comboScore) {
            const data = this.activeTimers.get(ply.id)?.get(id);

            updateScore(config.comboScore, seconds > 0 ? data?.combo ?? 0 : 0);
        }
    }

    /**
     * Metodo auxiliar general que sincroniza y mantiene a regla los timers persistentes.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private syncPlayerTimers(ply: mc.Player): void {
        if (!ply.isValid) return;

        const timers = new Map<PersistentTimerId, PersistentTimerData>();
        const now = Date.now();

        this.activeTimers.set(ply.id, timers);

        for (const id of Object.keys(this.timersConfig) as PersistentTimerId[]) {
            const data = this.getTimer(ply, id);

            if (!data) {
                this.updateTimerScores(ply, id, 0);
                continue;
            }

            if (data.deadline <= now) {
                this.removeTimer(ply, id);
                continue;
            }

            timers.set(id, data);

            if (id == 'bear_trap') {
                this.lockBearTrap(ply);
            }

            if (id.startsWith('debuff_')) {
                const debuffId = id.slice(7);

                ply.addTag(`ha:restore_debuff_${debuffId}`);
            }

            const seconds = Math.ceil((data.deadline - now) / 1000);

            this.updateTimerScores(ply, id, seconds);
        }
    }

    /**
     * Metodo auxiliar que inicializa el timer general para los timers persistentes creados.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private startTimersLoop(): void {
        worldToolsSimplified.setLoop(() => {
            const now = Date.now();

            for (const ply of mc.world.getAllPlayers()) {
                const timers = this.activeTimers.get(ply.id);

                if (!timers?.size) continue;

                for (const [id, data] of timers) {
                    if (id == 'bear_trap') continue;

                    const remaining = data.deadline - now;

                    if (remaining <= 0) {
                        this.removeTimer(ply, id);
                        continue;
                    }

                    const seconds = Math.ceil(remaining / 1000);

                    this.updateTimerScores(ply, id, seconds);
                }
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));
    }

    /**
     * Metodo auxiliar que procesa el daño por separado de los demas timers sin necesidad de desfases.
     * @returns {void}
     * @author HaJuegos - 30-12-2026 
     * @private
     */
    private startBearTrapLoop(): void {
        worldToolsSimplified.setLoop(() => {
            const now = Date.now();

            for (const ply of mc.world.getAllPlayers()) {
                const data = this.activeTimers.get(ply.id)?.get('bear_trap');

                if (!data) continue;

                const remaining = data.deadline - now;

                if (remaining <= 0) {
                    this.removeTimer(ply, 'bear_trap');
                    continue;
                }

                this.updateBearTrapDamage(ply, data);
                this.updateTimerScores(ply, 'bear_trap', Math.ceil(remaining / 1000));
            }
        }, 2);
    }

    // Funciones principales y auxiliares

    /**
     * Metodo publico principal encargado de obtener el tiempo restante de un timer.
     * @param {mc.Player} ply Jugador en concreto a revisar.
     * @param {PersistentTimerId} id ID del timer a revisar.
     * @returns {(PersistentTimerData | undefined)} Devuelve los datos del timer en concreto, si tiene.
     * @author HaJuegos - 30-12-2026 
     * @public
     */
    public getTimer(ply: mc.Player, id: PersistentTimerId): PersistentTimerData | undefined {
        const raw = ply.getDynamicProperty(`ha:persistent_${id}`);

        if (typeof raw !== 'string') return undefined;

        try {
            const data = JSON.parse(raw) as PersistentTimerData;

            if (!data || !Number.isFinite(data.deadline)) {
                return undefined;
            }

            return data;
        } catch (e) {
            return undefined;
        }
    }

    /**
     * Metodo publico principal encargado de guardar un tiempo nuevo restante a un timer en concreto.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {PersistentTimerId} id ID del timer a considerar.
     * @param {PersistentTimerData} data Datos nuevos a implementar del timer en concreto.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @public
     */
    public saveTimer(ply: mc.Player, id: PersistentTimerId, data: PersistentTimerData): void {
        ply.setDynamicProperty(`ha:persistent_${id}`, JSON.stringify(data));

        if (!this.activeTimers.has(ply.id)) {
            this.activeTimers.set(ply.id, new Map());
        }

        this.activeTimers.get(ply.id)!.set(id, data);

        const seconds = Math.max(0, Math.ceil((data.deadline - Date.now()) / 1000));

        this.updateTimerScores(ply, id, seconds);
    }

    /**
     * Metodo publico principal que añade nuevo tiempo en concreto a un timer persistente.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {PersistentTimerId} id ID del timer a considerar.
     * @param {number} seconds Segundos a añadir del timer.
     * @returns {PersistentTimerData} Devuelve los datos nuevos implementados del timer.
     * @author HaJuegos - 30-12-2026 
     * @public
     */
    public addTime(ply: mc.Player, id: PersistentTimerId, seconds: number): PersistentTimerData {
        if (!Number.isFinite(seconds) || seconds <= 0) {
            throw new Error(`[CATLOG] Error: Se intento añadir tiempo en un timer con duración inválida para ${id}.`);
        }

        const now = Date.now();
        const saved = this.getTimer(ply, id);
        const active = saved && saved.deadline > now ? saved : undefined;
        const data: PersistentTimerData = { ...active, deadline: (active?.deadline ?? now) + seconds * 1000 };

        this.saveTimer(ply, id, data);

        return data;
    }

    /**
     * Metodo auxiliar general que añade los eventos de los debuffs y sus respectivos timers.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {DebuffId} debuffId ID del debuff a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private addDebuff(ply: mc.Player, debuffId: DebuffId): void {
        const id: PersistentTimerId = `debuff_${debuffId}`;
        const saved = this.getTimer(ply, id);
        const now = Date.now();
        const active = saved && saved.deadline > now ? saved : undefined;
        const data: PersistentTimerData = {
            deadline: (active?.deadline ?? now) + 600_000,
            combo: Math.min((active?.combo ?? 0) + 1, 6)
        };

        this.saveTimer(ply, id, data);
        worldToolsSimplified.changeScoreInObj(ply, `ha:${debuffId}_rev`, 'add', 1);
        ply.addTag(`ha:apply_debuff_${debuffId}`);
    }

    /**
     * Metodo auxiliar general que añade los eventos del timer respecto a la trampa de osos.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private addBearTrap(ply: mc.Player): void {
        const saved = this.getTimer(ply, 'bear_trap');
        const now = Date.now();
        const permissions = saved?.permissions ?? this.bearTrapPermissions.map(category =>
            ply.inputPermissions.isPermissionCategoryEnabled(category)
        );

        const data: PersistentTimerData = {
            deadline: Math.max(now, saved?.deadline ?? now) + 5000,
            permissions,
            lastDamage: saved?.lastDamage ?? 0
        };

        this.saveTimer(ply, 'bear_trap', data);

        this.lockBearTrap(ply);

        ply.removeTag('ha:bear_trap_clear');
        ply.addTag('ha:bear_trap_notify');

        this.updateBearTrapDamage(ply, data);
    }

    /**
     * Metodo auxiliar que ejecuta los eventos cuando la trampa de osos inicia.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private lockBearTrap(ply: mc.Player): void {
        for (const category of this.bearTrapPermissions) {
            ply.inputPermissions.setPermissionCategory(category, false);
        }

        ply.addTag('ha:bear_trap_active');
    }

    /**
     * Metodo auxiliar que ejecuta los eventos cuando una trampa de osos a terminado.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @param {PersistentTimerData} data Datos del timer a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private unlockBearTrap(ply: mc.Player, data: PersistentTimerData): void {
        this.bearTrapPermissions.forEach((category, index) => {
            ply.inputPermissions.setPermissionCategory(category, data.permissions?.[index] ?? true);
        });

        ply.removeTag('ha:bear_trap_active');
        ply.removeTag('ha:bear_trap_notify');
        ply.addTag('ha:bear_trap_clear');
    }

    /**
     * Metodo publico principal encargado de eliminar un timer ya pasado o sus datos relacionados.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {PersistentTimerId} id ID del timer a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026 
     * @public
     */
    public removeTimer(ply: mc.Player, id: PersistentTimerId): void {
        const data = this.activeTimers.get(ply.id)?.get(id) ?? this.getTimer(ply, id);

        if (id === 'bear_trap' && data) {
            this.unlockBearTrap(ply, data);
        }

        if (id.startsWith('debuff_') && data) {
            const debuffId = id.slice(7);

            ply.removeTag(`ha:apply_debuff_${debuffId}`);
            ply.removeTag(`ha:restore_debuff_${debuffId}`);
            ply.addTag(`ha:clear_debuff_${debuffId}`);

            worldToolsSimplified.changeScoreInObj(ply, `ha:${debuffId}_rev`, 'add', 1);
        }

        ply.setDynamicProperty(`ha:persistent_${id}`, undefined);
        this.activeTimers.get(ply.id)?.delete(id);
        this.updateTimerScores(ply, id, 0);
    }

    /**
     * Metodo auxiliar general que actualiza el estado de daño a los jugadores con una trampa de osos activa.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {PersistentTimerData} data Datos a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private updateBearTrapDamage(ply: mc.Player, data: PersistentTimerData): void {
        const now = Date.now();

        if (data.deadline <= now) return;
        if (now - (data.lastDamage ?? 0) < 1000) return;

        data.lastDamage = now;
        ply.setDynamicProperty('ha:persistent_bear_trap', JSON.stringify(data));
        ply.playSound('random.click', { pitch: 1.5 });
        ply.applyDamage(2, { cause: mc.EntityDamageCause.thorns, damagingEntity: ply });
    }
}

export const globalTimersTL15D = new GlobalTimersTL15DManager();