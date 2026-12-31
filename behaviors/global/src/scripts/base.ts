import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { worldToolsSimplified } from 'simplified-mojang-api';

/**
 * Clase padre de todos los eventos principales del add-on a base de scripts.
 * @author HaJuegos - 07-08-2026
 */
export class TL15DBaseManager {
    /**
     * Variache cache que almacena las entidades principales a generar.
     * @type {?mc.Entity}
     * @author HaJuegos - 27-12-2026
     * @private
     * @static
     */
    private static cachedData?: mc.Entity;

    /**
     * Variable cache que almacena los datos pendientes a generar.
     * @type {?Promise<mc.Entity>}
     * @author HaJuegos - 27-12-2026
     * @private
     * @static
     */
    private static pendingData?: Promise<mc.Entity>;

    /**
     * Variable que controla el estado del baneo automatico del servidor.
     * @type {boolean}
     * @author HaJuegos - 07-07-2026
     * @protected
     */
    protected static banState: boolean = true;

    /**
     * Los rangos personalizables para usuarios que compraron un Ko-Fi en mi pagina :3
     * @type {({ namePly: string | string[]; rank: string; colorCode: string; }[])}
     * @author HaJuegos - 19-03-2026
     * @protected
    */
    protected customRanks: CustomRankTemplate[] = [
        { plyName: 'BigRoyer', nameRank: ['OWNER', 'DEV'], colorCode: ['§l§e', '§l§g'] },
        { plyName: 'Ha Juegos', nameRank: ['DEV', 'Gay'], colorCode: ['§l§g', '§l§d'] },
        { plyName: 'llConvex38ll', nameRank: 'DEV', colorCode: '§l§g' },
        { plyName: 'XChitoX3083', nameRank: 'Diresito Lover', colorCode: '§c' },
        { plyName: 'Dyaerl', nameRank: 'DaoLover', colorCode: '§a' },
        { plyName: 'Mattols7886', nameRank: 'Rey grasoso', colorCode: '§e' },
        { plyName: 'taracubayano', nameRank: 'The Last Survivor', colorCode: '§b' },
        { plyName: 'Stazku', nameRank: 'MvpBtw', colorCode: '§e' },
        { plyName: 'MetWee', nameRank: 'FanDeGeoKiller', colorCode: '§d' },
        { plyName: 'El Dahp', nameRank: 'Zzz', colorCode: '§l§a' },
        { plyName: 'SrLoboMCTuber', nameRank: 'Fan de Diresito uwu ', colorCode: '§l§d' },
        { plyName: 'ItsAncientMC', nameRank: 'Main-Astra', colorCode: '§l§u' },
        { plyName: 'Diresito', nameRank: 'nyaowodirepene', colorCode: '§l§a' },
        { plyName: 'macros skill', nameRank: 'Bendies2', colorCode: '§a' },
        { plyName: 'ShedowXDYT', nameRank: 'ElFurro', colorCode: '§1' },
        { plyName: 'fede p5959', nameRank: 'MvpBtw', colorCode: '§e' },
        { plyName: 'GEOKILLER', nameRank: 'GeoPerro', colorCode: '§u' },
        { plyName: 'zVicX9198', nameRank: 'The Lagger', colorCode: '§u' },
        { plyName: ['CopyCat Mc', 'pwsCopyk', 'CopyLay'], nameRank: ['Gato', 'GatoTester'], colorCode: ['§d§l', '§9'] },
        { plyName: 'Iam4ndrew', nameRank: 'SoSneaky SpeedRunner', colorCode: '§u§l' },
        { plyName: 'CloudMrcZ', nameRank: ['Sobreviviente', 'CloudTester'], colorCode: ['§l§4', '§9'] },
        { plyName: ['KyzaxxLL', 'pwsZax', 'ChangoZax'], nameRank: 'Pelowisos', colorCode: '§l§d' },
        { plyName: 'Emiliocrack1355', nameRank: 'El Furro', colorCode: '§c§l' },
        { plyName: 'AlternativeGWG', nameRank: 'Cataclysm', colorCode: '§p§l' },
        { plyName: 'Loadingod9367', nameRank: 'The Last Hater', colorCode: '§u' },
    ];

    /**
    * Variables iniciales de las reglas que se ponen automaticamente al iniciar el mundo.
    * @type {Partial<Record<mc.GameRule, boolean | number>>}
    * @protected
    * @author HaJuegos - 12-03-2026
    */
    protected initialGameRules: Partial<Record<mc.GameRule, boolean | number | string>> = {
        [mc.GameRule.CommandBlockOutput]: false,
        [mc.GameRule.DoDayLightCycle]: true,
        [mc.GameRule.DoImmediateRespawn]: true,
        [mc.GameRule.DoWeatherCycle]: true,
        [mc.GameRule.KeepInventory]: true,
        [mc.GameRule.PlayersSleepingPercentage]: 9999,
        [mc.GameRule.Pvp]: true,
        [mc.GameRule.RandomTickSpeed]: 2,
        [mc.GameRule.RecipesUnlock]: true,
        [mc.GameRule.SendCommandFeedback]: false,
        [mc.GameRule.ShowBorderEffect]: false,
        [mc.GameRule.ShowCoordinates]: true,
        [mc.GameRule.ShowDaysPlayed]: true,
        [mc.GameRule.ShowRecipeMessages]: true,
        [mc.GameRule.ShowTags]: true,
        [mc.GameRule.SpawnRadius]: 2,
        [mc.GameRule.PlayerWaypoints]: mc.PlayerWaypointsMode.Everyone
    };

    /**
     * Variable general donde se va a almacenar los datos de respaldo.
     * @type {string}
     * @author HaJuegos - 30-12-2026
     * @readonly
     * @private
     */
    private readonly worldDataBackupKey: string = 'ha:worlddata_backup';

    /**
     * Metodo auxiliar que obtiene datos del rango personalizado por nombre.
     * @param {string} name Nombre del jugador.
     * @param {boolean} isOp Condicion a validar si el jugador es operador o no.
     * @param {boolean} isSurvival Condicion a validar si el jugador esta en survival.
     * @param {boolean} isDeath Condicion a valdiar si el jugador ya esta muerto.
     * @returns {{ namePly: string | string[]; rank: string; colorCode: string; } | undefined}
     * @author HaJuegos - 18-06-2026
     * @protected
     */
    protected getRanksPlys(name: string, isOp: boolean, isSurvival: boolean, isDeath: boolean): string {
        const data = this.customRanks.find((r) => Array.isArray(r.plyName) ? r.plyName.includes(name) : r.plyName == name);
        const extraRanks: string[] = [];

        if (isOp && !isSurvival) {
            extraRanks.push('§j§lEspectador');
        }

        if (isDeath) {
            extraRanks.push('§8§lMuerto');
        }

        if (!data) {
            return extraRanks.length > 0 ? extraRanks.join('§r§7§l] [§r') : '§4§lSobreviviente';
        };

        let baseRanks = '';

        if (!Array.isArray(data.nameRank)) {
            const color = Array.isArray(data.colorCode) ? data.colorCode[0] : data.colorCode;

            baseRanks = `${color}${data.nameRank}`;
        } else {
            const multipleRanks = data.nameRank.map((rank, i) => {
                const color = Array.isArray(data.colorCode) ? data.colorCode[i] : data.colorCode;

                return `${color}${rank}`;
            });

            baseRanks = multipleRanks.join('§r§7§l] [§r');
        }

        if (extraRanks.length > 0) {
            return `${baseRanks}§r§7§l] [§r${extraRanks.join('§r§7§l] [§r')}`;
        }

        return baseRanks;
    }

    /**
     * Metodo auxiliar que simplifica la informacion de la localizacion de un Vector3.
     * @param {mc.Vector3} coords La localizacion en concreto.
     * @returns {string} La informacion simplificada.
     * @author HaJuegos - 12-03-2026
     * @protected
     */
    protected simplifiedCoords(coords: mc.Vector3): string {
        return `X: ${Math.floor(coords.x)} Y: ${Math.floor(coords.y)} Z: ${Math.floor(coords.z)}`;
    }

    /**
     * Metodo auxiliar que simplifica la informacion de la dimension obtenida.
     * @param {mc.Dimension} dime Dimension en concreto a simplificar. 
     * @returns {string} La informacion simplificada.
     * @author HaJuegos - 12-03-2026 
     * @protected
     */
    protected simplifiedDimension(dime: mc.Dimension): string {
        const dimensionMap: { [key: string]: string; } = {
            'overworld': 'Overworld',
            'nether': 'Nether',
            'the_end': 'The End'
        };

        const dimensionId = dime.id.replace('minecraft:', '');

        return dimensionMap[dimensionId] ?? dimensionId;
    }

    /**
     * Metodo auxiliar que controla el rango personalizado y general con su vida actua a los jugadores o entidades como el brute.
     * @param {mc.Player} ply Jugador o entidad en cuestion.
     * @param {?number} [currentH] (Opcional) La vida a asignar al rango, su vida actual.
     * @param {?number} [maxH] (Opcional) La vida a asignar al rango, su vida maxima que puede llegar.
     * @param {?boolean} [isTakingDamage] (Opcional) Solo para efectos visuales para poner el nombre en rojo al recibir daño.
     * @author HaJuegos - 02-04-2026
     * @protected
     */
    protected setCustomRank(targetEntity: mc.Player | mc.Entity, currentH?: number, maxH?: number, isTakingDamage?: boolean): void {
        if (!targetEntity.isValid) return;

        const name = (targetEntity instanceof mc.Player) ? targetEntity.name : targetEntity.typeId.split(':').pop()!.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');

        const healthComponent = targetEntity.getComponent(mc.EntityComponentTypes.Health);

        if (!healthComponent) return;

        const actualCurrentH = currentH ?? Math.floor(healthComponent.currentValue ?? 0);
        const actualMaxH = maxH ?? healthComponent.effectiveMax ?? healthComponent.defaultValue ?? 20;
        const isOp = (targetEntity instanceof mc.Player) ? targetEntity.playerPermissionLevel == mc.PlayerPermissionLevel.Operator : false;
        const isSurvi = (targetEntity instanceof mc.Player) ? (targetEntity.getGameMode() == mc.GameMode.Survival || targetEntity.getGameMode() == mc.GameMode.Adventure) : false;
        const isDeath = (targetEntity instanceof mc.Player) ? targetEntity.hasTag('death') : false;

        const ranks = this.getRanksPlys(name, isOp, isSurvi, isDeath);
        const isLinked = targetEntity.hasTag('isLinked') ? '' : '';
        const iconDamage = isTakingDamage ? '' : '';
        const colorDamage = isTakingDamage ? '§4§l' : '§4';

        const finalRanks = `§7§l[§r${ranks}§r§7§l]§r${isLinked}\n${name} ${colorDamage}${actualCurrentH}/${actualMaxH}§r${iconDamage}`;

        targetEntity.nameTag = finalRanks;

        if (isTakingDamage) {
            worldToolsSimplified.setDelay(() => {
                if (!targetEntity.isValid) return;

                this.setCustomRank(targetEntity);
            }, worldToolsSimplified.convertSecondsToTicks(0.2));
        }
    }

    /**
     * Metodo auxiliar principal que obtiene la entidad encargada de los datos del mundo guardados en el mundo.
     * @returns {mc.Entity} La entidad obtenida de los datos del mundo.
     * @author HaJuegos - 12-07-2026
     * @protected
     */
    protected getEntityDataWorld(): Promise<mc.Entity> {
        if (TL15DBaseManager.cachedData?.isValid) {
            return Promise.resolve(TL15DBaseManager.cachedData);
        }

        return TL15DBaseManager.pendingData ??= this.loadWorldData().then(entity => {
            const objective = worldToolsSimplified.getOrCreateScoreboardObj('ha:debuffs_state') as mc.ScoreboardObjective;

            if (!objective.hasParticipant(entity)) {
                objective.setScore(entity, 1);
                this.backupWorldData(entity);
            }

            TL15DBaseManager.cachedData = entity;

            return entity;
        }).finally(() => {
            TL15DBaseManager.pendingData = undefined;
        });
    }

    /**
     * Metodo auxiliar principal que carga la entidad de datos principales de o mas bien, la entidad principal encargada de guardar todos los datos persistentes del mundo.
     * @returns {Promise<mc.Entity>} Es asincrono porque espera todas las acciones iniciales.
     * @author HaJuegos - 27-12-2026 
     * @private
     * @async
     */
    private async loadWorldData(): Promise<mc.Entity> {
        await mc.system.waitTicks(1);

        const over = mc.world.getDimension(vanilla.MinecraftDimensionTypes.Overworld);
        const key = 'ha:data_world_location';
        const saved = mc.world.getDynamicProperty(key) as mc.Vector3 | undefined;
        const findEntity = () => over.getEntities({ type: 'ha:data_world' }).find(entity => entity.isValid);
        const existing = findEntity();
        const spawnLoc = saved ?? existing?.location ?? over.getPlayers()[0]?.location ?? { x: 0, y: 0, z: 0 };
        const area = await worldToolsSimplified.getOrCreateTickingArea('ha:spawn_area', {
            dimension: over,
            from: spawnLoc,
            to: spawnLoc
        });

        if (!area) {
            throw new Error('[CATLOG] Error: No se pudo cargar el área de worlddata.');
        }

        for (let i = 0; i < 20; i++) {
            if (over.isChunkLoaded(spawnLoc)) break;

            await mc.system.waitTicks(5);
        }

        if (!over.isChunkLoaded(spawnLoc)) {
            throw new Error('[CATLOG] Error: El chunk de worlddata no está cargado.');
        }

        const attempts = saved ? 10 : 2;

        for (let i = 0; i < attempts; i++) {
            const entity = findEntity();

            if (entity) {
                mc.world.setDynamicProperty(key, entity.location);

                return entity;
            }

            await mc.system.waitTicks(5);
        }

        const recovered = findEntity();

        if (recovered) return recovered;

        if (!over.isChunkLoaded(spawnLoc)) {
            throw new Error('[CATLOG] Error: El chunk de worlddata se descargó.');
        }

        const entity = over.spawnEntity('ha:data_world' as mc.VanillaEntityIdentifier, spawnLoc);

        mc.world.setDynamicProperty(key, entity.location);

        try {
            const restored = this.restoreWorldData(entity);

            if (!restored) {
                worldToolsSimplified.changeScoreInObj(entity, 'ha:debuffs_state', 'set', 1);
                this.backupWorldData(entity);
            }

            if (saved) {
                console.warn(restored ? '[CATLOG] Info: Worlddata regenerada y datos recuperados.' : '[CATLOG] Error: Worlddata regenerada sin respaldo disponible.');
            }

            return entity;
        } catch (e) {
            if (entity.isValid) {
                entity.remove();
            };

            throw e;
        }
    }

    /**
     * Metodo auxiliar principal que copia los datos de world entity como copia de seguridad.
     * @param {mc.Entity} entity Entidad en cuestion a considerar.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @protected
     */
    protected backupWorldData(entity: mc.Entity): void {
        if (!entity.isValid) return;

        const backup: Record<string, number> = {};

        for (const objective of mc.world.scoreboard.getObjectives()) {
            if (!objective.hasParticipant(entity)) continue;

            const score = objective.getScore(entity);

            if (typeof score === 'number') {
                backup[objective.id] = score;
            }
        }

        const serialized = JSON.stringify(backup);
        const previous = mc.world.getDynamicProperty(this.worldDataBackupKey);

        if (serialized === previous) return;

        if (typeof previous === 'string') {
            try {
                const parsed = JSON.parse(previous);

                if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && Object.values(parsed).every(Number.isSafeInteger)) {
                    mc.world.setDynamicProperty('ha:worlddata_backup_previous', previous);
                }
            } catch {
                console.warn('[CATLOG] Error: El respaldo anterior de worlddata está corrupto.');
            }
        }

        mc.world.setDynamicProperty(this.worldDataBackupKey, serialized);
    }

    /**
     * Metodo auxiliar principal que restaura la copia de los datos de world entity.
     * @param {mc.Entity} entity Entidad en cuestion a considerar.
     * @returns {boolean} Devuelve bool dependiendo si salio bien o no.
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private restoreWorldData(entity: mc.Entity): boolean {
        if (!entity.isValid) return false;

        const keys = [
            this.worldDataBackupKey,
            'ha:worlddata_backup_previous'
        ];

        for (const key of keys) {
            const raw = mc.world.getDynamicProperty(key);

            if (typeof raw !== 'string') continue;

            let backup: Record<string, number>;

            try {
                backup = JSON.parse(raw);

                if (!backup || typeof backup !== 'object' || Array.isArray(backup) || !Object.values(backup).every(value => Number.isInteger(value) && value >= -2147483648 && value <= 2147483647)) {
                    throw new Error('[CATLOG] Error: Estructura de respaldo inválida.');
                }
            } catch (e) {
                console.warn(`[CATLOG] Error: Respaldo corrupto: ${key}`, e);

                mc.world.setDynamicProperty(`${key}_corrupt`, raw);

                continue;
            }

            for (const [id, value] of Object.entries(backup)) {
                const objective = mc.world.scoreboard.getObjective(id) ?? mc.world.scoreboard.addObjective(id);

                objective.setScore(entity, value);
            }

            if (key !== this.worldDataBackupKey) {
                console.warn('[CATLOG] Info: Worlddata recuperada desde el respaldo secundario.');

                mc.world.setDynamicProperty(this.worldDataBackupKey, raw);
            }

            return true;
        }

        return false;
    }
}