import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { afterEventsSimplified, customEventsManager, worldToolsSimplified } from "simplified-mojang-api";

import { TL15DBaseManager } from "../base";
import { CustomDimensionsTypes } from '../customTypes';

/**
 * Clase hijo que controla los eventos principales que estan relacionados con las dimensiones custom del add-on
 * @extends {TL15DBaseManager}
 * @author HaJuegos - 15-07-2026
 */
class CustomDimensionsManager extends TL15DBaseManager {
    /**
     * Variable principal que se encarga del punto principal de spawn de la dimension.
     * @type {{ x: number; y: number; z: number; }}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly backRoomsSpawn = { x: 0, y: 0, z: 0 };

    /**
     * Metodo global que contiene todas las dimensiones generadas proceduralmente para no volverlas a generar nuevamente.
     * @type {Set<string>}
     * @author HaJuegos - 15-07-2026
     * @private
     * @readonly
     */
    private readonly builtedDime: Set<string> = new Set();

    /**
     * Evita que generateMobsBackRooms() cree multiples loops duplicados (uno por cada jugador que hace su spawn inicial).
     * @type {boolean}
     * @author HaJuegos - 25-07-2026
     * @private
     */
    private mobsLoopStarted: boolean = false;

    /**
     * Lista de todas las dimensiones a registrar.
     * @type {DimensionCustomTemplate[]}
     * @author HaJuegos - 15-07-2026
     * @private
     * @readonly
     */
    private readonly listOfDimes: DimensionCustomTemplate[] = [
        {
            idPrefix: CustomDimensionsTypes.BackRooms,
            spawnLocation: { x: 0, y: 0, z: 0 },
            onCreateEvents: (dime, spawnCoords) => {
                this.startTerrain(dime, spawnCoords);
                this.generateMobsBackRooms();
            }
        }
    ];

    /**
     * Tag en cuestion a considerar.
     * @type {"inCutSceneBackrooms"}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly sceneTag = 'inCutSceneBackrooms';

    /**
     * Variable principal que contiene los scenes de los camera principales.
     * @type {Map<string, symbol>}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly scenes = new Map<string, symbol>();

    /**
     * Variable principal encargada de la altura maxima de la dimension.
     * @type {5}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly roomHeight = 5;

    /**
     * Altura maxima donde cae la camara al entrar a los backrooms.
     * @type {40}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly camHeight = 40;

    /**
     * Estado para dar el efecto de pocion persistente si estas en los backrooms.
     * @type {"ha:backrooms_poison_at"}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly poisonAt = 'ha:backrooms_poison_at';

    /**
     * Variable general que comprueba el estado de que si el terreno se esta generando.
     * @type {boolean}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private terrainRunning = false;

    /**
     * Variable de estado general que comprueba si ya es valido para entrar a la dimension o no.
     * @type {boolean}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private entranceReady = false;

    /**
     * Lista de jugadores a regresar al overworld.
     * @type {Map<string>}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly returning = new Set<string>();

    /**
     * Variable a considerar para se devuelve ya o no.
     * @type {boolean}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private returningNow = false;

    /**
     * Tag general a considerar para el efecto de la pocion.
     * @type {"ha:backrooms_poison"}
     * @author HaJuegos - 27-12-2026
     * @readonly
     * @private
     */
    private readonly poisonTag = 'ha:backrooms_poison';

    /**
     * Variable general que almacena la cantidades de pasadas que necesita la generacion de los backrooms.
     * @type {number}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private terrainPasses = 0;

    /**
     * Variable general que almacena la cantidades maximas de pasadas que necesita la generacion de los backrooms.
     * @type {number}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly maxTerrainPasses = 3;

    /**
     * Eventos principales de la clase cuando es llamada o inicializada.
     * @constructor
     */
    constructor () {
        super();

        this.loadBuiltedDimes();
        this.registerDimensions();
        this.dimensionSensors();

        worldToolsSimplified.setRun(() => {
            const plys = worldToolsSimplified.getAllPlysGlobal()!;

            if (!plys.length) return;

            for (const ply of plys) {
                if (!this.scenes.has(ply.id)) {
                    this.restorePlayerSequence(ply);
                };
            }

            for (const dime of this.listOfDimes) {
                dime.onCreateEvents?.(dime.idPrefix, dime.spawnLocation);
            };
        });
    }

    /**
     * Metodo privado auxiliar para comprobar si un jugador es elejible para los eventos de los backrooms.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {boolean} Devuelve bool dependiendo el caso.
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private isPlyElegible(ply: mc.Player): boolean {
        return ply.isValid && ply.playerPermissionLevel != mc.PlayerPermissionLevel.Operator && ply.getGameMode() == mc.GameMode.Survival;
    }

    /**
     * Metodo principal auxiliar que devuelve al jugador al overworld cuando spawnea en los backrooms.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {Promise<void>} Es asincrono pq espera las acciones del jugador.
     * @author HaJuegos - 27-12-2026 
     * @private
     * @async
     */
    private async returnToOverworld(ply: mc.Player): Promise<void> {
        if (this.returningNow) return;

        const id = ply.id;
        const areas = mc.world.tickingAreaManager;
        const area = 'ha_backrooms_return';

        this.returningNow = true;

        try {
            const dimension = mc.world.getDimension('minecraft:overworld');
            const { x, y, z } = mc.world.getDefaultSpawnLocation();

            if (areas.hasTickingArea(area)) areas.removeTickingArea(area);

            await areas.createTickingArea(area, {
                dimension,
                from: { x: x - 5, y: 0, z: z - 5 },
                to: { x: x + 5, y: 1, z: z + 5 }
            });

            if (!this.returning.has(id) || !this.isPlyElegible(ply) || ply.dimension.id != CustomDimensionsTypes.BackRooms) return;

            for (let r = 0; r <= 5; r++) {
                for (let dx = -r; dx <= r; dx++) {
                    for (let dz = -r; dz <= r; dz++) {
                        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;

                        const pos = { x: x + dx, z: z + dz };
                        const floor = y === 32767 || r > 0 ? dimension.getTopmostBlock(pos) : dimension.getBlock({ ...pos, y: y - 1 });

                        if (!floor?.isSolid || floor.isLiquid) continue;

                        if (!floor.above()?.isAir || !floor.above(2)?.isAir) continue;

                        const dest = { x: pos.x + 0.5, y: floor.y + 1, z: pos.z + 0.5 };

                        if (ply.tryTeleport(dest, { dimension, checkForBlocks: true })) {
                            this.returning.delete(id);
                            return;
                        }
                    }
                }
            }
        } catch (e) {
            if (!(e instanceof Error)) return;

            console.warn(`[CATLOG] Error: Un jugador tuvo un problema al regresar al overworld, Intentando de nuevo.`, e, e.stack);
        } finally {
            this.returningNow = false;

            if (areas.hasTickingArea(area)) {
                areas.removeTickingArea(area);
            };
        }
    }

    /**
     * Metodo auxiliar que limpia los efectos de veneno de los backrooms a cambiar de dimension.
     * @param {mc.Player} ply Jugdor en concreto a considerar.
     * @returns {void}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private clearBackroomsPoison(ply: mc.Player): void {
        if (!ply.hasTag(this.poisonTag)) return;

        const effect = ply.getEffect('fatal_poison');

        if (effect && effect.amplifier == 0 && effect.duration <= 80) {
            ply.removeEffect('fatal_poison');
        };

        ply.removeTag(this.poisonTag);
    }

    /**
     * Metodo auxiliar principal que se encarga de los sensores de los backrooms para cuando entras y los efectos mismos de esta dimension.
     * @returns {void}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private dimensionSensors(): void {
        worldToolsSimplified.listenerScriptEvents(async (args) => {
            const { id, sourceEntity } = args;

            if (!(sourceEntity instanceof mc.Player)) return;

            if (id == "ha:chance_backrooms") {
                if (!this.isPlyElegible(sourceEntity)) return;
                if (Math.random() >= 0.005) return;

                await this.enterBackRoomsSequence(sourceEntity);
            } else if (id == "ha:force_backrooms") {
                await this.enterBackRoomsSequence(sourceEntity, true);
            }
        });

        afterEventsSimplified.onChangeDimension((args) => {
            const { player: ply, toDimension: toDime } = args;

            if (toDime.id != CustomDimensionsTypes.BackRooms) {
                this.returning.delete(ply.id);
                this.clearBackroomsPoison(ply);
                ply.setDynamicProperty(this.poisonAt, undefined);
                this.restorePlayerSequence(ply);
                return;
            }

            if (!this.scenes.has(ply.id) && !this.isPlyElegible(ply)) return;

            ply.setDynamicProperty(this.poisonAt, Date.now() + 180_000);

            ply.addTag('backroomsVisited');

            customEventsManager.startTimerLocal({
                sourcePly: ply,
                timerId: 'ha:timer_backrooms',
                initialMns: 3,
                forceRestart: true,
                onTimerEnds: (ply) => {
                    if (ply.isValid) {
                        this.updatePoisonBackrooms(ply);
                    };
                }
            });
        });

        worldToolsSimplified.setLoop(() => {
            for (const ply of worldToolsSimplified.getAllPlysGlobal()!) {
                try {
                    if (this.returning.has(ply.id)) {
                        if (this.isPlyElegible(ply) && ply.dimension.id == CustomDimensionsTypes.BackRooms) {
                            void this.returnToOverworld(ply);
                            continue;
                        }

                        this.returning.delete(ply.id);
                    }

                    this.updatePoisonBackrooms(ply);
                } catch { }
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));

        afterEventsSimplified.onPlayerSpawns(({ player, initialSpawn }) => {
            this.restorePlayerSequence(player);

            if (!initialSpawn || !this.isPlyElegible(player) || player.dimension.id !== CustomDimensionsTypes.BackRooms) return;

            this.returning.add(player.id);
            this.clearBackroomsPoison(player);

            void this.returnToOverworld(player);
        });

        afterEventsSimplified.onPlayerLeavesWorld(({ playerId }) => {
            this.scenes.delete(playerId);
            this.returning.delete(playerId);
        });

        afterEventsSimplified.onEntitySpawns((args) => {
            const { entity } = args;

            if (!entity || !entity.isValid) return;

            const dime = entity.dimension;

            if (dime.id == CustomDimensionsTypes.BackRooms) {
                switch (entity.typeId) {
                    case vanilla.MinecraftEntityTypes.LightningBolt:
                    case vanilla.MinecraftEntityTypes.Bee: {
                        entity.remove();
                    } break;
                }
            }
        });
    }

    /**
     * Metodo auxiliar que checa y mantiene en loop del efecto de posion de veneno en la dimension a los jugadores.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {void}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private updatePoisonBackrooms(ply: mc.Player): void {
        if (!ply.isValid) return;

        if (!this.isPlyElegible(ply) || this.returning.has(ply.id) || ply.dimension.id != CustomDimensionsTypes.BackRooms) {
            this.clearBackroomsPoison(ply);

            if (ply.dimension.id != CustomDimensionsTypes.BackRooms && ply.getDynamicProperty(this.poisonAt) != undefined) {
                ply.setDynamicProperty(this.poisonAt, undefined);
            }

            return;
        }

        let deadline = ply.getDynamicProperty(this.poisonAt);

        if (typeof deadline !== 'number') {
            if (!ply.hasTag('backroomsVisited')) return;

            const saved = ply.getDynamicProperty('ha:timer_backrooms');

            if (typeof saved !== 'number' && !ply.getEffect('fatal_poison')) return;

            deadline = typeof saved === 'number' ? saved : Date.now();
            ply.setDynamicProperty(this.poisonAt, deadline);
        }

        if (Date.now() < deadline) return;

        const poison = ply.getEffect('fatal_poison');

        if (!poison || (poison.amplifier === 0 && poison.duration <= 40)) {
            ply.addEffect('fatal_poison', worldToolsSimplified.convertSecondsToTicks(12), { amplifier: 0, showParticles: false });
            ply.addTag(this.poisonTag);
        }
    }

    /**
     * Metodo auxiliar principal encargada de la secuencia de entrada de los backrooms.
     * @param {mc.Player} ply Jugador en concreto a considerar.
     * @returns {Promise<void>} Es asyncrono porque todo esta timeado.
     * @author HaJuegos - 27-12-2026 
     * @private
     * @async
     */
    private async enterBackRoomsSequence(ply: mc.Player, isForced: boolean = false): Promise<void> {
        const id = ply.id;
        const target = CustomDimensionsTypes.BackRooms;
        const origin = ply.dimension.id;

        if (origin == target || this.scenes.has(id) || ply.hasTag(this.sceneTag)) return;
        if (!isForced && (ply.hasTag('backroomsVisited') || !this.isPlyElegible(ply))) return;

        const scene = Symbol();

        this.scenes.set(id, scene);

        /**
         * Funcion auxiliar que comprueba si aun es valido la logica a ejecutar.
         * @param {string} dime Dimension a considerar.
         * @returns {boolean} Devuelve bool dependiendo el caso.
         * @author HaJuegos - 27-12-2026
         */
        const active = (dime: string) => ply.isValid && this.scenes.get(id) == scene && ply.dimension.id == dime && (isForced || dime == target || this.isPlyElegible(ply));

        /**
         * Funcion auxiliar que añade un delay vacio en la logica.
         * @param {number} ticks Ticks a considerar.
         * @author HaJuegos - 27-12-2026
         */
        const wait = (ticks: number) => worldToolsSimplified.setDelay(() => { }, ticks);

        try {
            this.startTerrain(target, this.backRoomsSpawn);

            for (let i = 0; !this.entranceReady && i < 100; i++) {
                await wait(2);

                if (!active(origin)) return;
            }

            if (!this.entranceReady) return;

            const dimension = worldToolsSimplified.getDimension(target)!;
            const head = ply.getHeadLocation();
            const rotation = ply.getRotation();
            const input = mc.InputPermissionCategory;
            const permissions = ply.inputPermissions;

            ply.setDynamicProperty('ha:backrooms_scene', JSON.stringify({
                mode: ply.getGameMode(),
                distance: ply.nameplateRenderDistance,
                movement: permissions.isPermissionCategoryEnabled(input.Movement),
                camera: permissions.isPermissionCategoryEnabled(input.Camera)
            }));

            ply.addTag(this.sceneTag);
            ply.nameplateRenderDistance = 0;
            permissions.setPermissionCategory(input.Movement, false);
            permissions.setPermissionCategory(input.Camera, false);
            ply.playAnimation('animation.player.no_clip.tp');

            if (!ply.getEffect('resistance')) {
                ply.addEffect('resistance', 55, { amplifier: 100, showParticles: false });
            }

            /**
             * Funcion auxiliar que ejecuta una cinematica con la camara.
             * @param {mc.Vector3} location Coords a considerar para la camara.
             * @param {number} pitch Pivote a considerar.
             * @param {number} yaw Pivote a considerar.
             * @param {number} ticks Ticks a considerar.
             * @param {mc.EasingType} easeType Tipo de movimiento a considerar.
             * @author HaJuegos - 27-12-2026 
             */
            const move = (location: mc.Vector3, pitch: number, yaw: number,
                ticks: number, easeType: mc.EasingType) => {
                ply.camera.setCamera('minecraft:free', {
                    location, rotation: { x: pitch, y: yaw },
                    easeOptions: { easeTime: ticks / 20, easeType }
                });
            };

            ply.camera.setCamera('minecraft:free', { location: head, rotation });

            await wait(2);

            for (let i = 1; i <= 5; i++) {
                if (!active(origin)) return;

                move({
                    x: head.x + Math.sin(i * 2) * 0.55,
                    y: head.y - 30 * (i / 5) ** 2,
                    z: head.z + Math.cos(i * 2) * 0.55
                }, 45 + Math.sin(i * 2) * 28, rotation.y + i * 65, 10, mc.EasingType.Linear);

                await wait(10);
            }

            if (!active(origin)) return;

            ply.camera.clear();
            ply.setGameMode(mc.GameMode.Spectator);

            const spawn = this.backRoomsSpawn;
            const landing = { x: spawn.x + 0.5, y: spawn.y, z: spawn.z + 0.5 };

            if (!ply.tryTeleport(landing, { dimension, rotation: { x: 0, y: rotation.y } })) {
                console.warn('[CATLOG] Error: Un jugador quedo estancando al intentar ir a los backrooms.');
                return;
            }

            await wait(6);

            if (!active(target)) return;

            const at = (height: number) => ({ ...landing, y: landing.y + height });
            const yaw = rotation.y;

            if (ply.getGameMode() != mc.GameMode.Spectator) return;

            if (!ply.getEffect('invisibility')) {
                ply.addTag('ha:scene_invisible');
                ply.addEffect('invisibility', 90, { amplifier: 0, showParticles: false });
            }

            ply.camera.setCamera('minecraft:free', {
                location: at(this.camHeight), rotation: { x: 68, y: yaw }
            });

            const glide = async (y: number, pitch: number, ticks: number, ease: mc.EasingType) => {
                if (!active(target)) return false;

                move(at(y), pitch, yaw, ticks, ease);

                await wait(ticks);

                return active(target);
            };

            await wait(4);

            if (!await glide(0.16, 25, 19, mc.EasingType.InQuad)) return;

            if (!await glide(0.36, 6, 4, mc.EasingType.OutQuad)) return;

            if (!await glide(0.21, 12, 5, mc.EasingType.InOutSine)) return;

            await wait(6);

            if (!await glide(1.62, 0, 30, mc.EasingType.InOutSine)) return;

            await wait(1);
        } catch (e) {
            if (!(e instanceof Error)) return;

            console.warn(`[CATLOG] Error: Un jugador tuvo un problema al intentar ir a los backrooms.`, e, e.stack);
        } finally {
            if (this.scenes.get(id) == scene) {
                if (ply.isValid) {
                    this.restorePlayerSequence(ply);
                } else {
                    this.scenes.delete(id);
                };
            }
        }
    }

    /**
     * Metodo auxiliar principal que restaura los estados del jugador que fue afectado a la teletransportacion a los backrooms ya al llegar.
     * @param {mc.Player} ply Jugador principal a considerar.
     * @returns {void}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private restorePlayerSequence(ply: mc.Player): void {
        this.scenes.delete(ply.id);

        if (!ply.hasTag(this.sceneTag)) return;

        const saved = ply.getDynamicProperty('ha:backrooms_scene');
        const state = typeof saved === 'string' ? JSON.parse(saved) : undefined;
        const input = mc.InputPermissionCategory;

        if (ply.hasTag('ha:scene_invisible')) {
            const effect = ply.getEffect('invisibility');

            if (effect && effect.amplifier === 0 && effect.duration <= 90) {
                ply.removeEffect('invisibility');
            };

            ply.removeTag('ha:scene_invisible');
        }

        ply.camera.clear();
        ply.inputPermissions.setPermissionCategory(input.Movement, state?.movement ?? true);
        ply.inputPermissions.setPermissionCategory(input.Camera, state?.camera ?? true);
        ply.nameplateRenderDistance = state?.distance ?? 64;

        if (ply.getGameMode() == mc.GameMode.Spectator) {
            ply.setGameMode(state?.mode ?? mc.GameMode.Survival);
        }

        ply.removeTag(this.sceneTag);
        ply.setDynamicProperty('ha:backrooms_scene', undefined);
    }

    /**
     * Metodo principal que revisa si ya se ha generado previamente las dimensiones custom creadas.
     * @param {string} customDime Dimension custom a considerar.
     * @returns {boolean} Devuelve true o false dependiendo si ya esta generado previamente o no.
     * @author Ha Juegos - 25-07-2026
     * @private
     */
    private async isDimeBuilted(customDime: string): Promise<boolean> {
        const builtedDimes = worldToolsSimplified.getOrCreateScoreboardObj('ha:dimes_createds') as mc.ScoreboardObjective;

        return builtedDimes.getParticipants().some((p) => p.displayName == customDime);
    }

    /**
     * Metodo auxiliar que regenera los datos previamente guardados en el mundo de dimensiones previamente creadas.
     * @returns {void}
     * @author HaJuegos - 15-07-2026
     * @private
     */
    private loadBuiltedDimes(): void {
        afterEventsSimplified.onEntityLoadInWorld((args) => {
            const entity = args.entity;

            if (!entity.isValid) return;

            if (entity.typeId == 'ha:data_world') {
                const builtedDimes = worldToolsSimplified.getOrCreateScoreboardObj('ha:dimes_createds') as mc.ScoreboardObjective;
                const mapDimes = builtedDimes.getParticipants().map(d => d.displayName);

                if (mapDimes.length > 0) {
                    for (const data of mapDimes) {
                        this.builtedDime.add(data);
                    }
                }
            }
        });
    }

    /**
     * Metodo auxiliar que guarda las dimensiones creadas en el mundo por el add-on.
     * @returns {void}
     * @author HaJuegos - 15-07-2026
     * @private
     */
    private async saveDime(): Promise<void> {
        const entityWorldData = await this.getEntityDataWorld();
        const totalDimes = (() => { return worldToolsSimplified.getScoreInObj(entityWorldData, 'ha:dimes_created_count'); });

        for (const data of this.builtedDime) {
            worldToolsSimplified.changeScoreInObj(data, 'ha:dimes_createds', 'set', totalDimes() == 0 ? 1 : totalDimes());
            worldToolsSimplified.changeScoreInObj(entityWorldData, 'ha:dimes_created_count', 'add', 1);
        }

        this.backupWorldData(entityWorldData);
    }

    /**
     * Metodo auxiliar que genera el terreno de los backrooms proceduralmente.
     * @param {string} customDime Dimension en concreto a conciderar. 
     * @param {mc.Vector3} spawnCoords El punto inicial del spawn de la dimension.
     * @returns {Promise<void>}
     * @author HaJuegos - 15-07-2026 
     * @private
     * @async
     */
    private async createBackRoomsTerrain(customDime: string, spawnCoords: mc.Vector3): Promise<void> {
        const rad = 200;
        const height = this.roomHeight;
        const regSize = 16;
        const delayReg = 1;
        const cellSize = 4;
        const wallChance = 0.25;
        const spawnRadiusClear = 5;
        const lighSpace = 6;
        const lighChance = 0.7;
        const chestChance = 0.009;

        const dime = worldToolsSimplified.getDimension(customDime)!;

        /**
         * Funcion auxiliar que crea una seed random para la generacion procedural de los backrooms.
         * @type {(...seeds: {}) => number}
         * @author HaJuegos - 15-07-2026
         */
        const seedRandom = ((...seeds: number[]): number => {
            const raw = Math.sin(seeds.reduce((acc, n, i) => acc + n * (12.9898 + i * 37.719), 0)) * 43758.5453;

            return raw - Math.floor(raw);
        });

        const key = 'ha:backrooms_seed';
        const saved = mc.world.getDynamicProperty(key);

        let seed = typeof saved === 'number' ? saved : Math.floor(Math.random() * 2147483647);

        if (typeof saved !== 'number') {
            mc.world.setDynamicProperty(key, seed);
        };

        const initialSeed = seed;

        /**
         * Funcion auxiliar que randomiza la semilla aleatoriamente.
         * @returns {number} Devuelve el numero aleatorio conseguido.
         * @author HaJuegos - 27-12-2026
         */
        const random = () => {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            return seed / 4294967296;
        };

        /**
         * Funcion auxiliar encargada de hacer un laberinto conexo desde la celda del spawn para asi garantizar una exploracion mas comoda desde el radio establecido formando espacios abiertos.
         * @type {() => { openVertical: Set<string>; openHorizontal: Set<string>; }}
         * @author HaJuegos - 15-07-2026
         */
        const generatePlacement = ((): { openVertical: Set<string>, openHorizontal: Set<string>; } => {
            const halfCells = Math.floor(rad / cellSize);
            const openVertical = new Set<string>();
            const openHorizontal = new Set<string>();
            const visitedCells = new Set<string>(['0,0']);
            const stack: [number, number][] = [[0, 0]];

            while (stack.length > 0) {
                const [ix, iz] = stack[stack.length - 1];
                const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dz]) => {
                    const nix = ix + dx;
                    const niz = iz + dz;

                    return Math.abs(nix) <= halfCells && Math.abs(niz) <= halfCells && !visitedCells.has(`${nix},${niz}`);
                });

                if (dirs.length == 0) {
                    stack.pop();
                    continue;
                }

                const [dx, dz] = dirs[Math.floor(random() * dirs.length)];
                const nix = ix + dx;
                const niz = iz + dz;

                if (dx != 0) {
                    openVertical.add(`${Math.max(ix, nix)},${iz}`);
                } else {
                    openHorizontal.add(`${Math.max(iz, niz)},${ix}`);
                }

                visitedCells.add(`${nix},${niz}`);
                stack.push([nix, niz]);
            }

            for (let k = -halfCells + 1; k <= halfCells; k++) {
                for (let m = -halfCells; m <= halfCells; m++) {
                    if (random() < wallChance) {
                        openVertical.add(`${k},${m}`);
                    }

                    if (random() < wallChance) {
                        openHorizontal.add(`${k},${m}`);
                    }
                }
            }

            return { openVertical, openHorizontal };
        });

        const { openVertical, openHorizontal } = generatePlacement();

        /**
         * Funcion auxiliar que calcula la logica de las paredes procedurales generadas en la dimension para calcular los espacios validos tanto para las paredes como el cofre.
         * @type {(x: number, z: number) => boolean}
         * @author HaJuegos - 16-07-2026
         */
        const isWallAt = ((x: number, z: number): boolean => {
            let isWall = false;

            if (x % cellSize == 0) {
                const k = x / cellSize;
                const m = Math.floor(z / cellSize);

                if (!openVertical.has(`${k},${m}`)) {
                    isWall = true;
                }
            }

            if (z % cellSize == 0) {
                const k = z / cellSize;
                const m = Math.floor(x / cellSize);

                if (!openHorizontal.has(`${k},${m}`)) {
                    isWall = true;
                }
            }

            if (Math.abs(x) <= spawnRadiusClear && Math.abs(z) <= spawnRadiusClear) {
                isWall = false;
            }

            if (x == -rad || x == rad || z == -rad || z == rad) {
                isWall = true;
            }

            return isWall;
        });

        /**
         * Funcion auxiliar que calcula los cofres a poner en los backrooms con loot.
         * @type {(x: number, z: number) => void}
         */
        const placeChest = ((x: number, z: number) => {
            if (isWallAt(x, z)) return;
            if (Math.abs(x) <= spawnRadiusClear && Math.abs(z) <= spawnRadiusClear) return;

            if (seedRandom(initialSeed, x, z) >= chestChance) return;

            const wallN = [
                { dx: 0, dz: -1, rotation: '0_degrees' },
                { dx: 0, dz: 1, rotation: '180_degrees' },
                { dx: -1, dz: 0, rotation: '270_degrees' },
                { dx: 1, dz: 0, rotation: '90_degrees' }
            ].find(({ dx, dz }) => isWallAt(x + dx, z + dz));

            if (!wallN) return;

            const targetX = spawnCoords.x + x;
            const targetY = spawnCoords.y;
            const targetZ = spawnCoords.z + z;

            try {
                dime.runCommand(`structure load ha:backrooms_chest ${targetX} ${targetY} ${targetZ} ${wallN.rotation}`);
            } catch (e) {
                if (!(e instanceof Error)) return;

                console.warn(`[CATLOG] Error: No se pudo generar el cofre de los backrooms en ${targetX} ${targetY} ${targetZ}.`, e, e.stack);
            }
        });

        const regions: { regX: number; regZ: number; }[] = [];

        for (let regX = -rad; regX <= rad; regX += regSize) {
            for (let regZ = -rad; regZ <= rad; regZ += regSize) {
                regions.push({ regX, regZ });
            }
        }

        regions.sort((a, b) => {
            const distA = a.regX * a.regX + a.regZ * a.regZ;
            const distB = b.regX * b.regX + b.regZ * b.regZ;

            return distA - distB;
        });

        /**
         * Funcion auxiliar que carga y pone un bloque para la generacion.
         * @param {number} x Coords X a considerar
         * @param {number} y Coords Y a considerar
         * @param {number} z Coords Z a considerar
         * @author HaJuegos - 27-12-2026
         */
        const block = (x: number, y: number, z: number) => {
            const b = dime.getBlock({ x: spawnCoords.x + x, y: spawnCoords.y + y, z: spawnCoords.z + z });

            if (!b) throw new Error(`Bloque sin cargar: ${x}, ${y}, ${z}`);

            return b;
        };

        /**
         * Funcion auxiliar que revisa si falta algun bloque a generar. 
         * @param b Bloque a considerar.
         * @param type Tipo a considear.
         * @author HaJuegos - 27-12-2026
         */
        const fillMissing = (b: mc.Block, type: string) => {
            if (!b.isAir) return;

            b.setType(type);

            if (b.typeId !== type) throw new Error(`No se pudo colocar ${type}`);
        };

        /**
         * Funcion auxiliar que repara un chunk o bloques vacios de la generacion en cuestion a considerar.
         * @param {number} x Coords X a considerar.
         * @param {number} z Coords Z a considerar.
         * @author HaJuegos - 27-12-2026
         */
        const repair = (x: number, z: number) => {
            const floor = block(x, -1, z);
            const base = block(x, -2, z);
            const ceiling = block(x, height, z);

            const missing = floor.isAir || base.isAir || ceiling.isAir;
            const newColumn = floor.isAir && base.isAir && ceiling.isAir;

            if (!missing) return;

            fillMissing(base, vanilla.MinecraftBlockTypes.Deny);
            fillMissing(floor, (x + z) % 2 == 0 ? vanilla.MinecraftBlockTypes.BrownMushroomBlock : vanilla.MinecraftBlockTypes.PackedMud);

            if (isWallAt(x, z)) {
                for (let y = 0; y < height; y++) {
                    fillMissing(block(x, y, z), vanilla.MinecraftBlockTypes.StrippedBambooBlock);
                }
            } else if (newColumn && block(x, 0, z).isAir) {
                placeChest(x, z);
            }

            const light = x % lighSpace == 0 && z % lighSpace == 0 && seedRandom(x, z, 99) < lighChance;

            fillMissing(ceiling, light ? vanilla.MinecraftBlockTypes.OchreFroglight : vanilla.MinecraftBlockTypes.Beehive);
        };

        const areas = mc.world.tickingAreaManager;
        const pending = [...regions];
        const attempts = new Map<string, number>();

        while (pending.length) {
            const { regX, regZ } = pending.shift()!;

            const toX = Math.min(regX + regSize - 1, rad);
            const toZ = Math.min(regZ + regSize - 1, rad);
            const tickArea = `backroom_reg_${regX}_${regZ}`;

            try {
                if (areas.hasTickingArea(tickArea)) {
                    areas.removeTickingArea(tickArea);
                };

                await areas.createTickingArea(tickArea, {
                    dimension: dime,
                    from: { x: spawnCoords.x + regX, y: spawnCoords.y - 2, z: spawnCoords.z + regZ },
                    to: { x: spawnCoords.x + toX, y: spawnCoords.y + height, z: spawnCoords.z + toZ }
                });

                for (let x = regX; x <= toX; x++) {
                    for (let z = regZ; z <= toZ; z++) repair(x, z);
                }

                if (regX <= 0 && toX >= 0 && regZ <= 0 && toZ >= 0) {
                    this.entranceReady = true;
                };
            } catch (e) {
                if (!(e instanceof Error)) return;

                const count = (attempts.get(tickArea) ?? 0) + 1;

                attempts.set(tickArea, count);

                if (count == 1 || count % 10 == 0) {
                    console.warn(`[CATLOG] Error: El area ${tickArea}, intento generar el area las veces ${count}.`, e, e.stack);
                }

                if (count < 3) {
                    pending.unshift({ regX, regZ });
                } else {
                    pending.push({ regX, regZ });
                };
            } finally {
                if (areas.hasTickingArea(tickArea)) {
                    areas.removeTickingArea(tickArea);
                };
            }
            const failures = attempts.get(tickArea) ?? 0;

            await mc.system.waitTicks(failures ? Math.min(200, failures * 5) : delayReg);
        }

        if (!await this.isDimeBuilted(customDime)) {
            this.builtedDime.add(customDime);

            await this.saveDime();
        }
    }

    /**
     * Metodo auxiliar que revisa e iniciar la generacion de terrero como instancia llamada al inicio y al relogear el mundo.
     * @param {string} id ID de la dimension a considerar.
     * @param {mc.Vector3} spawn Coordenadas iniciales a considerar.
     * @returns {void}
     * @author HaJuegos - 27-12-2026
     * @private
     */
    private startTerrain(id: string, spawn: mc.Vector3): void {
        if (this.terrainRunning || this.terrainPasses >= this.maxTerrainPasses) return;

        this.terrainRunning = true;

        /**
         * Funcion auxiliar que ejecuta las pasadas y construccion de terreno de los backrooms para asegurar su buena generacion final.
         * @author HaJuegos - 30-12-2026
         * @returns {*} 
         * @async
         */
        const run = async () => {
            const target = this.terrainPasses < 2 ? 2 : 3;

            while (this.terrainPasses < target) {
                await this.createBackRoomsTerrain(id, spawn);

                this.terrainPasses++;

                if (this.terrainPasses < target) {
                    await mc.system.waitTicks(40);
                }
            }
        };

        void run().catch(console.warn).finally(() => {
            this.terrainRunning = false;
        });
    }

    /**
     * Metodo principal que controla la generacion de mobs en los backrooms detectando los jugadores en dicha dimension.
     * @returns {void}
     * @author HaJuegos - 16-07-2026
     * @private
     */
    private generateMobsBackRooms(): void {
        if (this.mobsLoopStarted) return;

        this.mobsLoopStarted = true;

        const mobsToSpawn = [
            vanilla.MinecraftEntityTypes.Bee,
            vanilla.MinecraftEntityTypes.Breeze,
            vanilla.MinecraftEntityTypes.ZombiePigman,
            vanilla.MinecraftEntityTypes.Zombie,
            vanilla.MinecraftEntityTypes.Skeleton,
            vanilla.MinecraftEntityTypes.Parched,
            vanilla.MinecraftEntityTypes.Stray,
            vanilla.MinecraftEntityTypes.ZombieVillagerV2,
            vanilla.MinecraftEntityTypes.Creaking,
            vanilla.MinecraftEntityTypes.Enderman,
            vanilla.MinecraftEntityTypes.Silverfish,
            vanilla.MinecraftEntityTypes.Endermite,
            vanilla.MinecraftEntityTypes.Bogged,
            vanilla.MinecraftEntityTypes.Husk,
            vanilla.MinecraftEntityTypes.MagmaCube,
            vanilla.MinecraftEntityTypes.Guardian,
            vanilla.MinecraftEntityTypes.ElderGuardian,
            vanilla.MinecraftEntityTypes.WitherSkeleton,
            vanilla.MinecraftEntityTypes.WanderingTrader,
            vanilla.MinecraftEntityTypes.Vindicator,
            vanilla.MinecraftEntityTypes.Pillager,
            vanilla.MinecraftEntityTypes.Salmon,
            vanilla.MinecraftEntityTypes.Fox,
            vanilla.MinecraftEntityTypes.Allay,
            vanilla.MinecraftEntityTypes.Witch,
            vanilla.MinecraftEntityTypes.Warden,
            vanilla.MinecraftEntityTypes.PiglinBrute,
            vanilla.MinecraftEntityTypes.Hoglin
        ];
        const minRad = 10;
        const maxRad = 54;
        const spawnAtts = 3;

        worldToolsSimplified.setLoop(() => {
            const dime = worldToolsSimplified.getDimension(CustomDimensionsTypes.BackRooms)!;
            const plys = dime.getPlayers().filter(p => this.isPlyElegible(p) && !this.returning.has(p.id));

            for (const ply of plys) {
                for (let i = 0; i < spawnAtts; i++) {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = minRad + Math.random() * (maxRad - minRad);
                    const targetX = Math.floor(ply.location.x + Math.cos(angle) * distance);
                    const targetZ = Math.floor(ply.location.z + Math.sin(angle) * distance);
                    const targetY = Math.floor(ply.location.y);

                    try {
                        const validBlock = dime.getBlock({ x: targetX, y: targetY, z: targetZ });
                        const floorBlock = dime.getBlock({ x: targetX, y: targetY - 1, z: targetZ });

                        if (!validBlock || !floorBlock) continue;

                        const isAir = validBlock.isAir;
                        const isValid = floorBlock.typeId == vanilla.MinecraftBlockTypes.PackedMud || floorBlock.typeId == vanilla.MinecraftBlockTypes.BrownMushroomBlock;

                        if (isAir && isValid) {
                            const randomMob = mobsToSpawn[Math.floor(Math.random() * mobsToSpawn.length)];

                            dime.spawnEntity(randomMob, { x: targetX + 0.5, y: targetY, z: targetZ + 0.5 }, { spawnEvent: 'minecraft:entity_spawned' });
                        }
                    } catch { }
                }
            }
        }, worldToolsSimplified.convertSecondsToTicks(3));
    }

    /**
     * Metodo principal que registra las dimensiones custom registradas en el add-on.
     * @returns {void}
     * @author HaJuegos - 15-07-2026
     * @private 
     */
    private registerDimensions(): void {
        for (const dime of this.listOfDimes) {
            if (dime.onCreateEvents) {
                afterEventsSimplified.onPlayerSpawns((args) => {
                    const firts = args.initialSpawn;

                    if (!firts) return;

                    dime.onCreateEvents?.(dime.idPrefix, dime.spawnLocation);
                });
            }
        }
    }
}

new CustomDimensionsManager();