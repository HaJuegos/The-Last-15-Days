import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { afterEventsSimplified, beforeEventsSimplified, customEventsManager, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase hijo que controla los eventos relacionados con los jugadores.
 * @author HaJuegos - 11-03-2026
 */
class PlyEventsManager {
    /**
     * Eventos iniciales de la clase cuando es llamada o inicializada.
     * @constructor
     */
    constructor () {
        this.blockCenterEnd();
        this.bearTrapSystem();
        this.onHitSystem();
        this.breakBlocks();
        this.crownEffctsEvn();
        this.itemsSystem();
        this.parrySystem();
        this.dolphinSystem();
        this.staticEvents();
        this.bruteMsgDeath();
    }

    /**
     * Metodo auxiliar que bloquea y avisa que no se puede poner bloques en el centro de la isla del End.
     * @returns {void}
     * @author HaJuegos - 26-08-2026
     * @private
     */
    private blockCenterEnd(): void {
        beforeEventsSimplified.onInteractBlock((args) => {
            const { block, player: ply, isFirstEvent: firstAttpm } = args;
            const dime = block.dimension;

            if (dime.id == vanilla.MinecraftDimensionTypes.TheEnd) {
                const coords = block.location;
                const radCenter = 0;
                const distanceCenter = Math.hypot(coords.x, coords.z);
                const isCenter = distanceCenter <= radCenter;

                if (isCenter) {
                    args.cancel = true;

                    if (firstAttpm) {
                        worldToolsSimplified.setRun(() => {
                            if (!ply.isValid) return;

                            ply.sendMessage({ rawtext: [{ translate: 'chat.system.error.noplaceblock_center_end' }] });
                            ply.playSound('ui.error_sound');
                        });
                    }
                }
            }
        });

        beforeEventsSimplified.onPlaceBlock((args) => {
            const { block, player: ply } = args;
            const dime = block.dimension;

            if (dime.id == vanilla.MinecraftDimensionTypes.TheEnd) {
                const coords = block.location;
                const radCenter = 0;
                const distanceCenter = Math.hypot(coords.x, coords.z);
                const isCenter = distanceCenter <= radCenter;

                if (isCenter) {
                    args.cancel = true;

                    worldToolsSimplified.setRun(() => {
                        if (!ply.isValid) return;

                        ply.sendMessage({ rawtext: [{ translate: 'chat.system.error.noplaceblock_center_end' }] });
                        ply.playSound('ui.error_sound');
                    });
                }
            }
        });
    }

    /**
     * Sistema de parrys curioso para los proyectiles que se pueden devolver.
     * @returns {void}
     * @author HaJuegos - 29-07-2026
     * @private
     */
    private parrySystem(): void {
        afterEventsSimplified.onHitEntity((args) => {
            const hitEntity = args.hitEntity;
            const sourceEntity = args.damagingEntity;

            if (!hitEntity.isValid) return;

            if (hitEntity.typeId == 'ha:dynamite' && (sourceEntity instanceof mc.Player)) {
                const variant = hitEntity.getComponent(mc.EntityComponentTypes.SkinId)?.value as number;
                const dime = hitEntity.dimension;

                if (variant != 1) return;
                if (hitEntity.isOnGround) return;

                const viewDirection = sourceEntity.getViewDirection();
                const parryPower = 2.5;

                const impulseVector = {
                    x: viewDirection.x * parryPower,
                    y: viewDirection.y * parryPower,
                    z: viewDirection.z * parryPower
                };

                hitEntity.clearVelocity();
                hitEntity.applyImpulse(impulseVector);
                hitEntity.applyImpulse(impulseVector);
                hitEntity.triggerEvent('ha:convert_to_player');

                dime.playSound("mob.dynamite.parried", sourceEntity.location);
                dime.spawnParticle("minecraft:critical_hit_emitter", hitEntity.location);
            }
        });
    }

    /**
     * Timer que controla el tiempo de estadia de una trampa de oso pegada a un jugador y sus respectivos eventos.
     * @returns {void}
     * @author HaJuegos - 09-06-2026
     * @private
     */
    private bearTrapSystem(): void {
        afterEventsSimplified.onPlayerSpawns((args) => {
            const ply = args.player;
            const scnds = (worldToolsSimplified.getScoreInObj(ply, 'timerBearTrap') as number ?? 0);

            if (scnds > 0) {
                this.timerBearTrap(ply, scnds, false);
            }
        });

        worldToolsSimplified.setLoop(() => {
            const plys = mc.world.getAllPlayers();

            for (const ply of plys) {
                if (ply.hasTag('hasBearTrap')) {
                    ply.removeTag('hasBearTrap');
                    ply.setDynamicProperty('ha:timer_bear_trap', undefined);

                    const scnds = (worldToolsSimplified.getScoreInObj(ply, 'timerBearTrap') as number ?? 0);

                    this.timerBearTrap(ply, scnds, true);
                }
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));
    }

    /**
     * Metodo principal que controla los eventos del timer del delfin en caso de ser necesario.
     * @author HaJuegos - 05-04-2026
     * @private
     */
    private dolphinSystem(): void {
        afterEventsSimplified.onPlayerSpawns((args) => {
            const ply = args.player;
            const mns = (worldToolsSimplified.getScoreInObj(ply, 'dolphinTimer') as number ?? 0);

            if (mns > 0) {
                this.timerDolphinSystem(ply, mns, false);
            }
        });

        worldToolsSimplified.setLoop(() => {
            const plys = mc.world.getAllPlayers();

            for (const ply of plys) {
                if (ply.hasTag('hasDolphinDamage')) {

                    ply.removeTag('hasDolphinDamage');
                    ply.setDynamicProperty('ha:timer_dolphin', undefined);

                    const mns = (worldToolsSimplified.getScoreInObj(ply, 'dolphinTimer') as number ?? 0);

                    this.timerDolphinSystem(ply, mns, true);
                }
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));
    }

    /**
     * Metodo auxiliar que controla los mensajes randoms que envia el piglin brute al matar a un jugador.
     * @returns {void}
     * @author HaJuegos - 07-08-2026
     * @private
     */
    private bruteMsgDeath(): void {
        afterEventsSimplified.onEntityDie((args) => {
            const deathEntity = args.deadEntity;
            const source = args.damageSource;
            const sourceEntity = source.damagingEntity;

            if ((deathEntity instanceof mc.Player) && (sourceEntity && sourceEntity.typeId == vanilla.MinecraftEntityTypes.PiglinBrute)) {
                if (!sourceEntity.isValid) return;

                const listOfMsg: string[] = [
                    'chat.random_msg_brute.msg1',
                    'chat.random_msg_brute.msg2',
                    'chat.random_msg_brute.msg3',
                    'chat.random_msg_brute.msg4',
                    'chat.random_msg_brute.msg5',
                    'chat.random_msg_brute.msg6',
                    'chat.random_msg_brute.msg7',
                    'chat.random_msg_brute.msg8',
                    'chat.random_msg_brute.msg9',
                    'chat.random_msg_brute.msg10'
                ];
                const randomI = Math.floor(Math.random() * listOfMsg.length);

                worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: `${listOfMsg[randomI]}` }] });
            }
        });
    }

    /**
     * Metodo auxiliar que controla la logica del timer del delfin en estado de loop para cada jugador.
     * @param {mc.Player} ply Jugador en concreto a analizar.
     * @param {number} mns Minutos a tener en cuenta.
     * @param {boolean} restart Si requiere o no un reinicio forzado para empezar desde un nuevo punto de partida.
     * @returns {void}
     * @private
     * @author HaJuegos - 26-06-2026
     */
    private timerDolphinSystem(ply: mc.Player, mns: number, restart: boolean): void {
        customEventsManager.startTimerLocal({
            sourcePly: ply,
            timerId: 'ha:timer_dolphin',
            initialMns: mns,
            forceRestart: restart,
            onTimerStarts: (ply) => {
                ply.sendMessage({ rawtext: [{ translate: 'chat.system.hit_by_dolphin', with: { rawtext: [{ text: `${mns}` }] } }] });
            },
            onSecondPass: (ply, timer) => {
                ply.onScreenDisplay.setActionBar({
                    rawtext: [
                        {
                            translate: 'ui.system.dolphin_timer',
                            with: { rawtext: [{ text: `${timer}` }] }
                        }
                    ]
                });

                ply.playSound('random.click', { pitch: 1.5 });
                ply.triggerEvent('ha:set_remove_breath');
            },
            onMinutePass: (ply) => {
                worldToolsSimplified.changeScoreInObj(ply, 'dolphinTimer', 'add', -1);
            },
            onTimerEnds: (ply) => {
                ply.triggerEvent('ha:set_normal_breath');
            }
        });
    }

    /**
     * Metodo principal que contiene la logicas de cuando un jugador rompe un bloque en concreto y pasan cosas.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private breakBlocks(): void {
        beforeEventsSimplified.onBreakBlock((args) => {
            const block = args.block;
            const ply = args.player;

            switch (block.typeId) {
                case vanilla.MinecraftBlockTypes.DeepslateDiamondOre:
                case vanilla.MinecraftBlockTypes.DiamondOre: {
                    worldToolsSimplified.setRun(() => {
                        ply.applyDamage(4, { cause: mc.EntityDamageCause.sonicBoom });
                    });
                } break;
                case vanilla.MinecraftBlockTypes.AncientDebris: {
                    const dime = block.dimension;
                    const coords = block.location;

                    worldToolsSimplified.setRun(() => {
                        dime.setBlockType(coords, vanilla.MinecraftBlockTypes.FlowingLava);
                        dime.spawnEntity('minecraft:silverfish', coords, { spawnEvent: 'minecraft:entity_spawned' });
                    });
                } break;
                case vanilla.MinecraftBlockTypes.ReinforcedDeepslate: {
                    const dime = ply.dimension;
                    const item = new mc.ItemStack(vanilla.MinecraftItemTypes.ReinforcedDeepslate, 1);

                    worldToolsSimplified.setRun(() => {
                        dime.spawnItem(item, block.location);
                    });
                } break;
            }
        });
    }

    /**
     * Metodo auxiliar que contiene los eventos relacionados cuando un jugador exclusivamente usa un totem.
     * @returns {void}
     * @author HaJuegos - 03-12-2026
     * @private
     */
    private crownEffctsEvn(): void {
        const setEffecs = ((entity: mc.Player, dime: mc.Dimension) => {
            if (entity.hasTag('crownInInv')) {
                worldToolsSimplified.setRun(() => {
                    if (dime.id == 'minecraft:nether' || dime.id == 'minecraft:the_end') {
                        entity.runCommand(`effect @s resistance 12 1 true`);
                        entity.runCommand(`effect @s strength 12 1 true`);
                    }

                    entity.runCommand(`effect @s fire_resistance 12 0 true`);
                });
            }
        });

        worldToolsSimplified.setLoop(() => {
            const allPlys = worldToolsSimplified.getAllPlysGlobal();

            if (!allPlys || allPlys.length <= 0) return;

            for (const ply of allPlys) {
                setEffecs(ply, ply.dimension);
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));
    }

    /**
     * Metodo principal que controla los eventos principales de los items vanilla en caso de usarse en un jugador.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private itemsSystem(): void {
        /**
         * Lista de items a obtener para la reliquia.
         * @type {Record<string, string>}
         * @author HaJuegos - 24-12-2026
         */
        const infernalItems: Record<string, string> = {
            'ha:infernal_gem_blaze': 'hasBlaze',
            'ha:infernal_gem_piglin': 'hasPiglin',
            'ha:infernal_gem_magma': 'hasMagma',
            'ha:soul_fire': 'hasGhast',
            'ha:infernal_crown_empty': 'hasWither'
        };

        /**
         * Todos los items de la armadura cautelosa a conseguir.
         * @type {Record<string, string>}
         * @author HaJuegos - 07-06-2026
         */
        const cautiousItems: Record<string, string> = {
            'ha:cautious_helmet': 'hasCHelmet',
            'ha:cautious_chestplate': 'hasCChestplate',
            'ha:cautious_leggings': 'hasCLeggings',
            'ha:cautious_boots': 'hasCBoots'
        };

        beforeEventsSimplified.onUseItem((args) => {
            const item = args.itemStack;
            const ply = args.source;

            switch (item.typeId) {
                case vanilla.MinecraftItemTypes.EnderPearl: {
                    const health = ply.getComponent(mc.EntityComponentTypes.Health);

                    if (!health) return;

                    const actualH = health.currentValue;

                    worldToolsSimplified.setRun(() => {
                        const cooldownCompo = item.getComponent('cooldown') as mc.ItemCooldownComponent;
                        const remainsColdown = cooldownCompo.getCooldownTicksRemaining(ply);

                        if (remainsColdown < 18) return;

                        ply.applyDamage(actualH / 2, { cause: mc.EntityDamageCause.sonicBoom });
                    });
                } break;
                case 'ha:invocation_skull': {
                    const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container as mc.Container;
                    const actualSlot = ply.selectedSlotIndex;

                    worldToolsSimplified.setRun(() => {
                        inv.setItem(actualSlot, undefined);

                        ply.spawnParticle('minecraft:totem_particle', ply.location);
                        ply.dimension.playSound('random.totem', ply.location);
                        ply.applyDamage(2, { cause: mc.EntityDamageCause.fall });
                        ply.triggerEvent('minecraft:gain_raid_omen');
                        ply.addEffect('trial_omen', worldToolsSimplified.convertSecondsToTicks(900));
                    });
                } break;
            }
        });

        afterEventsSimplified.onPlyInvChange((args) => {
            const { player: ply, itemStack: item } = args;

            if (item) {
                const id = item.typeId;

                this.newTotalItemGet(ply, id, (infernalItems as Record<string, string>)[id], 'infernalCount', 'chat.system.get_infernal_item');
                this.newTotalItemGet(ply, id, (cautiousItems as Record<string, string>)[id], 'cautiousCount', 'chat.system.get_cautious_item');
            }

            if (!customEventsManager.plyHasItems(ply, 'ha:infernal_crown', true)) {
                ply.removeTag('crownInInv');
                return;
            }

            if (!ply.hasTag('hasCrown')) {
                ply.addTag('hasCrown');

                worldToolsSimplified.sendMessageGlobal({
                    rawtext: [{
                        translate: 'chat.system.get_infernal_crown',
                        with: { rawtext: [{ text: ply.name }, { translate: 'item.ha:infernal_crown.name' }] }
                    }]
                });

                ply.runCommand(`execute as @a at @s run playsound mob.guardian.death @s ~~~ 1 0.85`);
            }

            ply.addTag('crownInInv');
        });
    }

    /**
     * Metodo privado auxiliar que controla la logica de registro de un nuevo item total obtenido.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @param {string} itemId ID del item a considerar.
     * @param {(string | undefined)} tag (Opcional) Tag a adicionar en concreto.
     * @param {string} objective Scoreboard a considerar para el total nuevo.
     * @param {string} message Mensaje de obtencion del item en concreto.
     * @returns {void}
     * @author HaJuegos - 24-12-2026
     * @private
     */
    private newTotalItemGet = (ply: mc.Player, itemId: string, tag: string | undefined, objective: string, message: string) => {
        if (!tag || ply.hasTag(tag)) return;

        const score = worldToolsSimplified.changeScoreInObj(ply, objective, 'add', 1);

        ply.addTag(tag);

        worldToolsSimplified.sendMessageGlobal({
            rawtext: [{
                translate: message,
                with: { rawtext: [{ text: ply.name }, { translate: `item.${itemId}.name` }, { text: `${score}` }] }
            }]
        });

        ply.runCommand(`execute as @a at @s run playsound random.orb @s ~~~ 1 0.85`);
    };

    /**
     * Metodo principal que controla los eventos de onHit en jugadores.
     * @returns {void}
     * @private
     * @author HaJuegos - 28-06-2026
     */
    private onHitSystem(): void {
        afterEventsSimplified.onHitEntity((args) => {
            const hitEntity = args.hitEntity;
            const sourceEntity = args.damagingEntity;

            if (!hitEntity.isValid || !sourceEntity.isValid) return;

            if (hitEntity.typeId == vanilla.MinecraftEntityTypes.PiglinBrute && sourceEntity instanceof mc.Player) {
                sourceEntity.sendMessage({ rawtext: [{ translate: 'chat.system.no_mele_brute' }] });
                sourceEntity.playSound('ui.error_item');
            }
        });

        beforeEventsSimplified.onEntityHurt((args) => {
            const ply = args.hurtEntity;
            const sourcePly = args.damageSource.damagingEntity;

            if (ply instanceof mc.Player && (sourcePly && sourcePly instanceof mc.Player)) {
                const hasFuryTags = sourcePly.getTags().find(tag => tag.startsWith('furyDebuff'));

                if (!hasFuryTags) {
                    args.cancel = true;
                }
            }
        });
    }

    /**
     * Metodo auxiliar que controla la logica de los timers de la trampa de oso.
     * @param {mc.Player} ply Jugador en concreto al cual sera afectado.
     * @param {number} scnds Los segundos a conciderar para iniciar el timer.
     * @param {boolean} restart Si es necesario un reinicio forzado para iniciar desde un nuevo punto de partida.
     * @returns {void} 
     * @private
     * @author HaJuegos - 26-06-2026
     */
    private timerBearTrap(ply: mc.Player, scnds: number, restart: boolean): void {
        customEventsManager.startTimerLocal({
            timerId: 'ha:timer_bear_trap',
            sourcePly: ply,
            initialScnds: scnds,
            forceRestart: restart,
            onTimerStarts: (ply) => {
                ply.sendMessage({ translate: 'chat.system.timer_bear_trap.starts', with: { rawtext: [{ text: `${scnds}` }] } });
                ply.triggerEvent('ha:set_in_trap_mode');

                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Movement, false);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Sneak, false);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Mount, false);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Jump, false);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Dismount, false);
            },
            onSecondPass: (ply) => {
                ply.playSound('random.click', { pitch: 1.5 });
                ply.applyDamage(2, { cause: mc.EntityDamageCause.thorns, damagingEntity: ply });

                worldToolsSimplified.changeScoreInObj(ply, 'timerBearTrap', 'add', -1);
            },
            onTimerEnds: (ply) => {
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Movement, true);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Sneak, true);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Mount, true);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Jump, true);
                ply.inputPermissions.setPermissionCategory(mc.InputPermissionCategory.Dismount, true);

                ply.playSound('mob.guardian.death');
                ply.triggerEvent('ha:remove_in_trap_mode');
            }
        });
    }

    /**
     * Metodo auxiliar que contiene los eventos estaticos por medio de scriptevents de jugadores.
     * @returns {void}
     * @author HaJuegos - 11-11-2026
     * @private
     */
    private staticEvents(): void {
        worldToolsSimplified.listenerScriptEvents((args) => {
            const id = args.id;
            const ply = args.sourceEntity as mc.Player;

            switch (id) {
                case "ha:chance_phantoms": {
                    const dime = ply.dimension;

                    for (let i = 0; i < 3; i++) {
                        dime.spawnEntity(vanilla.MinecraftEntityTypes.Phantom, ply.location);
                    }
                } break;
                case "ha:start_damage_biome": {
                    const getActualProperty = ((prop: string) => {
                        return ply.getProperty(prop) as string | boolean;
                    });

                    const loopID = worldToolsSimplified.setLoop(() => {
                        const damageType = getActualProperty('ha:damage_biome') as string;
                        const isRunning = getActualProperty('ha:start_damage_biome') as boolean;

                        if (damageType == "cold") {
                            if (ply.isValid) {
                                ply.applyDamage(8, { cause: mc.EntityDamageCause.freezing });
                            }
                        } else if (damageType == "warm") {
                            if (ply.isValid) {
                                const applyDamage = ply.setOnFire(3, true);

                                if (!applyDamage) {
                                    ply.applyDamage(8, { cause: mc.EntityDamageCause.override });
                                }
                            }
                        }

                        if (!isRunning || !ply.isValid) {
                            worldToolsSimplified.stopLoop(loopID);
                        }
                    }, worldToolsSimplified.convertSecondsToTicks(1));
                } break;
            }
        });
    }
}

new PlyEventsManager();