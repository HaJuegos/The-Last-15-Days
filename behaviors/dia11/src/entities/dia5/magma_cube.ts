import { BPEntityComponents, BPEntityTemplates, EntityFilters, MoLang } from "simplified-mojang-jsons";

export const MagmaCubeEntity = BPEntityTemplates.MagmaCubeTemplate({
    properties: {
        "ha:has_init_data": {
            type: "bool",
            default: false,
            clientSync: true
        },
    },
    componentsGroups: {
        "minecraft:slime_aggressive": {
            "minecraft:movement.jump": new BPEntityComponents.SetMovementJump({
                jumpDelay: {
                    min: 0.05,
                    max: 0.15
                }
            })
        },
        "minecraft:slime_large": {
            "minecraft:area_attack": new BPEntityComponents.SetAreaAttack({
                cause: "entity_attack",
                damageCooldown: 0.35,
                damagePerTick: 12,
                damageRange: 0.15,
                entityFilter: EntityFilters.anyOf(
                    EntityFilters.isFamily('player', 'other'),
                    EntityFilters.isFamily('irongolem', 'other'),
                )
            }),
            "minecraft:attack": new BPEntityComponents.SetAttack({
                damage: 12
            }),
            "minecraft:health": new BPEntityComponents.SetHealth({
                value: 100,
                max: 100,
            })
        },
        "minecraft:slime_medium": {
            "minecraft:area_attack": new BPEntityComponents.SetAreaAttack({
                cause: "entity_attack",
                damageCooldown: 0.35,
                damagePerTick: 8,
                damageRange: 0.15,
                entityFilter: EntityFilters.anyOf(
                    EntityFilters.isFamily('player', 'other'),
                    EntityFilters.isFamily('irongolem', 'other'),
                )
            }),
            "minecraft:attack": new BPEntityComponents.SetAttack({
                damage: 8
            }),
            "minecraft:health": new BPEntityComponents.SetHealth({
                value: 50,
                max: 50,
            })
        },
        "minecraft:slime_small": {
            "minecraft:area_attack": new BPEntityComponents.SetAreaAttack({
                cause: "entity_attack",
                damageCooldown: 0.35,
                damagePerTick: 6,
                damageRange: 0.15,
                entityFilter: EntityFilters.anyOf(
                    EntityFilters.isFamily('player', 'other'),
                    EntityFilters.isFamily('irongolem', 'other'),
                )
            }),
            "minecraft:attack": new BPEntityComponents.SetAttack({
                damage: 6
            }),
            "minecraft:health": new BPEntityComponents.SetHealth({
                value: 25,
                max: 25
            })
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:slime_medium": [
                "minecraft:loot"
            ]
        },
        components: [
            "minecraft:behavior.nearest_attackable_target",
            "minecraft:type_family",
            "minecraft:on_target_acquired",
            "minecraft:on_target_escape",
            "minecraft:movement.jump",
            "minecraft:navigation.walk",
            "minecraft:burns_in_daylight",
            "minecraft:jump.static",
            "minecraft:experience_reward",
        ]
    },
    add: {
        componentsGroups: {
            "ha:walk_mode": [
                new BPEntityComponents.SetFlyingSpeed({
                    value: 0
                }),
                new BPEntityComponents.SetSkinId({
                    value: 0
                }),
                new BPEntityComponents.SetJumpStatic(),
                new BPEntityComponents.SetMovementJump({
                    jumpDelay: {
                        min: 0.355,
                        max: 0.775
                    }
                }),
                new BPEntityComponents.SetNavigationWalk({
                    avoidWater: true,
                    canPathOverWater: true,
                    canPathOverLava: true,
                    usingDoorAnnotation: true,
                }),
                new BPEntityComponents.SetPhysics(),
                new BPEntityComponents.SetOnTargetAcquired({
                    event: "minecraft:become_aggressive",
                    target: "self"
                }),
                new BPEntityComponents.SetOnTargetEscape({
                    event: "minecraft:become_calm",
                    target: "self"
                })
            ],
            "ha:fly_mode": [
                new BPEntityComponents.SetAmbientSoundInterval({
                    soundEvents: "ambient",
                    minRandomCooldownSound: 0,
                    maxRandomCooldownSound: 0
                }),
                new BPEntityComponents.SetSkinId({
                    value: 1
                }),
                new BPEntityComponents.SetBehaviorFloat({
                    priority: 5
                }),
                new BPEntityComponents.SetCanFly(),
                new BPEntityComponents.SetFlyingSpeed({
                    value: 0.45
                }),
                new BPEntityComponents.SetGameEventMovementTracking({
                    emitFlap: true
                }),
                new BPEntityComponents.SetFollowRange({
                    value: 1024
                }),
                new BPEntityComponents.SetJumpStatic(),
                new BPEntityComponents.SetMovementHover(),
                new BPEntityComponents.SetNavigationHover({
                    avoidDamageBlocks: true,
                    avoidPortals: true,
                    canJump: true,
                    canPathFromAir: true,
                    canPathOverLava: true,
                    canWalk: true,
                    canWalkInLava: true,
                }),
                new BPEntityComponents.SetPhysics({
                    hasCollision: false,
                    hasGravity: false,
                })
            ],
            "ha:aggressive_speed_boost": [
                new BPEntityComponents.SetFlyingSpeed({
                    value: 0.65
                }),
                new BPEntityComponents.SetMovement({
                    value: 1.15
                })
            ],

            "ha:target_sensor": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(true),
                                EntityFilters.targetDistance(3, 'self', '<=')
                            ),
                            event: "ha:become_walk_mode",
                            target: "self"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(true),
                                EntityFilters.targetDistance(5, 'self', '>=')
                            ),
                            event: "ha:become_fly_mode",
                            target: "self"
                        }
                    ]
                })
            ],

            "ha:angry_mode": [
                new BPEntityComponents.SetAngry({
                    broadcastAnger: true,
                    broadcastAngerWhenDying: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    broadcastRange: 100,
                    broadcastTargets: ["magmacube"],
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('magmacube', 'other')
                    ),
                    duration: 40,
                    calmEvent: {
                        event: "",
                        target: "self"
                    }
                }),
            ]
        },
        components: [
            new BPEntityComponents.SetOnTargetAcquired({
                event: "ha:set_angry_mode",
                target: "self"
            }),
            new BPEntityComponents.SetOnTargetEscape({
                event: "ha:remove_angry_mode",
                target: "self"
            }),
            new BPEntityComponents.SetGroupSize({
                radius: 64,
                filters: EntityFilters.isFamily('magmacube', 'other')
            }),
            new BPEntityComponents.SetExperienceReward({
                onDeath: `(${MoLang.variant()} == 4 && ${MoLang.lastHitByPlayer()}) ? 20 : 0 `
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: false,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 40
                    }
                ]
            }),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "magma_copter",
                    "magmacube",
                    "monster",
                    "mob"
                ]
            }),
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.boolProperty('ha:has_init_data', false),
                            EntityFilters.randomChance(10),
                        ),
                        event: "ha:set_initial_data",
                        target: "self"
                    }
                ]
            })
        ],
        events: {
            "ha:set_angry_mode": {
                add: {
                    componentGroups: [
                        "ha:angry_mode"
                    ]
                }
            },
            "ha:remove_angry_mode": {
                sequence: [
                    {
                        remove: {
                            componentGroups: [
                                "ha:angry_mode"
                            ]
                        }
                    },
                    {
                        trigger: "ha:become_walk_mode"
                    }
                ]
            },
            "ha:set_initial_data": {
                setProperty: {
                    "ha:set_initial_data": true
                },
                add: {
                    componentGroups: [
                        "ha:walk_mode",
                        "ha:target_sensor"
                    ]
                }
            },
            "ha:become_walk_mode": {
                remove: {
                    componentGroups: [
                        "ha:fly_mode"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:walk_mode"
                    ]
                }
            },
            "ha:become_fly_mode": {
                remove: {
                    componentGroups: [
                        "ha:walk_mode",
                        "minecraft:slime_aggressive",
                        "minecraft:slime_calm",
                        "ha:aggressive_speed_boost"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:fly_mode"
                    ]
                }
            },
            "minecraft:become_aggressive": {
                sequence: [
                    {
                        remove: {
                            componentGroups: [
                                "minecraft:slime_calm"
                            ]
                        },
                    },
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isVariant(2),
                            EntityFilters.isVariant(4),
                        ),
                        add: {
                            componentGroups: [
                                "ha:aggressive_speed_boost"
                            ]
                        }
                    }
                ]
            },
            "minecraft:become_calm": {
                sequence: [
                    {
                        remove: {
                            componentGroups: [
                                "minecraft:slime_aggressive",
                                "ha:aggressive_speed_boost"
                            ]
                        },
                    },
                    {
                        trigger: "ha:become_walk_mode"
                    }
                ]
            }
        }
    }
});