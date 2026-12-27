import * as mc from "@minecraft/server";
import * as vanilla from "@minecraft/vanilla-data";

import { afterEventsSimplified, beforeEventsSimplified, customEventsManager, worldToolsSimplified } from "simplified-mojang-api";
import { TL15DBaseManager } from "../base";

/**
 * Clase hijo que maneja los eventos principales o mecanicas de las entidades.
 * @author HaJuegos - 22-03-2026
 */
class EntityEventsManager extends TL15DBaseManager {
    /**
     * Variable adiccional y auxiliar en caso para evitar que las entidades que generan llamas no se muevan de su posicion.
     * @type {Map<string, { coords: mc.Vector3, dime: mc.Dimension; }>}
     * @author HaJuegos - 13-08-2026
     * @readonly
     * @private
     */
    private readonly llamasGeneratorsCoords: Map<string, { coords: mc.Vector3, dime: mc.Dimension; }> = new Map();

    /**
     * Variable general que contiene los offsets generales de la slime pearl a teletransportarse.
     * @type {{ [x: number]: {}; }}
     * @author HaJuegos - 24-12-2026
     * @readonly
     * @private
     */
    private readonly offSetsSlimePearl = {
        [mc.Direction.Up]: [0, 1, 0],
        [mc.Direction.Down]: [0, -2, 0],
        [mc.Direction.North]: [0, 0, -1],
        [mc.Direction.South]: [0, 0, 1],
        [mc.Direction.East]: [1, 0, 0],
        [mc.Direction.West]: [-1, 0, 0]
    };

    /**
     * Eventos iniciales de la clase cuando es llamada o inicializada.
     * @constructor     */
    constructor () {
        super();

        this.onHitSystem();
        this.onExplodesSystem();
        this.onSpawnEntitysSystem();
        this.staticEventsEntity();
        this.bruteDetails();
    }

    /**
     * Metodo principal donde se maneja las logicas principales cuando una entidad golpea a otra.
     * @author HaJuegos - 23-03-2026 
     * @private
     */
    private onHitSystem(): void {
        afterEventsSimplified.onHitEntity((args) => {
            const hitEntity = args.hitEntity;
            const sourceEntity = args.damagingEntity;

            if (hitEntity && sourceEntity) {
                switch (sourceEntity.typeId) {
                    case vanilla.MinecraftEntityTypes.Fox: {
                        if (hitEntity instanceof mc.Player) {
                            this.stealItemsSystem(hitEntity, sourceEntity);

                            const canDropItems = sourceEntity.getProperty('ha:can_drop_inv') as boolean;

                            if (canDropItems) {
                                sourceEntity.triggerEvent('ha:set_persistance_items');
                            }
                        }
                    } break;
                    case vanilla.MinecraftEntityTypes.Hoglin: {
                        const hitDime = hitEntity.dimension;
                        const hitCoords = hitEntity.location;
                        const minecartsNear = hitDime.getEntities({ location: hitCoords, maxDistance: 10, families: ['minecart'] });
                        const boatsNear = hitDime.getEntities({ location: hitCoords, maxDistance: 10, families: ['boat'] });
                        const entities = [...boatsNear, ...minecartsNear];

                        if (entities.length > 0) {
                            for (const entity of entities) {
                                entity.runCommand(`playsound mob.wither.break_block @a ~~~`);
                                entity.remove();
                            }
                        }
                    } break;
                    case vanilla.MinecraftEntityTypes.Dolphin: {
                        if (hitEntity instanceof mc.Player) {
                            worldToolsSimplified.changeScoreInObj(hitEntity, 'dolphinTimer', 'add', 3);
                            hitEntity.addTag('hasDolphinDamage');
                        }
                    } break;
                    case vanilla.MinecraftEntityTypes.ZombieHorse:
                    case vanilla.MinecraftEntityTypes.SkeletonHorse: {
                        const dime = hitEntity.dimension;
                        const coords = hitEntity.location;

                        hitEntity.addEffect('slowness', worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 0 });
                        hitEntity.addEffect('nausea', worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 0 });
                        hitEntity.addEffect('mining_fatigue', worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 0 });

                        dime.spawnEntity((sourceEntity.typeId == vanilla.MinecraftEntityTypes.SkeletonHorse) ? vanilla.MinecraftEntityTypes.Skeleton : vanilla.MinecraftEntityTypes.Zombie, coords);
                    } break;
                    case vanilla.MinecraftEntityTypes.Spider:
                    case vanilla.MinecraftEntityTypes.CaveSpider: {
                        const isRider = sourceEntity.getProperty('ha:special_jockey') ?? false;

                        if (isRider) {
                            hitEntity.runCommand(`effect @s clear`);
                        }

                        hitEntity.runCommand(`fill ~3 ~3 ~-3 ~-3 ~-3 ~3 web replace air`);
                    } break;
                    case vanilla.MinecraftEntityTypes.Husk:
                    case vanilla.MinecraftEntityTypes.Frostbite:
                    case vanilla.MinecraftEntityTypes.Zombie: {
                        const isRider = sourceEntity.getProperty('ha:special_jockey') ?? false;

                        if (isRider) {
                            hitEntity.runCommand(`effect @s clear`);
                        }

                        if (hitEntity instanceof mc.Player) {
                            customEventsManager.randomizeInvPly(hitEntity);
                        }
                    } break;
                    case vanilla.MinecraftEntityTypes.PiglinBrute: {
                        const coords = hitEntity.location;
                        const dime = hitEntity.dimension;
                        const minecartsNear = dime.getEntities({ location: coords, maxDistance: 10, families: ['minecart'] });
                        const boatsNear = dime.getEntities({ location: coords, maxDistance: 10, families: ['boat'] });
                        const entities = [...boatsNear, ...minecartsNear];

                        if (entities.length > 0) {
                            for (const entity of entities) {
                                entity.runCommand(`playsound mob.wither.break_block @a ~~~`);
                                entity.remove();
                            }
                        }

                        if (sourceEntity.hasTag('bruteCritic')) {
                            dime.playSound('game.player.attack.critical', coords);
                            dime.spawnParticle('minecraft:critical_hit_emitter', { x: coords.x, y: coords.y + 2, z: coords.z });
                        };
                    } break;
                    case vanilla.MinecraftEntityTypes.Vex: {
                        const isFromEnd = sourceEntity.getProperty('ha:is_from_end') ?? false;

                        if (!isFromEnd) return;

                        hitEntity.addEffect('slowness', worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 9 });
                    } break;
                }

                switch (hitEntity.typeId) {
                    case vanilla.MinecraftEntityTypes.EnderCrystal: {
                        const variant = hitEntity.getComponent(mc.EntityComponentTypes.Variant);

                        if (!variant) return;

                        if (variant.value == 1 && (sourceEntity instanceof mc.Player)) {
                            hitEntity.triggerEvent('ha:crystal_explode_end');
                        } else {
                            hitEntity.triggerEvent('minecraft:crystal_explode');
                        }

                    } break;
                }
            }
        });

        afterEventsSimplified.onHurtEntity((args) => {
            const source = args.damageSource;
            const sourceEntity = source.damagingEntity;
            const hitEntity = args.hurtEntity;

            if (hitEntity && sourceEntity) {
                switch (sourceEntity.typeId) {
                    case vanilla.MinecraftEntityTypes.Slime: {
                        hitEntity.addEffect('poison', worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.MagmaCube: {
                        hitEntity.setOnFire(30);
                    } break;
                    case vanilla.MinecraftEntityTypes.Parched: {
                        hitEntity.addEffect('weakness', worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.Bogged: {
                        hitEntity.addEffect('poison', worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.Stray: {
                        hitEntity.addEffect('slowness', worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.Husk: {
                        hitEntity.addEffect('hunger', worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.Frostbite: {
                        hitEntity.addEffect("freezing", worldToolsSimplified.convertSecondsToTicks(600), { amplifier: 3, showParticles: true });
                    } break;
                    case 'ha:soul_ghast': {
                        hitEntity.addEffect('slowness', worldToolsSimplified.convertSecondsToTicks(10), { amplifier: 3, showParticles: true });
                    } break;
                    case vanilla.MinecraftEntityTypes.Wither: {
                        if (source.cause == mc.EntityDamageCause.entityAttack) {
                            hitEntity.addEffect('levitation', worldToolsSimplified.convertSecondsToTicks(20), { amplifier: 0 });
                        }
                    } break;
                    case 'ha:bear_trap': {
                        sourceEntity.triggerEvent('ha:start_despawn');

                        worldToolsSimplified.changeScoreInObj(hitEntity as mc.Player, 'timerBearTrap', 'add', 5);

                        hitEntity.triggerEvent('ha:set_in_trap_mode');
                        hitEntity.addTag('hasBearTrap');
                    } break;
                }
            }
        });

        afterEventsSimplified.onProjectileHitEntity((args) => {
            try {
                const { source, projectile } = args;

                if (projectile?.typeId === vanilla.MinecraftEntityTypes.ShulkerBullet) {
                    this.shulkerBallEvents(projectile);
                }

                const target = args.getEntityHit()?.entity;

                if (!source?.isValid || !target?.isValid) return;

                switch (projectile?.isValid ? projectile.typeId : undefined) {
                    case 'ha:slime_pearl': {
                        const location = target.location;
                        const dimension = target.dimension;

                        if (source.tryTeleport(location, { dimension })) {
                            dimension.playSound('ui.slime_pearl.hit', location);
                        }

                        target.applyDamage(2, { damagingEntity: source, damagingProjectile: projectile });
                        projectile.remove();
                    } break;

                    case 'minecraft:arrow': {
                        const variant = projectile.getComponent(mc.EntityComponentTypes.Variant);

                        if (variant?.value === 1) {
                            target.addEffect('nausea', worldToolsSimplified.convertSecondsToTicks(60), { amplifier: 0 });
                        }
                    } break;
                }

                if (!target.isValid) return;

                const arrowEffcs: Record<string, string> = {
                    [vanilla.MinecraftEntityTypes.Parched]: 'weakness',
                    [vanilla.MinecraftEntityTypes.Bogged]: 'poison',
                    [vanilla.MinecraftEntityTypes.Stray]: 'slowness'
                };

                const effect = arrowEffcs[source.typeId];

                if (effect) {
                    target.addEffect(effect, worldToolsSimplified.convertSecondsToTicks(30), { amplifier: 3, showParticles: true });
                }

                if (source.typeId === vanilla.MinecraftEntityTypes.SnowGolem) {
                    const variant = source.getComponent(mc.EntityComponentTypes.Variant);

                    if (variant?.value === 1 && target.tryTeleport(source.location, { dimension: source.dimension })) {
                        if (target instanceof mc.Player) target.playSound('mob.endermen.portal');
                    }
                }
            } catch { }
        });

        afterEventsSimplified.onProjectileHitBlock((args) => {
            try {
                const { source, projectile } = args;

                if (!projectile?.isValid || projectile.typeId != 'ha:slime_pearl') return;

                if (!source?.isValid) {
                    return projectile.remove();
                };

                const hit = args.getBlockHit();
                const { x, y, z } = hit.block.location;
                const [dx, dy, dz] = this.offSetsSlimePearl[hit.face];
                const location = { x: x + 0.5 + dx, y: y + dy, z: z + 0.5 + dz };
                const dimension = hit.block.dimension;

                projectile.remove();

                if (source.tryTeleport(location, { dimension })) {
                    dimension.playSound('ui.slime_pearl.hit', location);
                }
            } catch { }
        });

        beforeEventsSimplified.onInteractEntity((args) => {
            const hitEntity = args.target;
            const sourcePly = args.player;

            if (hitEntity.typeId == 'ha:socrates_npc') {
                const chance = Math.random() < 0.25;

                if (chance) {
                    args.cancel = true;

                    const randomDialogueIndex = Math.floor(Math.random() * 4) + 1;

                    worldToolsSimplified.setRun(() => {
                        hitEntity.triggerEvent('ha:set_npc_mode');
                        hitEntity.nameTag = 'Socrates';

                        worldToolsSimplified.setDelay(() => {
                            sourcePly.runCommand(`dialogue open @e[type=ha:socrates_npc,c=1] @s socrates_bullshit${randomDialogueIndex}`);
                        }, worldToolsSimplified.convertSecondsToTicks(1));
                    });
                }
            }
        });

        beforeEventsSimplified.onEntityHurt((args) => {
            const hurtEntity = args.hurtEntity;
            const sourceEntity = args.damageSource.damagingEntity;

            if (hurtEntity.typeId == vanilla.MinecraftEntityTypes.Wither && sourceEntity instanceof mc.Player) {
                const armorInv = sourceEntity.getComponent(mc.EntityComponentTypes.Equippable);

                if (!armorInv) return;

                const mainItem = armorInv.getEquipment(mc.EquipmentSlot.Mainhand);

                if (mainItem && (mainItem.typeId == vanilla.MinecraftItemTypes.Mace || mainItem.typeId.includes('spear'))) {
                    args.cancel = true;

                    worldToolsSimplified.setRun(() => {
                        sourceEntity.sendMessage({ rawtext: [{ translate: 'chat.system.block_items.wither' }] });
                        sourceEntity.playSound('ui.error_item');
                    });
                }
            }
        });
    }

    /**
     * Metodo principal que controla los eventos de entidades que explotan.
     * @author HaJuegos - 25-03-2026
     * @private
     */
    private onExplodesSystem(): void {
        beforeEventsSimplified.onExplosion((args) => {
            const entity = args.source;
            const dime = args.dimension;

            if (entity && entity.typeId == 'ha:soul_fireball') {
                const damageBlocks = args.getImpactedBlocks();
                const blacklistedBlocks = [
                    vanilla.MinecraftBlockTypes.Bedrock,
                    vanilla.MinecraftBlockTypes.Obsidian,
                    vanilla.MinecraftBlockTypes.CryingObsidian,
                    vanilla.MinecraftBlockTypes.EndPortalFrame,
                    vanilla.MinecraftBlockTypes.EndPortal
                ];

                const validCoords: mc.Vector3[] = [];

                for (const block of damageBlocks) {
                    if (block && !block.isValid) {
                        continue;
                    }

                    if (block.isAir || blacklistedBlocks.includes(block.typeId as vanilla.MinecraftBlockTypes)) {
                        continue;
                    }

                    validCoords.push(block.location);
                }

                worldToolsSimplified.setRun(() => {
                    const randomBlocks = [vanilla.MinecraftBlockTypes.SoulSand, vanilla.MinecraftBlockTypes.SoulSoil];
                    const randomSpawns = [
                        vanilla.MinecraftEntityTypes.Skeleton,
                        vanilla.MinecraftEntityTypes.WitherSkeleton,
                        vanilla.MinecraftBlockTypes.SoulFire
                    ];

                    for (const coords of validCoords) {
                        if (Math.random() < 0.60) {
                            const randomI = Math.floor(Math.random() * randomBlocks.length);

                            dime.setBlockType(coords, randomBlocks[randomI]);
                            dime.spawnParticle('ha:soul_fireball_particle', coords);
                            dime.playSound('dig.soul_sand', coords);

                            const aboveCoords = { x: coords.x, y: coords.y + 1, z: coords.z };
                            const blockAbove = dime.getBlock(aboveCoords);

                            if (blockAbove && blockAbove.isAir) {
                                if (Math.random() < 0.05) {
                                    const randomSpawnIndex = Math.floor(Math.random() * randomSpawns.length);
                                    const spawnChoice = randomSpawns[randomSpawnIndex];

                                    if (spawnChoice == vanilla.MinecraftBlockTypes.SoulFire) {
                                        blockAbove.setType(spawnChoice);
                                    } else {
                                        dime.spawnEntity(spawnChoice as vanilla.MinecraftEntityTypes, aboveCoords);
                                    }
                                }
                            }
                        }
                    }
                });
            }

            if (entity && entity.typeId == vanilla.MinecraftEntityTypes.Creeper) {
                const blocks = args.getImpactedBlocks();
                const dime = entity.dimension;
                const coords = entity.location;
                const compVariant = entity.getComponent(mc.EntityComponentTypes.Variant);

                if (compVariant) {
                    switch (compVariant.value) {
                        case 1: {
                            worldToolsSimplified.setRun(() => {
                                dime.spawnEntity('ha:custom_damage_area' as mc.VanillaEntityIdentifier, coords, { spawnEvent: 'ha:spawned_by_radioactive' });
                                dime.spawnParticle('ha:nuclear_mushroom_cloud', coords);

                                for (const blockLoc of blocks) {
                                    if (Math.random() <= 0.70) {
                                        const targetBlock = dime.getBlock(blockLoc);

                                        if (targetBlock) {
                                            targetBlock.setType('ha:toxic_puddle');
                                        }
                                    }
                                }
                            });
                        } break;
                        case 2: {
                            worldToolsSimplified.setRun(() => {
                                const offset = 5;
                                const centerX = Math.floor(coords.x);
                                const centerY = Math.floor(coords.y);
                                const centerZ = Math.floor(coords.z);

                                const unbreakableBlocks = [
                                    'minecraft:bedrock',
                                    'minecraft:barrier',
                                    'minecraft:border_block',
                                    'minecraft:command_block'
                                ];

                                for (let dx = -offset; dx <= offset; dx++) {
                                    for (let dy = -offset; dy <= offset; dy++) {
                                        for (let dz = -offset; dz <= offset; dz++) {
                                            const targetLoc = {
                                                x: centerX + dx,
                                                y: centerY + dy,
                                                z: centerZ + dz
                                            };

                                            if (targetLoc.y < -64 || targetLoc.y > 320) {
                                                continue;
                                            }

                                            try {
                                                const targetBlock = dime.getBlock(targetLoc);

                                                if (targetBlock && !unbreakableBlocks.includes(targetBlock.typeId)) {
                                                    targetBlock.setType(vanilla.MinecraftBlockTypes.Obsidian);
                                                }
                                            } catch (e) {
                                                continue;
                                            }
                                        }
                                    }
                                }
                            });
                        } break;
                        case 3: {
                            worldToolsSimplified.setRun(() => {
                                dime.spawnEntity('ha:custom_damage_area' as mc.VanillaEntityIdentifier, coords, { spawnEvent: 'ha:spawned_by_debuff' });
                            });
                        } break;
                        case 4: {
                            const isBaby = entity.getComponent(mc.EntityComponentTypes.IsBaby);

                            if (isBaby) return;

                            worldToolsSimplified.setRun(() => {
                                for (let i = 0; i < 4; i++) {
                                    dime.spawnEntity('minecraft:creeper', coords, { spawnEvent: 'ha:spawn_mommy_baby' });
                                }
                            });
                        } break;
                    }
                }
            }
        });
    }

    /**
     * Metodo principal que maneja las logicas de cuando una entidad spawnea en el mundo.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private onSpawnEntitysSystem(): void {
        afterEventsSimplified.onEntitySpawns((args) => {
            const entity = args.entity;

            if (!entity.isValid) return;


            switch (entity.typeId) {
                case vanilla.MinecraftEntityTypes.LightningBolt: {
                    const coords = entity.location;
                    const dime = entity.dimension;

                    let block;
                    let blockDown;

                    try {
                        block = dime.getBlock(coords);
                        blockDown = dime.getBlockBelow(coords);
                    } catch (e) {
                        if (e instanceof Error && e.message.includes("outside of the world boundaries")) {
                            return;
                        }

                        throw e;
                    }

                    if ((block && block.typeId.includes('lightning_rod')) || (blockDown && blockDown.typeId.includes('lightning_rod'))) {
                        dime.createExplosion(coords, 3, { allowUnderwater: true, breaksBlocks: true });
                    }
                } break;
                case 'ha:socrates_npc': {
                    entity.nameTag = 'Socrates';
                } break;
                case vanilla.MinecraftEntityTypes.Sheep: {
                    entity.nameTag = `§bPolly§r`;
                } break;
                case vanilla.MinecraftEntityTypes.SulfurCube: {
                    const idLoop = worldToolsSimplified.setLoop(() => {
                        if (entity.isValid) {
                            try {
                                entity.dimension.createExplosion(entity.location, 4, { allowUnderwater: true, source: entity });
                            } catch { }
                        } else {
                            worldToolsSimplified.stopLoop(idLoop);
                        }
                    }, worldToolsSimplified.convertSecondsToTicks(150));
                } break;
                case 'ha:nurse_npc': {
                    entity.nameTag = `Shimmered Nurse`;
                } break;
                case 'ha:crystal_llama_generator': {
                    this.llamaGeneratorCheck(entity);
                } break;
            }
        });

        afterEventsSimplified.onEntityLoadInWorld((args) => {
            const entity = args.entity;

            if (!entity.isValid) return;

            switch (entity.typeId) {
                case vanilla.MinecraftEntityTypes.SulfurCube: {
                    const idLoop = worldToolsSimplified.setLoop(() => {
                        if (entity.isValid) {
                            try {
                                entity.dimension.createExplosion(entity.location, 4, { allowUnderwater: true, source: entity });
                            } catch { }
                        } else {
                            worldToolsSimplified.stopLoop(idLoop);
                        }
                    }, worldToolsSimplified.convertSecondsToTicks(150));
                } break;
                case 'ha:crystal_llama_generator': {
                    this.llamaGeneratorCheck(entity);
                } break;
            }
        });
    };

    /**
     * Metodo auxiliar de la logica de generacion y chekeo de generacion de llamas o mobs en la posicion donde exploto un cristal.
     * @param {mc.Entity} entity Entidad en concreto a considerar que es el generador de mobs. 
     * @returns {void}
     * @author HaJuegos - 14-08-2026
     * @private
     */
    private llamaGeneratorCheck(entity: mc.Entity): void {
        const spawnedCoords = entity.location;
        const spawnedDime = entity.dimension;

        if (!this.llamasGeneratorsCoords.has(entity.id)) {
            this.llamasGeneratorsCoords.set(entity.id, { coords: spawnedCoords, dime: spawnedDime });
        }

        // Tp constante
        const loopTPId = worldToolsSimplified.setLoop(() => {
            if (entity.isValid) {
                const data = this.llamasGeneratorsCoords.get(entity.id);

                if (!data) {
                    worldToolsSimplified.stopLoop(loopTPId);
                    return;
                };

                try {
                    entity.tryTeleport(data.coords, { dimension: data.dime });
                } catch { }
            } else {
                this.llamasGeneratorsCoords.delete(entity.id);
                worldToolsSimplified.stopLoop(loopTPId);
            }
        }, 1);

        // Revisar spawn constante
        const loopCheckSpawn = worldToolsSimplified.setLoop(async () => {
            if (entity.isValid) {
                const worldData = await this.getEntityDataWorld();
                const canSpawnMobs = worldToolsSimplified.getScoreInObj(worldData, 'ha:canMobsSpawnOnCrystal') == 1;
                const mobChanged = worldToolsSimplified.getScoreInObj(worldData, 'ha:changeMobSpawnOnCrystal') == 1;

                if (canSpawnMobs && !mobChanged) {
                    entity.triggerEvent('ha:set_manual_llamas');
                } else {
                    entity.triggerEvent('ha:remove_spawn_llamas');
                }
            } else {
                worldToolsSimplified.stopLoop(loopCheckSpawn);
            }
        }, worldToolsSimplified.convertSecondsToTicks(1));

        // Spawn mob constante
        const mobLoops = (() => {
            if (!entity.isValid) return;

            const maxSeconds = Math.floor(Math.random() * (120 - 90 + 1)) + 90;

            worldToolsSimplified.setDelay(async () => {
                if (!entity.isValid) return;

                try {
                    const worldData = await this.getEntityDataWorld();
                    const canSpawnMobs = worldToolsSimplified.getScoreInObj(worldData, 'ha:canMobsSpawnOnCrystal') == 1;
                    const mobChanged = worldToolsSimplified.getScoreInObj(worldData, 'ha:changeMobSpawnOnCrystal') == 1;

                    if (canSpawnMobs && mobChanged) {
                        let customMobId: string | undefined;
                        const objective = worldToolsSimplified.getOrCreateScoreboardObj('ha:custom_entity_crystal');

                        if (objective) {
                            for (const participant of objective.getParticipants()) {
                                customMobId = participant.displayName;
                                break;
                            }
                        }

                        if (customMobId) {
                            entity.dimension.spawnEntity(customMobId as mc.VanillaEntityIdentifier, entity.location);
                        }
                    }
                } catch { }

                mobLoops();
            }, worldToolsSimplified.convertSecondsToTicks(maxSeconds));
        });

        mobLoops();
    }

    /**
     * Metodo auxiliar que añade los detalles del brute en concreto como su nombre y el totem.
     * @returns {void}
     * @author HaJuegos - 22-07-2026
     * @private
     */
    private bruteDetails(): void {
        afterEventsSimplified.onEntitySpawns((args) => {
            const entity = args.entity;

            if (!entity.isValid) return;

            if (entity.typeId == vanilla.MinecraftEntityTypes.PiglinBrute) {
                this.setCustomRank(entity);
            }
        });

        afterEventsSimplified.onHealthEntityChange((args) => {
            const entity = args.entity;
            const newVal = Math.floor(args.newValue);

            if (!entity.isValid) return;

            if (entity.typeId == vanilla.MinecraftEntityTypes.PiglinBrute) {
                this.setCustomRank(entity, newVal, undefined, true);
            }
        });

        customEventsManager.onEntityUseTotem((entity) => {
            if (entity.isValid && entity.typeId == vanilla.MinecraftEntityTypes.PiglinBrute) {
                const name = entity.typeId.split(':').pop()!.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');

                worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.use_totem', with: { rawtext: [{ text: `${name}` }] } }] });
            }
        });
    }

    /**
     * Metodo principal que controla los eventos estaticos por medio de comandos o scriptevent de las entidades.
     * @author HaJuegos - 30-03-2026
     * @private
     */
    private staticEventsEntity(): void {
        worldToolsSimplified.listenerScriptEvents((args) => {
            const id = args.id;
            const entity = args.sourceEntity as mc.Entity;

            switch (id) {
                case 'ha:give_bad_effects_wither': {
                    const dime = entity.dimension;
                    const coords = entity.location;
                    const nearEntities = dime.getEntities({ location: coords, maxDistance: 30 });
                    const badEffects = [
                        'blindness',
                        'darkness',
                        'fatal_poison',
                        'hunger',
                        'infested',
                        'mining_fatigue',
                        'nausea',
                        'oozing',
                        'poison',
                        'slowness',
                        'weakness',
                        'weaving',
                        'wither'
                    ];

                    for (const target of nearEntities) {
                        if (target.id == entity.id) {
                            continue;
                        }

                        const randomEffectIndex = Math.floor(Math.random() * badEffects.length);
                        const randomEffect = badEffects[randomEffectIndex];
                        const randomSeconds = Math.floor(Math.random() * (300 - 60 + 1)) + 60;
                        const randomLvl = Math.floor(Math.random() * 3);

                        target.addEffect(randomEffect, worldToolsSimplified.convertSecondsToTicks(randomSeconds), { amplifier: randomLvl });

                        if (target instanceof mc.Player) {
                            target.playSound('ui.get_debuff.wither');
                            target.sendMessage({ rawtext: [{ translate: 'chat.system.get_debuff_wither1' }] });
                        }
                    }
                } break;
                case 'ha:randomize_inventory_plys': {
                    const dime = entity.dimension;
                    const coords = entity.location;
                    const nearPlys = dime.getPlayers({ location: coords, maxDistance: 30 });

                    for (const ply of nearPlys) {
                        customEventsManager.randomizeInvPly(ply);
                        ply.playSound('ui.get_debuff.wither');
                        ply.sendMessage({ rawtext: [{ translate: 'chat.system.get_debuff_wither2' }] });
                    }
                } break;
                case 'ha:witch_potion_x': {
                    const typeEffect = entity.getProperty('ha:type_potion') as string;
                    const dimension = entity.dimension;
                    const potionLoc = entity.location;
                    const radius = 5.5;
                    const targets = dimension.getEntities({ location: potionLoc, maxDistance: radius }).filter(e => e.id !== entity.id);

                    for (const target of targets) {
                        const targetLoc = target.location;
                        const distance = Math.sqrt(Math.pow(potionLoc.x - targetLoc.x, 2) + Math.pow(potionLoc.y - targetLoc.y, 2) + Math.pow(potionLoc.z - targetLoc.z, 2));

                        let factor = 1 - (distance / radius);

                        if (factor < 0) factor = 0;

                        let effectCmd = ``;

                        switch (typeEffect) {
                            case 'damage': {
                                const amp = Math.floor(9 * factor);

                                effectCmd = `instant_damage 1 ${amp}`;
                            } break;
                            case 'health': {
                                const amp = Math.floor(9 * factor);

                                effectCmd = `instant_health 1 ${amp}`;
                            } break;
                            case 'regeneration': {
                                const duration = Math.max(1, Math.floor(45 * factor));

                                effectCmd = `regeneration ${duration} 9`;
                            } break;
                            case 'slowness': {
                                const duration = Math.max(1, Math.floor(150 * factor));

                                effectCmd = `slowness ${duration} 9`;
                            } break;
                            case 'poison': {
                                const duration = Math.max(1, Math.floor(45 * factor));

                                effectCmd = `poison ${duration} 9`;
                            } break;
                            case 'weakness': {
                                const duration = Math.max(1, Math.floor(150 * factor));

                                effectCmd = `weakness ${duration} 9`;
                            } break;
                            default: {
                                effectCmd = `freezing 1 0`;
                            } break;
                        }

                        target.runCommand(`effect @s ${effectCmd}`);
                    }

                    entity.remove();
                } break;
                case 'ha:force_lava_knockback': {
                    const coords = entity.location;
                    const dime = entity.dimension;
                    const target = entity.target;

                    dime.playSound('wind_charge.burst', coords);
                    dime.spawnParticle('minecraft:wind_explosion_emitter', coords);

                    let impulseX = 0;
                    let impulseZ = 0;
                    const impulseY = 1;

                    if (target && target.isValid) {
                        const targetCoords = target.location;
                        const dx = targetCoords.x - coords.x;
                        const dz = targetCoords.z - coords.z;
                        const distance = Math.sqrt(dx * dx + dz * dz);

                        if (distance > 0.1) {
                            const horizontalForce = 0.95;

                            impulseX = (dx / distance) * horizontalForce;
                            impulseZ = (dz / distance) * horizontalForce;
                        }
                    }

                    entity.applyImpulse({ x: impulseX, y: impulseY, z: impulseZ });
                } break;
                case 'ha:nurse_effect': {
                    if (entity instanceof mc.Player) {
                        const dime = entity.dimension;
                        const health = entity.getComponent(mc.EntityComponentTypes.Health);

                        if (!health) return;

                        const maxH = health.defaultValue;

                        dime.playSound('mob.nurse_npc.purchased', entity.location);
                        dime.spawnParticle('ha:nurse_effect', { x: entity.location.x, y: entity.location.y + 1, z: entity.location.z });

                        entity.sendMessage({ rawtext: [{ translate: 'dialogue.nurse.regenerated' }] });

                        entity.addEffect('strength', worldToolsSimplified.convertSecondsToTicks(300), { amplifier: 3 });
                        entity.addEffect('resistance', worldToolsSimplified.convertSecondsToTicks(300), { amplifier: 3 });
                        entity.addEffect('regeneration', worldToolsSimplified.convertSecondsToTicks(300), { amplifier: 4 });

                        health.setCurrentValue(maxH / 2);
                    }
                } break;
                case 'ha:nurse_effect_incorrect': {
                    if (entity instanceof mc.Player) {
                        entity.playSound('ui.error_sound');

                        entity.sendMessage({ rawtext: [{ translate: 'dialogue.nurse.error_regenerated' }] });
                    }
                } break;
            }
        });
    }

    /**
     * Metodo auxiliar con la logica de robo de items cuando una entidad golpea a un jugador en concreto.
     * @param {mc.Player} ply Jugador en concreto. 
     * @param {mc.Entity} entitySteal Entidad que va a robar y golpeo.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private stealItemsSystem(ply: mc.Player, entitySteal: mc.Entity): void {
        const dime = entitySteal.dimension;
        const otherEntity = entitySteal.getComponent(mc.EntityComponentTypes.Inventory)?.container as mc.Container;
        const invPly = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container;
        const armorPly = ply.getComponent(mc.EntityComponentTypes.Equippable);

        if (!invPly || !armorPly) return;

        const validSlotsEntity = otherEntity ? otherEntity.emptySlotsCount : 0;

        const validInvSlots: number[] = [];
        for (let i = 0; i < invPly.size; i++) {
            if (invPly.getItem(i)) {
                validInvSlots.push(i);
            };
        }

        const armorSlots = [mc.EquipmentSlot.Head, mc.EquipmentSlot.Chest, mc.EquipmentSlot.Legs, mc.EquipmentSlot.Feet, mc.EquipmentSlot.Offhand];

        const validArmorSlots: mc.EquipmentSlot[] = [];
        for (const slot of armorSlots) {
            if (armorPly.getEquipment(slot)) {
                validArmorSlots.push(slot);
            };
        }

        if (validInvSlots.length == 0 && validArmorSlots.length == 0) {
            return;
        }

        let targetInventory = Math.random() < 0.5;
        if (validInvSlots.length == 0) targetInventory = false;
        if (validArmorSlots.length == 0) targetInventory = true;

        if (targetInventory) {
            if (validInvSlots.length > 0) {
                const randomIndex = Math.floor(Math.random() * validInvSlots.length);
                const slotSelect = validInvSlots[randomIndex];
                const item = invPly.getItem(slotSelect) as mc.ItemStack;

                invPly.setItem(slotSelect, undefined);

                if (otherEntity && validSlotsEntity > 0) {
                    const leftover = otherEntity.addItem(item);

                    if (leftover) {
                        dime.spawnItem(leftover, entitySteal.location);
                    }
                } else {
                    dime.spawnItem(item, entitySteal.location);
                }
            }
        } else {
            if (validArmorSlots.length > 0) {
                const randomIndex = Math.floor(Math.random() * validArmorSlots.length);
                const slotSelect = validArmorSlots[randomIndex];
                const item = armorPly.getEquipment(slotSelect) as mc.ItemStack;

                armorPly.setEquipment(slotSelect, undefined);

                if (otherEntity && validSlotsEntity > 0) {
                    const leftover = otherEntity.addItem(item);

                    if (leftover) {
                        dime.spawnItem(leftover, entitySteal.location);
                    }
                } else {
                    dime.spawnItem(item, entitySteal.location);
                }
            }
        }
    }

    /**
     * Metodo auxiliar encargado de cambiar y romper los bloques cuando un shulker bullet golpea algo.
     * @param {mc.Entity} entity La entidad en cuestion.
     * @returns {void}
     * @author HaJuegos - 11-06-2026
     * @private
     */
    private shulkerBallEvents(entity: mc.Entity): void {
        if (!entity.isValid) return;

        const coords = entity.location;
        const dime = entity.dimension;
        const cx = Math.floor(coords.x);
        const cy = Math.floor(coords.y);
        const cz = Math.floor(coords.z);
        const rad = 3;

        for (let dx = -rad; dx <= rad; dx++) {
            for (let dy = -rad; dy <= rad; dy++) {
                for (let dz = -rad; dz <= rad; dz++) {
                    const bx = cx + dx;
                    const by = cy + dy;
                    const bz = cz + dz;
                    const blockLoc = { x: bx, y: by, z: bz };

                    try {
                        const block = dime.getBlock(blockLoc);

                        if ((block && block.isValid) && !block.isAir) {
                            block.setType(vanilla.MinecraftBlockTypes.Air);
                            dime.spawnParticle('minecraft:knockback_roar_particle', blockLoc);
                            dime.playSound('mob.wither.break_block', blockLoc);
                        }
                    } catch (e) { }
                }
            }
        }

        entity.remove();
    }
}

new EntityEventsManager();