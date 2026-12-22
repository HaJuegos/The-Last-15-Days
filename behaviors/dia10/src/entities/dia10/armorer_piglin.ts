import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, createBPEntity, EntityFilters, MoLang, SpawnCategoryEntities } from "simplified-mojang-jsons";

const BaseArmorerPiglinEntity = createBPEntity({
    id: "ha:armorer_piglin",
    description: {
        runtimeIdentifier: MinecraftEntityTypes.PiglinBrute,
        spawnCategory: SpawnCategoryEntities.Monster,
        isExperimental: false,
        isSpawneable: true,
        isSummonable: true,
    },
    componentsGroups: {
        "ha:cooldown_gem": [
            new BPEntityComponents.SetTimer({
                time: {
                    min: 20,
                    max: 20,
                },
                looping: true,
                timeDownEvent: {
                    event: "ha:start_gem_event",
                    target: "self"
                }
            })
        ],

        "ha:go_back_home": [
            new BPEntityComponents.SetBehaviorGoHome({
                priority: 6,
                goalRadius: 4,
                interval: 200,
                speedMultiplier: 0.6,
                onFailed: [
                    {
                        event: "ha:fail_go_home",
                        target: "self"
                    }
                ]
            })
        ],

        "ha:sensor_to_zombie": [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        event: "ha:start_zombification_event",
                        filters: EntityFilters.inNether(false)
                    }
                ]
            })
        ],
        "ha:start_to_zombie": [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        event: "ha:reset_zombification_event",
                        filters: EntityFilters.inNether()
                    }
                ]
            }),
            new BPEntityComponents.SetIsShaking(),
            new BPEntityComponents.SetTimer({
                time: {
                    min: 15,
                    max: 15,
                },
                looping: false,
                timeDownEvent: {
                    event: "ha:convert_to_zombie",
                    target: "self"
                }
            })
        ],
        "ha:convert_to_zombie": [
            new BPEntityComponents.SetTransformation({
                into: MinecraftEntityTypes.ZombiePigman,
                keepLevel: true,
                preserveEquipment: true,
                transformationSound: ["converted_to_zombified"]
            })
        ],

        "ha:angry_mode": [
            new BPEntityComponents.SetAngry({
                broadcastAnger: true,
                broadcastAngerOnAttack: true,
                broadcastAngerOnBeingAttacked: true,
                broadcastAngerWhenDying: true,
                broadcastRange: 20,
                duration: 20,
                broadcastTargets: ["piglin"],
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('piglin', 'other')
                ),
                angrySoundId: "angry",
                soundInterval: {
                    rangeMin: 2,
                    rangeMax: 5
                },
                calmEvent: {
                    event: "ha:chill_event",
                    target: "self"
                }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetHealth({
            value: 100,
            max: 100
        }),
        new BPEntityComponents.SetAttack({
            damage: 14
        }),
        new BPEntityComponents.SetOnTargetAcquired({
            event: "ha:angry_event",
            target: "self"
        }),
        new BPEntityComponents.SetVariant({
            value: 1
        }),
        new BPEntityComponents.SetLoot({
            table: "loot_tables/entities/custom/armorer_piglin.json"
        }),
        new BPEntityComponents.SetEquipment({
            table: "loot_tables/entities/custom/armorer_piglin_gear.json",
            slotDropChance: [
                {
                    slot: "slot.weapon.mainhand",
                    dropChance: -1
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorMeleeBoxAttack({
            priority: 0,
            canSpreadOnFire: true,
            cooldownTime: 1,
            horizontalReach: 1.5,
            meleeFov: 360,
            requireCompletePath: true,
            trackTarget: true
        }),
        new BPEntityComponents.SetBehaviorHurtByTarget({
            priority: 1,
            entityTypes: {
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('piglin', 'other')
                )
            }
        }),
        new BPEntityComponents.SetBehaviorNearestPrioritizedAttackableTarget({
            priority: 2,
            mustSee: true,
            reselectTargets: true,
            entityTypes: [
                {
                    priority: 0,
                    filters: EntityFilters.isFamily('player', 'other'),
                    maxDist: 50
                },
                {
                    priority: 1,
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily('wither', 'other'),
                        EntityFilters.isFamily('irongolem', 'other'),
                        EntityFilters.isFamily('snowgolem', 'other'),
                    ),
                    maxDist: 50
                }
            ]
        }),
        new BPEntityComponents.SetAnnotationOpenDoor(),
        new BPEntityComponents.SetBehaviorLookAtPlayer({
            priority: 3,
            lookTime: {
                min: 1,
                max: 2,
            }
        }),
        new BPEntityComponents.SetBehaviorRandomLookAround({
            priority: 4
        }),
        new BPEntityComponents.SetBehaviorRandomStroll({
            priority: 5
        }),
        new BPEntityComponents.SetBreathable({
            suffocateTime: 0,
            totalSupply: 15,
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDespawn({
            despawnFromDistance: {}
        }),
        new BPEntityComponents.SetExperienceReward({
            onDeath: `${MoLang.lastHitByPlayer()} ? 30 : 0`
        }),
        new BPEntityComponents.SetFollowRange({
            value: 50
        }),
        new BPEntityComponents.SetHome(),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava()
                }
            ]
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetMovement({
            value: 0.3
        }),
        new BPEntityComponents.SetMovementBasic(),
        new BPEntityComponents.SetNameable(),
        new BPEntityComponents.SetNavigationWalk({
            canOpenDoors: true,
            usingDoorAnnotation: true,
            canPathOverWater: true
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "armorer_piglin",
                "adult_piglin",
                "piglin",
                "monster"
            ]
        }),
    ],
    events: {
        "minecraft:entity_spawned": {
            add: {
                componentGroups: [
                    "ha:sensor_to_zombie",
                    "ha:go_back_home",
                    "ha:cooldown_gem",
                ]
            }
        },

        "ha:start_gem_event": {
            queueCommand: {
                command: [
                    "function mobs/armorer_events"
                ]
            }
        },

        "ha:angry_event": {
            add: {
                componentGroups: [
                    "ha:angry_mode"
                ]
            }
        },
        "ha:chill_event": {
            remove: {
                componentGroups: [
                    "ha:angry_mode"
                ]
            }
        },

        "ha:fail_go_home": {
            remove: {
                componentGroups: [
                    "ha:go_back_home"
                ]
            }
        },

        "ha:start_zombification_event": {
            remove: {
                componentGroups: [
                    "ha:sensor_to_zombie"
                ]
            },
            add: {
                componentGroups: [
                    "ha:start_to_zombie"
                ]
            }
        },
        "ha:reset_zombification_event": {
            remove: {
                componentGroups: [
                    "ha:start_to_zombie"
                ]
            },
            add: {
                componentGroups: [
                    "ha:sensor_to_zombie"
                ]
            }
        },
        "ha:convert_to_zombie": {
            remove: {
                componentGroups: [
                    "ha:start_to_zombie"
                ]
            },
            add: {
                componentGroups: [
                    "ha:convert_to_zombie"
                ]
            },
        }
    }
});

export const ArmorerPiglinEntity = BaseArmorerPiglinEntity({
    add: {
        componentsGroups: {
            "ha:convert_to_brute": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: "minecraft:piglin_brute<minecraft:entity_spawned>",
                    delay: {
                        value: 3
                    },
                    transformationSound: ["converted_to_zombified"]
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {
                randomize: [
                    {
                        weight: 10,
                        add: {
                            componentGroups: [
                                "ha:convert_to_brute"
                            ]
                        }
                    },
                    {
                        weight: 85
                    }
                ]
            },
            "minecraft:entity_born": {
                randomize: [
                    {
                        weight: 10,
                        add: {
                            componentGroups: [
                                "ha:convert_to_brute"
                            ]
                        }
                    },
                    {
                        weight: 85
                    }
                ]
            }
        }
    }
});