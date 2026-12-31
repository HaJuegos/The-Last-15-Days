import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { afterEventsSimplified, beforeEventsSimplified, customEventsManager, worldToolsSimplified } from 'simplified-mojang-api';

import { TL15DBaseManager } from "../base";

/**
 * Clase hijo que controla los eventos relacionados con los jugadores.
 * @extends {TL15DBaseManager}
 * @author HaJuegos - 08-07-2026
 */
class PlyEventsManager extends TL15DBaseManager {
    /**
     * Variable global que contiene todos los datos de los jugadores al morir.
     * @type {Map<string, { coords: mc.Vector3, dime: mc.Dimension; viewCoords: mc.Vector3; }>}
     * @author HaJuegos - 18-06-2026
     * @private
     */
    private dataDeath = new Map<string, { coords: mc.Vector3, dime: mc.Dimension; viewCoords: mc.Vector3; }>;

    /**
     * Variable principal que cachea los waypoints del NPC de RoyerBOT.
     * @type {Map<string, { entityId: string, point: mc.LocationWaypoint; }>}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly royerPoints = new Map<string, { entityId: string, point: mc.LocationWaypoint; }>();

    /**
     * Lista estatica de los slots de la armadura vanilla de forma tipica.
     * @type {mc.EquipmentSlot[]}
     * @author HaJuegos - 18-06-2026
     * @private
     * @readonly
     */
    private readonly armorSlots = [
        mc.EquipmentSlot.Head,
        mc.EquipmentSlot.Chest,
        mc.EquipmentSlot.Legs,
        mc.EquipmentSlot.Feet,
        mc.EquipmentSlot.Offhand
    ];

    /**
     * Variable global que almacena los jugadores a revivir por medio de soul link.
     * @type {Set<string>}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly revivingPlayers: Set<string> = new Set<string>();

    /**
    * Eventos iniciales de la clase cuando es llamada o inicializada.
    * @constructor
    */
    constructor () {
        super();

        this.plySpawnEvents();
        this.pendingReviveSystem();
        this.deathEvents();
        this.chatManager();
        this.totemSystem();
        this.zombieSiegerEvent();
        this.changeNetheriteItems();
    }

    /**
     * Metodo auxiliar que calcula la generacion valida de la patrulla de zombies sieger.
     * @returns {void}
     * @author HaJuegos - 02-08-2026
     * @private
     */
    private zombieSiegerEvent(): void {
        let triggered = false;
        let tickTarget = -1;

        worldToolsSimplified.setLoop(() => {
            const allPlys = mc.world.getAllPlayers();

            if (allPlys.length == 0) return;

            const time = mc.world.getTimeOfDay();

            if (time < 13000) {
                triggered = false;
                tickTarget = -1;
                return;
            }

            if (tickTarget == -1) {
                tickTarget = 13000 + Math.floor(Math.random() * 6000);
            }

            if (triggered || time < tickTarget) return;

            triggered = true;

            const randomP = allPlys[Math.floor(Math.random() * allPlys.length)];

            if (!randomP.isValid) return;

            const dime = randomP.dimension;

            let structures: (vanilla.MinecraftFeatureTypes | string)[];

            try {
                structures = dime.getGeneratedStructures(randomP.location);
            } catch {
                return;
            }

            const inVillage = structures.some(s => s.toString().includes("village"));

            if (!inVillage) return;
            if (Math.random() > 0.1) return;

            const centerX = Math.floor(randomP.location.x);
            const centerZ = Math.floor(randomP.location.z);
            const radius = 24;

            let attps = 0;
            let spawnLoc: mc.Vector3 | undefined;

            while (attps < 15 && !spawnLoc) {
                attps++;

                const x = centerX + Math.floor(Math.random() * radius * 2 - radius);
                const z = centerZ + Math.floor(Math.random() * radius * 2 - radius);

                let top: mc.Block | undefined;

                try {
                    top = dime.getTopmostBlock({ x, z });
                } catch {
                    continue;
                }

                if (!top || !top.isValid) continue;
                if (!top.isSolid || top.isLiquid || top.typeId == vanilla.MinecraftBlockTypes.Water || top.typeId == vanilla.MinecraftBlockTypes.FlowingWater || top.typeId == vanilla.MinecraftBlockTypes.Lava || top.typeId == vanilla.MinecraftBlockTypes.FlowingLava) continue;

                const f = top.above(1);
                const h = top.above(2);

                if (!f?.isValid || !h?.isValid) continue;
                if (!f.isAir || !h.isAir) continue;
                if (f.isLiquid || h.isLiquid) continue;

                spawnLoc = { x: x + 0.5, y: top.location.y + 1, z: z + 0.5 };
            }

            if (!spawnLoc) return;

            dime.spawnEntity(vanilla.MinecraftEntityTypes.Zombie, spawnLoc, { spawnEvent: 'ha:spawn_sieger_leader' });
        }, worldToolsSimplified.convertSecondsToTicks(1));
    }

    /**
     * Metodo auxiliar que controla los eventos de un jugador cuando spawnea en el mundo.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @private
     */
    private plySpawnEvents(): void {
        afterEventsSimplified.onPlayerLeavesWorld(({ playerId }) => {
            const entry = this.royerPoints.get(playerId);

            this.royerPoints.delete(playerId);

            if (entry?.point.isValid) {
                entry.point.isEnabled = false;
            };
        });

        beforeEventsSimplified.onEntityRemoved(({ removedEntity }) => {
            const id = removedEntity.id;

            if (removedEntity.typeId != vanilla.MinecraftEntityTypes.Npc) return;

            worldToolsSimplified.setRun(() => {
                for (const [playerId, entry] of this.royerPoints) {
                    if (entry.entityId != id) continue;

                    this.royerPoints.delete(playerId);

                    if (entry.point.isValid) {
                        entry.point.isEnabled = false;
                    };
                }
            });
        });

        afterEventsSimplified.onPlayerSpawns(async (args) => {
            const ply = args.player;
            const firstSpawn = args.initialSpawn;
            const over = mc.world.getDimension(vanilla.MinecraftDimensionTypes.Overworld);

            const objLinkeds = worldToolsSimplified.getOrCreateScoreboardObj('ha:plys_linkeds') as mc.ScoreboardObjective;
            const participantsDeaths = objLinkeds.getParticipants().map(data => data.displayName);

            const objPendingRevive = worldToolsSimplified.getOrCreateScoreboardObj('ha:pending_revive') as mc.ScoreboardObjective;
            const participantsRevive = objPendingRevive.getParticipants().map(data => data.displayName);

            const objPendingRemove = worldToolsSimplified.getOrCreateScoreboardObj('ha:pending_remove_link') as mc.ScoreboardObjective;
            const participantsPendingRemove = objPendingRemove.getParticipants().map(data => data.displayName);

            this.setCustomRank(ply);

            if (participantsPendingRemove.length > 0) {
                for (const data of participantsPendingRemove) {
                    const [_, id] = data.split(':');

                    if (id == ply.id) {
                        ply.removeTag('isLinked');
                        objPendingRemove.removeParticipant(data);
                        break;
                    }
                }
            }

            if (participantsDeaths.length > 0) {
                let finalScore: string = "";
                let isMe: boolean = false;

                for (const data of participantsDeaths) {
                    const [namePlt1, idPly1, isDeath1, namePlt2, idPly2, isDeath2] = data.split(':');

                    if (idPly1 == ply.id && isDeath1 != 'true' && isDeath2 == 'true') {
                        finalScore = `${namePlt1}:${idPly1}:true:${namePlt2}:${idPly2}:${isDeath2}`;
                        objLinkeds.removeParticipant(data);
                        isMe = true;
                        break;
                    }

                    if (idPly2 == ply.id && isDeath2 != 'true' && isDeath1 == 'true') {
                        finalScore = `${namePlt1}:${idPly1}:${isDeath1}:${namePlt2}:${idPly2}:true`;
                        objLinkeds.removeParticipant(data);
                        isMe = true;
                        break;
                    }
                }

                if (isMe) {
                    worldToolsSimplified.changeScoreInObj(finalScore, 'ha:plys_linkeds', 'set', 1);
                    ply.runCommand(`function system/death_linked`);
                    ply.kill();
                    return;
                }
            }

            if (firstSpawn && (ply.hasTag('banned') || ply.hasTag('death'))) {
                const hasPendingRevive = participantsRevive.some(data => data.split(':')[1] === ply.id);

                if (hasPendingRevive) {
                    const revived = await this.reviveSoulLinked(ply);

                    if (!ply.isValid) return;

                    if (!revived && TL15DBaseManager.banState) {
                        const stillPending = objPendingRevive.getParticipants().some(entry => entry.displayName.split(':')[1] === ply.id);

                        if (!stillPending && ply.hasTag('banned')) {
                            ply.runCommand(`kick "${ply.name}"`);
                            return;
                        }
                    }
                } else if (TL15DBaseManager.banState) {
                    ply.runCommand(`kick "${ply.name}"`);
                    return;
                }
            }

            if (!ply.hasTag('death') && !ply.hasTag('banned')) {
                this.givePlayerKit(ply);
            }

            if (firstSpawn) {
                if (ply.getDynamicProperty('ha:login_time') == undefined) {
                    ply.setDynamicProperty('ha:login_time', Date.now());
                }

                try {
                    const data = await this.getEntityDataWorld();

                    if (!ply.isValid || !data.isValid) return;

                    this.closeRoyerBot(ply, data, over);
                } catch (e) { }
            }

            if (ply.isValid) {
                this.createPointRoyerBot(ply);
            };
        });
    };

    /**
     * Metodo auxiliar que da el kit inicial a un jugador.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {boolean} Devuelve bool si funciono o no.
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private givePlayerKit(ply: mc.Player): boolean {
        if (!ply.isValid) return false;
        if (ply.hasTag('kit')) return true;

        const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container;

        if (!inv) return false;

        const obj = worldToolsSimplified.getOrCreateScoreboardObj('totalLives', 'ui.scoreboard.obj.title');

        const items: mc.ItemStack[] = [
            new mc.ItemStack(vanilla.MinecraftItemTypes.TotemOfUndying),
            new mc.ItemStack(vanilla.MinecraftItemTypes.GoldenCarrot, 15),
            new mc.ItemStack(vanilla.MinecraftItemTypes.WaterBucket)
        ];

        if (ply.name == 'ShadowCat8651') {
            const amount = Math.floor(Math.random() * 4) + 1;

            items.push(new mc.ItemStack('ha:banana', amount));
        }

        for (const item of items) {
            const remaining = inv.addItem(item);

            if (remaining) {
                ply.dimension.spawnItem(remaining, ply.location);
            }
        }

        ply.addTag('kit');
        ply.addEffect(vanilla.MinecraftEffectTypes.Resistance, worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 100, showParticles: true });
        worldToolsSimplified.setObjInDisplay('totalLives', mc.DisplaySlotId.Sidebar);
        obj?.addScore('ui.scoreboard.scores.lives', 1);

        return true;
    }

    /**
     * Metodo auxiliar que teletransporta los jugadores revividos a un sitio seguro por medio del soul link.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {boolean} Devuelve bool si funciono o no.
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private async teleportRevivedPlayer(ply: mc.Player): Promise<boolean> {
        const over = mc.world.getDimension(vanilla.MinecraftDimensionTypes.Overworld);
        const spawn = ply.getSpawnPoint();

        if (spawn) {
            try {
                const success = ply.tryTeleport(spawn, { dimension: spawn.dimension, checkForBlocks: true });

                if (success) return true;
            } catch { }
        }

        const areaId = 'ha:soul_link_spawn';
        const defaultSpawn = mc.world.getDefaultSpawnLocation();

        await worldToolsSimplified.getOrCreateTickingArea(areaId, { dimension: over, from: defaultSpawn, to: defaultSpawn });
        await mc.system.waitTicks(5);

        if (!ply.isValid) return false;

        try {
            const topBlock = over.getTopmostBlock({ x: defaultSpawn.x, z: defaultSpawn.z });

            if (topBlock) {
                const coords = {
                    x: topBlock.x + 0.5,
                    y: topBlock.y + 1,
                    z: topBlock.z + 0.5
                };

                return ply.tryTeleport(coords, { dimension: over, checkForBlocks: true });
            }
        } catch { }

        return false;
    }

    /**
     * Metodo principal auxiliar que contiene la logica principal de revivir a jugadores por medio del soul link.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {Promise<boolean>} Devuelve bool dependiendo el caso.
     * @author HaJuegos - 30-12-2026
     * @private
     * @async
     */
    private async reviveSoulLinked(ply: mc.Player): Promise<boolean> {
        if (!ply.isValid) return false;

        const id = ply.id;

        if (this.revivingPlayers.has(id)) return false;

        const pending = worldToolsSimplified.getOrCreateScoreboardObj('ha:pending_revive') as mc.ScoreboardObjective;
        const entry = pending.getParticipants().find(participant => participant.displayName.split(':')[1] === id);

        if (!entry) return false;

        const isActive = (): boolean => {
            return ply.isValid && this.hasValidSoulLink(id) && pending.hasParticipant(entry);
        };

        const links = mc.world.scoreboard.getObjective('ha:plys_linkeds');

        if (!links) return false;

        if (!this.hasValidSoulLink(id)) {
            pending.removeParticipant(entry);
            return false;
        }

        this.revivingPlayers.add(id);

        try {
            const completed = ply.getGameMode() === mc.GameMode.Survival && ply.hasTag('isLinked') && !ply.hasTag('death') && !ply.hasTag('banned');

            if (!completed) {
                if (!ply.hasTag('death') && !ply.hasTag('banned')) {
                    return false;
                }

                if (!await this.teleportRevivedPlayer(ply)) {
                    return false;
                }

                if (!isActive()) return false;

                ply.runCommand('function system/revive_ply_system');

                await mc.system.waitTicks(2);

                if (!ply.isValid) return false;

                if (!isActive()) {
                    ply.removeTag('isLinked');
                    ply.addTag('death');
                    ply.addTag('banned');
                    ply.setGameMode(mc.GameMode.Spectator);

                    return false;
                }

                if (ply.getGameMode() !== mc.GameMode.Survival || ply.hasTag('death') || ply.hasTag('banned') || !ply.hasTag('isLinked')) {
                    return false;
                }
            }

            if (!this.givePlayerKit(ply)) return false;

            this.dataDeath.delete(id);
            pending.removeParticipant(entry);
            worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.form_revival_ply.success.player_revive', with: { rawtext: [{ text: ply.name }] } }] });

            return true;
        } catch (e) {
            console.warn(`[CATLOG] Error: No se puso revivir al jugador ${id} mediante Soul Link.`, e);

            return false;
        } finally {
            this.revivingPlayers.delete(id);
        }
    }

    /**
     * Metodo auxiliar que revisa si hay jugadores pendientes por revivir por medio del soul link.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private pendingReviveSystem(): void {
        worldToolsSimplified.setLoop(() => {
            const pending = mc.world.scoreboard.getObjective('ha:pending_revive');

            if (!pending) return;

            const participants = pending.getParticipants();

            if (!participants.length) return;

            const pendingIds = new Set(participants.map(p => p.displayName.split(':')[1]));

            for (const ply of mc.world.getAllPlayers()) {
                if (!ply.isValid) continue;
                if (!pendingIds.has(ply.id)) continue;
                if (this.revivingPlayers.has(ply.id)) continue;

                void this.reviveSoulLinked(ply);
            }
        }, 10);
    }

    /**
     * Metodo auxiliar que consulta si un jugador tiene un soul link valido debido a si ya ha muerto previamente quien lo revivio o viceversa.
     * @param {string} playerId ID del jugador a considerar.
     * @returns {boolean} Devuelve bool dependiendo el caso.
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private hasValidSoulLink(playerId: string): boolean {
        const links = mc.world.scoreboard.getObjective('ha:plys_linkeds');

        if (!links) return false;

        return links.getParticipants().some(entry => {
            const [, id1, death1, , id2, death2] = entry.displayName.split(':');

            return (id1 === playerId || id2 === playerId) && death1 === 'false' && death2 === 'false';
        });
    }

    /**
     * Metodo auxiliar que comprueba si debe buscarse al NPC de RoyerBot para evitar duplicados.
     * @param {mc.Dimension} over Dimension a comprobar.
     * @returns {(mc.Entity | undefined)} Devuelve undefined si no se encuentra.
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private findRoyerBot(over: mc.Dimension): mc.Entity | undefined {
        return over.getEntities({ type: vanilla.MinecraftEntityTypes.Npc }).find(e => e.getComponent(mc.EntityComponentTypes.SkinId)?.value == 1);
    }

    /**
     * Metodo auxiliar que carga una vez a RoyerBot NPC para evitar duplicados.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @param {mc.Entity} data Datos de las entidad a considerar.
     * @param {mc.Dimension} over Dimension a considerar.
     * @returns {void}
     * @author HaJuegos - 27-12-2026 
     * @private
     */
    private closeRoyerBot(ply: mc.Player, data: mc.Entity, over: mc.Dimension): void {
        const key = 'ha:royerbot_spawned';

        if (mc.world.getDynamicProperty(key) == true) return;

        const objective = mc.world.scoreboard.getObjective(key);
        const recorded = objective?.getScores().some(row => row.score > 0);

        if (!recorded && !this.findRoyerBot(over)) {
            if (ply.dimension.id !== over.id) return;

            const { x, y, z } = ply.location;

            const result = over.runCommand(`structure load ha:royerbot ${x} ${y} ${z}`);

            if (result.successCount <= 0) {
                return;
            }
        }

        mc.world.setDynamicProperty(key, true);
        worldToolsSimplified.changeScoreInObj(data, key, 'set', 1);
        this.backupWorldData(data);
    }

    /**
     * Metodo auxiliar que crea un waypoint custom en la locator bar para el NPC de RoyerBot.
     * @param {mc.Player} ply Jugador en concreto a mostrar el waypoint.
     * @returns {void}
     * @author HaJuegos - 06-08-2026
     * @private
     */
    private createPointRoyerBot(ply: mc.Player): void {
        const over = mc.world.getDimension(vanilla.MinecraftDimensionTypes.Overworld);
        const royerEntity = this.findRoyerBot(over);

        if (royerEntity) {
            const previous = this.royerPoints.get(ply.id);

            if (previous?.point.isValid) {
                if (previous.entityId == royerEntity.id && previous.point.isEnabled) return;

                previous.point.isEnabled = false;
            }
            const coords = royerEntity.location;

            const finalPoint = customEventsManager.createCustomWayPoint({
                dimension: over,
                location: coords,
                targetPlys: ply,
                visible: true,
                iconTextures: [
                    {
                        minDistance: 0,
                        maxDistance: 20,
                        setTexture: {
                            path: 'textures/ui/custom/royerbot_locator/1',
                            iconHeight: 0.95,
                            iconWidth: 0.95
                        }
                    },
                    {
                        minDistance: 21,
                        maxDistance: 40,
                        setTexture: {
                            path: 'textures/ui/custom/royerbot_locator/2',
                            iconHeight: 0.9,
                            iconWidth: 0.9
                        }
                    },
                    {
                        minDistance: 41,
                        maxDistance: 9999,
                        setTexture: {
                            path: 'textures/ui/custom/royerbot_locator/3',
                            iconHeight: 0.85,
                            iconWidth: 0.85
                        }
                    }
                ]
            });

            if (!finalPoint) return;

            this.royerPoints.set(ply.id, { entityId: royerEntity.id, point: finalPoint });
        }
    }

    /**
     * Metodo auxiliar que controla los eventos relacionados con la muerte de los jugadores.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @version 2 Optimizacion de codigo.
     * @private
     */
    private deathEvents(): void {
        afterEventsSimplified.onEntityDie((args) => {
            const plyEntity = args.deadEntity;
            const obj = worldToolsSimplified.getOrCreateScoreboardObj('totalLives', 'ui.scoreboard.obj.title');

            if (!(plyEntity instanceof mc.Player)) return;

            if (!plyEntity.hasTag('death')) {
                worldToolsSimplified.setObjInDisplay('totalLives', mc.DisplaySlotId.Sidebar);
                obj?.addScore('ui.scoreboard.scores.lives', -1);
                obj?.addScore('ui.scoreboard.scores.deaths', 1);

                this.dataDeath.set(plyEntity.id, {
                    coords: plyEntity.location,
                    dime: plyEntity.dimension,
                    viewCoords: plyEntity.getViewDirection()
                });

                plyEntity.runCommand(`function system/death_effects`);

                worldToolsSimplified.sendMessageGlobal(
                    {
                        rawtext: [{
                            translate: "chat.system.last_location_player", with: {
                                rawtext: [
                                    { text: `${plyEntity.name}` },
                                    { text: `${this.simplifiedCoords(plyEntity.location)}` },
                                    { text: `${this.simplifiedDimension(plyEntity.dimension)}` }
                                ]
                            }
                        }
                        ]
                    }
                );

                if (!TL15DBaseManager.banState) {
                    plyEntity.sendMessage({ translate: 'chat.system.death.how_to_use_tp' });
                }

                this.spawnInventory(plyEntity as mc.Player, plyEntity.location, plyEntity.dimension);
                this.savePlyID(plyEntity as mc.Player).catch();

                if (plyEntity.hasTag('isLinked')) {
                    this.soulLinkedEvents(plyEntity as mc.Player);
                }
            }
        });

        afterEventsSimplified.onPlayerSpawns((args) => {
            const plyEntity = args.player;
            const isFirstSpawn = args.initialSpawn;

            if (!isFirstSpawn && (plyEntity.hasTag('death') && plyEntity.hasTag('banned'))) {
                const data = this.dataDeath.get(plyEntity.id);

                if (!data) return;

                plyEntity.tryTeleport(data.coords, { dimension: data.dime });

                worldToolsSimplified.setDelay(() => {
                    if (!plyEntity.isValid) return;
                    if (!plyEntity.hasTag('death')) return;
                    if (!plyEntity.hasTag('banned')) return;
                    if (this.revivingPlayers.has(plyEntity.id)) return;

                    const knockbackForce = 1.35;
                    const horizontalVector = { x: data.viewCoords.x * knockbackForce, z: data.viewCoords.z * knockbackForce };
                    const verticalStrength = data.viewCoords.y * knockbackForce;

                    plyEntity.applyKnockback(horizontalVector, verticalStrength);

                    worldToolsSimplified.setDelay(() => {
                        if (!plyEntity.isValid) return;
                        if (!TL15DBaseManager.banState) return;
                        if (!plyEntity.hasTag('death')) return;
                        if (!plyEntity.hasTag('banned')) return;
                        if (this.revivingPlayers.has(plyEntity.id)) return;

                        const pending = mc.world.scoreboard.getObjective('ha:pending_revive');
                        const hasPendingRevive = pending?.getParticipants().some(p => p.displayName.split(':')[1] === plyEntity.id);

                        if (hasPendingRevive) return;

                        plyEntity.runCommand(`kick "${plyEntity.name}"`);
                    }, 1);
                }, worldToolsSimplified.convertSecondsToTicks(0.75));

                this.dataDeath.delete(plyEntity.id);
            }
        });
    };

    /**
     * Metodo auxiliar que guarda los datos del jugador muerto en el mundo, esto con el fin de usarse para futuros dias.
     * @param {mc.Player} ply Jugador en concreto a guardar datos.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @private
     */
    private async savePlyID(ply: mc.Player): Promise<void> {
        const entityWorldData = await this.getEntityDataWorld();
        const totalDeaths = worldToolsSimplified.getScoreInObj(entityWorldData, 'ha:death_counter');
        const newTotal = totalDeaths + 1;
        const isLinked = ply.hasTag('isLinked');

        const scoreValue = `${ply.name}:${ply.id}${isLinked ? ':true' : ':false'}`;

        worldToolsSimplified.changeScoreInObj(entityWorldData, 'ha:death_counter', 'set', newTotal);

        this.backupWorldData(entityWorldData);

        worldToolsSimplified.changeScoreInObj(`${scoreValue}`, 'ha:list_deaths', 'add', newTotal);
    }

    /**
     * Metodo auxiliar que revisa y ejecuta la logica para matar a un jugador cuando el otro jugador muere y estan linkeados.
     * @param {mc.Player} ply Jugador en concreto cuando muere.
     * @returns {void}
     * @author HaJuegos - 19-04-2026
     * @private
     */
    private soulLinkedEvents(ply: mc.Player): void {
        const objLinkeds = worldToolsSimplified.getOrCreateScoreboardObj('ha:plys_linkeds') as mc.ScoreboardObjective;
        const participants = objLinkeds.getParticipants().map(data => data.displayName);

        if (participants.length <= 0) return;

        let finalScore: string = "";
        let targetPlyID: string = "";
        let found: boolean = false;

        for (const data of participants) {
            const [namePlt1, idPly1, isDeath1, namePlt2, idPly2, isDeath2] = data.split(':');

            if (idPly1 == ply.id && isDeath1 != 'true') {
                targetPlyID = idPly2;
                finalScore = `${namePlt1}:${idPly1}:true:${namePlt2}:${idPly2}:${isDeath2}`;
                objLinkeds.removeParticipant(data);
                found = true;
                break;
            }

            if (idPly2 == ply.id && isDeath2 != 'true') {
                targetPlyID = idPly1;
                finalScore = `${namePlt1}:${idPly1}:${isDeath1}:${namePlt2}:${idPly2}:true`;
                objLinkeds.removeParticipant(data);
                found = true;
                break;
            }
        }

        if (!found) return;

        worldToolsSimplified.changeScoreInObj(finalScore, 'ha:plys_linkeds', 'set', 1);

        const pending = mc.world.scoreboard.getObjective('ha:pending_revive');
        const pendingEntry = pending?.getParticipants().find(entry => entry.displayName.split(':')[1] === targetPlyID);

        if (pendingEntry) {
            pending?.removeParticipant(pendingEntry);
        }

        const targetPly = mc.world.getPlayers().find(p => p.id == targetPlyID);

        if (targetPly && targetPly.hasTag('isLinked')) {
            targetPly.runCommand(`function system/death_linked`);
            targetPly.kill();
        }
    }

    /**
     * Metodo principal que controla los eventos del chat cuando un usuario envia un mensaje.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @version 2 Optimizacion de codigo.
     * @private
     */
    private chatManager(): void {
        beforeEventsSimplified.chatManager((args) => {
            const msg = args.message;
            const ply = args.sender;

            args.cancel = true;

            worldToolsSimplified.setRun(() => {
                const name = ply.name;
                const isOp = ply.playerPermissionLevel == mc.PlayerPermissionLevel.Operator;
                const isSurvi = (ply.getGameMode() == mc.GameMode.Survival || ply.getGameMode() == mc.GameMode.Adventure);
                const isDeath = ply.hasTag('death');
                const finalRank = this.getRanksPlys(name, isOp, isSurvi, isDeath);
                const isLinked = ply.hasTag('isLinked') ? '' : '';
                const finalMsg = `§7§l[§r${finalRank}§7§l]§r${isLinked} ${name} §7§l>>§r ${msg}`;

                worldToolsSimplified.sendMessageGlobal(finalMsg);
            });
        });

        afterEventsSimplified.onHealthEntityChange((args) => {
            const entity = args.entity;

            if (!(entity instanceof mc.Player)) return;

            const newValue = Math.floor(args.newValue);
            const oldValue = Math.floor(args.oldValue);

            if (newValue != oldValue) {
                this.setCustomRank(entity, newValue, undefined, true);
            }
        });
    }

    /**
     * Metodo que maneja el sistema del uso de totems y el fast items.
     * @returns {void}
     * @author HaJuegos - 09-11-2026
     * @version 2 - Eliminacion del fastitems.
     * @private
     */
    private totemSystem(): void {
        customEventsManager.onEntityUseTotem((ply) => {
            if (!(ply instanceof mc.Player)) return;

            worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.use_totem', with: { rawtext: [{ text: `${ply.name}` }] } }] });
        });
    }

    /**
     * Metodo auxiliar que cambia rapidamente los datos de un item falso a uno verdadero en caso de que el jugador agarre dicho item.
     * @returns {void}
     * @author HaJuegos - 04-08-2026
     * @private
     */
    private changeNetheriteItems(): void {
        beforeEventsSimplified.onItemPickupEntity((args) => {
            const { entity, item: entityItem } = args;

            if (entity instanceof mc.Player) {
                const iComponent = entityItem.getComponent(mc.EntityComponentTypes.Item) as mc.EntityItemComponent;
                const actualItem = iComponent.itemStack;
                const idItem = actualItem.typeId;
                const fakeItemsList: { [fakeID: string]: string; } = {
                    'ha:fake_netherite_helmet': 'minecraft:netherite_helmet',
                    'ha:fake_netherite_chestplate': 'minecraft:netherite_chestplate',
                    'ha:fake_netherite_leggings': 'minecraft:netherite_leggings',
                    'ha:fake_netherite_boots': 'minecraft:netherite_boots'
                };

                const realItemId = fakeItemsList[idItem];

                if (realItemId) {
                    args.cancel = true;

                    worldToolsSimplified.setRun(() => {
                        if (!entity.isValid) return;

                        const newItem = new mc.ItemStack(realItemId, actualItem.amount);

                        newItem.nameTag = actualItem.nameTag;
                        newItem.setLore(actualItem.getLore());
                        newItem.keepOnDeath = actualItem.keepOnDeath;
                        newItem.lockMode = actualItem.lockMode;

                        const oldDurability = actualItem.getComponent(mc.ItemComponentTypes.Durability) as mc.ItemDurabilityComponent;
                        const newDurability = newItem.getComponent(mc.ItemComponentTypes.Durability) as mc.ItemDurabilityComponent;

                        if (oldDurability && newDurability) {
                            newDurability.damage = oldDurability.damage;
                        }

                        const oldEnchants = actualItem.getComponent(mc.ItemComponentTypes.Enchantable) as mc.ItemEnchantableComponent;
                        const newEnchants = newItem.getComponent(mc.ItemComponentTypes.Enchantable) as mc.ItemEnchantableComponent;

                        if (oldEnchants && newEnchants) {
                            newEnchants.addEnchantments(oldEnchants.getEnchantments());
                        }

                        const inv = entity.getComponent(mc.EntityComponentTypes.Inventory) as mc.EntityInventoryComponent;

                        if (inv && inv.container) {
                            inv.container.addItem(newItem);
                            entityItem.kill();
                        }
                    });
                }
            }
        });
    }

    /**
     * Metodo auxiliar que prepara el spawneo de la entidad que reemplaza al jugador al morir con su inventario.
     * @param {(mc.Player | mc.Entity)} ply Jugador o entidad que murio a considerar. 
     * @param {mc.Vector3} coords Ultima localizacion a considerar.
     * @param {mc.Dimension} dime Ultima dimension a considerar.
     * @author HaJuegos - 13-03-2026
     * @private
     */
    private async spawnInventory(ply: mc.Player, coords: mc.Vector3, dime: mc.Dimension): Promise<void> {
        const safeCoords = { x: coords.x, y: coords.y, z: coords.z };
        const limit = dime.heightRange.min;

        if (safeCoords.y <= limit) {
            safeCoords.y = limit + 1;
        }

        const chunkID = `ha:chunk_area_${ply.id.replace(/-/g, '')}`;
        const tickArea = await worldToolsSimplified.getOrCreateTickingArea(chunkID, {
            dimension: dime,
            from: safeCoords,
            to: safeCoords
        });

        if (!ply.isValid) {
            if (tickArea) {
                worldToolsSimplified.deletedTickingArea(tickArea);
            }

            return;
        }

        let ghostEntity: mc.Entity | undefined;

        try {
            ghostEntity = dime.spawnEntity('ha:player_ghost' as mc.VanillaEntityIdentifier, safeCoords, { spawnEvent: 'minecraft:entity_spawned' });
        } catch {
            if (tickArea) {
                worldToolsSimplified.deletedTickingArea(tickArea);
            }

            return;
        }

        const plyInvContainer = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container;
        const plyArmorContainer = ply.getComponent(mc.EntityComponentTypes.Equippable);
        const ghostInvContainer = ghostEntity?.getComponent(mc.EntityComponentTypes.Inventory)?.container as mc.Container;
        const nameGhost = `§g§l${ply.name}'s Inventory§r`;
        const excludeItems = [
            'ha:void_item',
            'ha:fake_netherite_boots',
            'ha:fake_netherite_helmet',
            'ha:fake_netherite_chestplate',
            'ha:fake_netherite_leggings'
        ];

        if (plyInvContainer && ghostInvContainer) {
            for (let i = 0; i < plyInvContainer.size; i++) {
                const item = plyInvContainer.getItem(i);

                if (!item) continue;

                if (excludeItems.includes(item.typeId)) continue;

                item.lockMode = mc.ItemLockMode.none;

                ghostInvContainer.addItem(item);
            }
        }

        if (plyArmorContainer && ghostInvContainer) {
            for (const slot of this.armorSlots) {
                const item = plyArmorContainer.getEquipment(slot);

                if (!item) continue;

                if (excludeItems.includes(item.typeId)) continue;

                item.lockMode = mc.ItemLockMode.none;

                ghostInvContainer.addItem(item);
            }
        }

        if (ghostEntity && ghostEntity.isValid) {
            ghostEntity.nameTag = nameGhost;

            ply.runCommand(`clear @s`);
        }

        if (tickArea) {
            try {
                worldToolsSimplified.deletedTickingArea(tickArea);
            } catch { }
        }
    }
}

new PlyEventsManager();