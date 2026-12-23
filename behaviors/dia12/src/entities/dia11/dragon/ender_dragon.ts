import { MinecraftBlockTypes, MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const RoyerBotDragonEntity = BPEntityTemplates.EnderDragonTemplate({
    clearAllData: true,
    properties: {
        "ha:fase_dragon": {
            clientSync: true,
            type: "enum",
            default: "normal",
            values: [
                "normal",
                "enraged"
            ]
        },
        "ha:autosummon_balls": {
            clientSync: true,
            type: "bool",
            default: false
        },
        "ha:in_center": {
            clientSync: true,
            type: "bool",
            default: false
        },
        "ha:is_target_flying": {
            clientSync: true,
            type: "bool",
            default: true
        }
    },
    add: {
        componentsGroups: {
            "ha:autosummon_ball_normal": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 7,
                            maxWaitTime: 7,
                            numToSpawn: 1,
                            shouldLeash: false,
                            singleUse: false,
                            spawnEntity: MinecraftEntityTypes.DragonFireball,
                            spawnEvent: "ha:normal_balls",
                        }
                    ]
                })
            ],
            "ha:autosummon_ball_enraged": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 7,
                            maxWaitTime: 7,
                            numToSpawn: 1,
                            shouldLeash: false,
                            singleUse: false,
                            spawnEntity: MinecraftEntityTypes.DragonFireball,
                            spawnEvent: "ha:enraged_balls",
                        }
                    ]
                })
            ],

            "ha:normal_balls": [
                new BPEntityComponents.SetBoss({
                    name: "§g§lRoyerBot§r",
                    hudRange: 500,
                    shouldDarkenSky: true,
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            def: `${MinecraftEntityTypes.DragonFireball}<ha:normal_balls>`
                        }
                    ]
                })
            ],
            "ha:enraged_balls": [
                new BPEntityComponents.SetBoss({
                    name: "§p§lTHE ROYER BOT§r",
                    hudRange: 500,
                    shouldDarkenSky: true,
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            def: `${MinecraftEntityTypes.DragonFireball}<ha:enraged_balls>`
                        }
                    ]
                })
            ],

            "ha:landing_mode": [
                new BPEntityComponents.SetSkinId({
                    value: 1
                }),
                new BPEntityComponents.SetReflectProjectiles({
                    reflectedProjectiles: [
                        "xp_bottle",
                        "thrown_trident",
                        "shulker_bullet",
                        "dragon_fireball",
                        "arrow",
                        "snowball",
                        "egg",
                        "fireball",
                        "splash_potion",
                        "ender_pearl",
                        "wither_skull",
                        "wither_skull_dangerous",
                        "small_fireball",
                        "lingering_potion",
                        "llama_spit",
                        "fireworks_rocket",
                        "fishing_hook",
                        "wind_charge_projectile",
                        "breeze_wind_charge_projectile",

                        "ha:dynamite",
                        "ha:slime_pearl",
                        "ha:soul_fireball"
                    ],
                    azimuthAngle: "180.0 + Math.random(-20.0, 20.0)",
                    reflectionScale: "0.5"
                }),
                new BPEntityComponents.SetFloatsInLiquid(),

                new BPEntityComponents.SetBehaviorDragonLanding({
                    priority: 0
                }),
                new BPEntityComponents.SetBehaviorDragonFlaming({
                    priority: 1,
                    cooldownTime: 5,
                    flameTime: 1,
                    groundFlameCount: 6,
                    roarTime: 1,
                }),
                new BPEntityComponents.SetBehaviorDragonScanning({
                    priority: 2
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 30,
                        max: 30,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_flying",
                        target: "self"
                    }
                })
            ],
            "ha:flying_mode": [
                new BPEntityComponents.SetSkinId({
                    value: 0
                }),
                new BPEntityComponents.SetBehaviorDragonTakeOff({
                    priority: 0
                }),
                new BPEntityComponents.SetBehaviorDragonHoldingPattern({
                    priority: 3
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 35,
                        max: 35,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_landing",
                        target: "self"
                    }
                })
            ],
            "ha:death_mode": [
                new BPEntityComponents.SetBehaviorDragonDeath({
                    priority: 0
                })
            ],

            "ha:ranged_mode_normal": [
                new BPEntityComponents.SetBehaviorDragonStrafePlayer({
                    priority: 2,
                    activeSpeed: 0.9,
                    fireballRange: 9999,
                    flightSpeed: 0.9,
                    switchDirectionProbability: 1,
                    targetInRangeAndInViewTime: 6,
                    targetZone: {
                        min: 0,
                        max: 110,
                    },
                    turnSpeed: 0.7,
                    viewAngle: 360
                }),
                new BPEntityComponents.SetBehaviorDragonChargePlayer({
                    priority: 1,
                    activeSpeed: 1.3,
                    continueChargeThresholdTime: 5,
                    flightSpeed: 1.1,
                    targetZone: {
                        min: 3,
                        max: 250,
                    },
                    turnSpeed: 0.7
                })
            ],
            "ha:ranged_mode_levitation": [
                new BPEntityComponents.SetBehaviorDragonStrafePlayer({
                    priority: 2,
                    activeSpeed: 0.9,
                    fireballRange: 9999,
                    flightSpeed: 0.9,
                    switchDirectionProbability: 1,
                    targetInRangeAndInViewTime: 4,
                    targetZone: {
                        min: 0,
                        max: 1,
                    },
                    turnSpeed: 0.7,
                    viewAngle: 360
                })
            ],
        },
        components: [
            new BPEntityComponents.SetFollowRange({
                value: 100,
                max: 150,
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 5,
                hurtOwner: true
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 4,
                mustSee: false,
                reselectTargets: false,
                entityTypes: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('nurse', 'other', 'not'),
                        ),
                        maxDist: 100
                    }
                ]
            }),
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.hasTarget(),
                            EntityFilters.hasMobEffect('levitation', 'target'),
                            EntityFilters.boolProperty('ha:is_target_flying', false),
                            EntityFilters.boolProperty('ha:in_center', false),
                            EntityFilters.actorHealth(1, 'self', '>='),
                        ),
                        target: "self",
                        event: "ha:set_levitation_ranged"
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.anyOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.hasTarget(false),
                            ),
                            EntityFilters.hasMobEffect('levitation', 'target', 'not'),
                            EntityFilters.boolProperty('ha:is_target_flying', true),
                            EntityFilters.boolProperty('ha:in_center', false),
                            EntityFilters.actorHealth(1, 'self', '>='),
                        ),
                        target: "self",
                        event: "ha:set_normal_ranged"
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.hasTarget(),
                            EntityFilters.isUnderground(true, 'target'),
                            EntityFilters.boolProperty('ha:autosummon_balls', false),
                            EntityFilters.boolProperty('ha:in_center', false),
                            EntityFilters.actorHealth(1, 'self', '>='),
                        ),
                        target: "self",
                        event: "ha:start_timer_summon_autoballs"
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.anyOf(
                                EntityFilters.hasTarget(false),
                                EntityFilters.isUnderground(false, 'target'),
                            ),
                            EntityFilters.boolProperty('ha:autosummon_balls', true),
                            EntityFilters.boolProperty('ha:in_center', false),
                            EntityFilters.actorHealth(1, 'self', '>='),
                        ),
                        target: "self",
                        event: "ha:remove_timer_summon_autoballs"
                    }
                ]
            }),
            new BPEntityComponents.SetPhysics({
                hasCollision: false,
                hasGravity: false,
            }),
            new BPEntityComponents.SetTickWorld({
                radius: 4,
                neverDespawn: true
            }),
            new BPEntityComponents.SetBreakBlocks({
                breakableBlocks: [
                    MinecraftBlockTypes.Lava,
                    MinecraftBlockTypes.FlowingLava,
                    MinecraftBlockTypes.Water,
                    MinecraftBlockTypes.FlowingWater,
                ]
            }),
            new BPEntityComponents.SetOnDeath({
                target: "self",
                event: "ha:start_death_mode"
            }),
            new BPEntityComponents.SetAttack({
                damage: 1
            }),
            new BPEntityComponents.SetCollisionBox({
                height: 4,
                width: 13,
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "block_explosion",
                        dealsDamage: "no"
                    },
                    {
                        cause: "entity_explosion",
                        dealsDamage: "no"
                    },
                    {
                        onDamage: {
                            filters: EntityFilters.noneOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('player', 'damager'),
                            )
                        },
                        cause: "all",
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetDimensionBound(),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetFlyingSpeed({
                value: 0.6
            }),
            new BPEntityComponents.SetGameEventMovementTracking({
                emitFlap: true
            }),
            new BPEntityComponents.SetHealth({
                value: 3500,
                max: 3500
            }),
            new BPEntityComponents.SetIsHiddenWhenInvisible(),
            new BPEntityComponents.SetKnockbackResistance({
                value: 100
            }),
            new BPEntityComponents.SetMovement({
                value: 0.3
            }),
            new BPEntityComponents.SetPersistent(),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "dragon",
                    "arthropod",
                    "mob",
                ]
            }),
        ],
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        setProperty: {
                            "ha:fase_dragon": "normal"
                        }
                    },
                    {
                        randomize: [
                            {
                                weight: 10000,
                                add: {
                                    componentGroups: [
                                        "ha:flying_mode",
                                        "ha:normal_balls"
                                    ]
                                }
                            },
                            {
                                weight: 1,
                                add: {
                                    componentGroups: [
                                        "ha:flying_mode",
                                        "ha:normal_balls"
                                    ]
                                },
                                queueCommand: {
                                    command: [
                                        "summon ender_dragon ~ ~ ~ 0 0 ha:lucky_one"
                                    ]
                                }
                            }
                        ]
                    }
                ]
            },
            "ha:lucky_one": {
                setProperty: {
                    "ha:fase_dragon": "normal"
                },
                add: {
                    componentGroups: [
                        "ha:flying_mode",
                        "ha:normal_balls"
                    ]
                }
            },

            "ha:start_normal_mode": {
                setProperty: {
                    "ha:fase_dragon": "normal"
                },
                remove: {
                    componentGroups: [
                        "ha:enraged_balls"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_balls"
                    ]
                }
            },
            "ha:start_enraged_mode": {
                setProperty: {
                    "ha:fase_dragon": "enraged",
                    "ha:autosummon_balls": false
                },
                remove: {
                    componentGroups: ["ha:normal_balls", "ha:autosummon_ball_normal"]
                },
                add: {
                    componentGroups: ["ha:enraged_balls"]
                }
            },

            "ha:start_timer_summon_autoballs": {
                sequence: [
                    {
                        setProperty: {
                            "ha:autosummon_balls": true
                        }
                    },
                    {
                        filters: EntityFilters.enumProperty('ha:fase_dragon', 'normal'),
                        add: {
                            componentGroups: [
                                "ha:autosummon_ball_normal"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.enumProperty('ha:fase_dragon', 'enraged'),
                        add: {
                            componentGroups: [
                                "ha:autosummon_ball_enraged"
                            ]
                        }
                    }
                ]
            },
            "ha:remove_timer_summon_autoballs": {
                setProperty: {
                    "ha:autosummon_balls": false
                },
                remove: {
                    componentGroups: [
                        "ha:autosummon_ball_normal",
                        "ha:autosummon_ball_enraged"
                    ]
                }
            },

            "ha:start_flying": {
                sequence: [
                    {
                        trigger: "ha:set_normal_ranged"
                    },
                    {
                        setProperty: {
                            "ha:in_center": false
                        },
                        remove: {
                            componentGroups: [
                                "ha:landing_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:flying_mode"
                            ]
                        }
                    }
                ]
            },
            "ha:start_landing": {
                sequence: [
                    {
                        trigger: "ha:remove_timer_summon_autoballs"
                    },
                    {
                        resetTarget: {},
                        setProperty: {
                            "ha:in_center": true
                        },
                        remove: {
                            componentGroups: [
                                "ha:flying_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:landing_mode"
                            ]
                        }
                    }
                ]
            },
            "ha:start_death_mode": {
                sequence: [
                    {
                        trigger: "ha:remove_timer_summon_autoballs"
                    },
                    {
                        resetTarget: {},
                        setProperty: {
                            "ha:in_center": true,
                            "ha:is_target_flying": false
                        },
                        remove: {
                            componentGroups: [
                                "ha:landing_mode",
                                "ha:flying_mode",

                                "ha:ranged_mode_normal",
                                "ha:ranged_mode_levitation"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:death_mode"
                            ]
                        }
                    }
                ]
            },

            "ha:set_normal_ranged": {
                setProperty: {
                    "ha:is_target_flying": false
                },
                remove: {
                    componentGroups: [
                        "ha:ranged_mode_levitation"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:ranged_mode_normal"
                    ]
                }
            },
            "ha:set_levitation_ranged": {
                setProperty: {
                    "ha:is_target_flying": true
                },
                remove: {
                    componentGroups: [
                        "ha:ranged_mode_normal"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:ranged_mode_levitation"
                    ]
                }
            }
        }
    }
});