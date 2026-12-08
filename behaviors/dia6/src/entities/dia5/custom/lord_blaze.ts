import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, createBPEntity, EntityFilters, MoLang, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const LordBlazeEntity = createBPEntity({
    id: "ha:lord_blaze",
    description: {
        runtimeIdentifier: MinecraftEntityTypes.Blaze,
        spawnCategory: SpawnCategoryEntities.Monster,
        isExperimental: false,
        isSpawneable: true,
        isSummonable: true
    },
    componentsGroups: {
        "ha:melee_mode": [
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                horizontalReach: 2.5,
                cooldownTime: 1,
                meleeFov: 360,
                requireCompletePath: true,
                trackTarget: true,
                speedMultiplier: 1.1
            }),
            new BPEntityComponents.SetAttack({
                damage: 12
            })
        ],
        "ha:ranged_mode": [
            new BPEntityComponents.SetBehaviorRangedAttack({
                priority: 0,
                attackRange: {
                    min: 0,
                    max: 64,
                },
                attackInterval: {
                    min: 1,
                    max: 3
                },
                chargeChargedTrigger: 0.1,
                chargeShootTrigger: 3,
                burstInterval: 0.45,
                burstShots: 5,
            }),
            new BPEntityComponents.SetShooter({
                projectiles: [
                    {
                        def: "minecraft:small_fireball<ha:from_lord_blaze>"
                    }
                ]
            })
        ],

        "ha:angry_mode": [
            new BPEntityComponents.SetAngry({
                broadcastAnger: true,
                broadcastAngerOnAttack: true,
                broadcastAngerOnBeingAttacked: true,
                broadcastAngerWhenDying: true,
                broadcastRange: 64,
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('blaze', 'other')
                ),
                broadcastTargets: ["blaze"],
                duration: 40,
                calmEvent: {
                    event: "ha:chill_mode",
                    target: "self"
                }
            })
        ],
        "ha:main_sensors": [
            new BPEntityComponents.SetTargetNearbySensor({
                insideRange: 2,
                outsideRange: 3,
                mustSee: false,
                onInsideRange: {
                    event: "ha:change_melee",
                    target: "self"
                },
                onOutsideRange: {
                    event: "ha:change_ranged",
                    target: "self"
                }
            })
        ],
    },
    components: [
        new BPEntityComponents.SetGroupSize({
            radius: 40,
            filters: EntityFilters.isFamily('blaze', 'other')
        }),
        new BPEntityComponents.SetOnTargetAcquired({
            event: "ha:angry_mode",
            target: "self"
        }),
        new BPEntityComponents.SetOnTargetEscape({
            event: "ha:chill_mode",
            target: "self"
        }),
        new BPEntityComponents.SetBehaviorSummonEntity({
            priority: 1,
            summonChoices: [
                {
                    weight: 1,
                    minActivationRange: 0,
                    maxActivationRange: 35,
                    doCasting: false,
                    castDuration: 1,
                    cooldownTime: 10,
                    sequence: [
                        {
                            summonEvent: "ha:spawned_minion_lord",
                            entityType: "minecraft:blaze",
                            entityLifespan: 300,
                            summonCap: 15,
                            summonCapRadius: 100,
                            baseDelay: 0.1,
                            delayPerSummon: 0.1,
                            numEntitiesSpawned: 4,
                            shape: "circle",
                            size: 1.15,
                            target: "self"
                        }
                    ]
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorFloat({
            priority: 4
        }),
        new BPEntityComponents.SetBehaviorHurtByTarget({
            priority: 2,
            entityTypes: {
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('blaze', 'other')
                )
            }
        }),
        new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 3,
            mustSee: true,
            reselectTargets: true,
            entityTypes: [
                {
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily('player', 'other'),
                        EntityFilters.isFamily('irongolem', 'other'),
                        EntityFilters.isFamily('snowgolem', 'other'),
                    ),
                    maxDist: 48
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorRandomLookAround({
            priority: 5
        }),
        new BPEntityComponents.SetBehaviorRandomStroll({
            priority: 6,
            speedMultiplier: 1
        }),
        new BPEntityComponents.SetCanClimb(),
        new BPEntityComponents.SetCollisionBox({
            height: 1.8,
            width: 0.5
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    onDamage: {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('blaze', 'other'),
                            EntityFilters.isFamily('blaze', 'damager'),
                        )
                    },
                    cause: "all",
                    dealsDamage: "no"
                },
                {
                    cause: "fall",
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetDespawn({
            despawnFromDistance: {}
        }),
        new BPEntityComponents.SetExperienceReward({
            onDeath: `${MoLang.lastHitByPlayer()} ? 30 : 0`
        }),
        new BPEntityComponents.SetFireImmune(),
        new BPEntityComponents.SetFreezingVulnerable(),
        new BPEntityComponents.SetFollowRange({
            value: 48
        }),
        new BPEntityComponents.SetHealth({
            value: 100,
            max: 100,
        }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "drowning",
                    damagePerTick: 1,
                    filters: EntityFilters.inContactWithWater()
                }
            ]
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetLoot({
            table: "loot_tables/entities/custom/lord_blaze.json"
        }),
        new BPEntityComponents.SetMovement({
            value: 0.23
        }),
        new BPEntityComponents.SetMovementBasic(),
        new BPEntityComponents.SetNameable(),
        new BPEntityComponents.SetNavigationWalk({
            avoidDamageBlocks: true,
            avoidWater: true,
            canPathOverWater: true,
            usingDoorAnnotation: true
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "lord_blaze",
                "blaze",
                "monster",
                "mob",
            ]
        }),
    ],
    events: {
        "minecraft:entity_spawned": {
            add: {
                componentGroups: [
                    "ha:main_sensors",
                    "ha:ranged_mode"
                ]
            }
        },

        "ha:angry_mode": {
            add: {
                componentGroups: [
                    "ha:angry_mode"
                ]
            }
        },
        "ha:chill_mode": {
            remove: {
                componentGroups: [
                    "ha:angry_mode"
                ]
            }
        },

        "ha:change_melee": {
            remove: {
                componentGroups: [
                    "ha:ranged_mode"
                ]
            },
            add: {
                componentGroups: [
                    "ha:melee_mode"
                ]
            }
        },
        "ha:change_ranged": {
            remove: {
                componentGroups: [
                    "ha:melee_mode"
                ]
            },
            add: {
                componentGroups: [
                    "ha:ranged_mode"
                ]
            }
        }
    }
});