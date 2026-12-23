import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const LlamaEntity = BPEntityTemplates.LlamaTemplate({
    remove: {
        componentsGroups: {
            "minecraft:llama_angry": {},
            "minecraft:llama_angry_wolf": {},
        },
        components: [
            "minecraft:behavior.panic",
            "minecraft:behavior.nearest_attackable_target",
            "minecraft:on_target_escape",
            "minecraft:on_target_acquired",
            "minecraft:follow_range",
            "minecraft:behavior.hurt_by_target",
        ]
    },
    componentsGroups: {
        "minecraft:llama_adult": {
            "minecraft:loot": new BPEntityComponents.SetLoot({
                table: "loot_tables/entities/custom/cautious_drops/llama.json"
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:from_end": [
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    hurtOwner: true,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('llama', 'other'),
                            EntityFilters.isFamily('dragon', 'other'),
                        )
                    }
                }),
                new BPEntityComponents.SetPersistent(),
                new BPEntityComponents.SetLeashable({
                    canBeCut: false,
                    canBeStolen: false,
                    presets: [
                        {
                            hardDistance: 10,
                            softDistance: 5,
                            maxDistance: 20
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    mustSee: false,
                    reselectTargets: true,
                    attackOwner: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('wolf', 'other'),
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 90
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 0,
                    attackInterval: {
                        min: 4,
                        max: 4,
                    },
                    attackRange: {
                        min: 0,
                        max: 90,
                    },
                    speedMultiplier: 1.35,
                    rangedFov: 360
                }),
                new BPEntityComponents.SetFollowRange({
                    value: 9999
                })
            ],

            "ha:angry_llama": [
                new BPEntityComponents.SetAngry({
                    broadcastRange: 40,
                    broadcastTargets: ["llama"],
                    broadcastAngerWhenDying: true,
                    broadcastAnger: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    duration: 20,
                    calmEvent: {
                        event: "ha:calm_llama",
                        target: "self"
                    }
                })
            ]
        },
        components: [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 3,
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetOnTargetAcquired({
                event: "ha:angry_llama_start",
                target: "self"
            }),
            new BPEntityComponents.SetOnTargetEscape({
                event: "ha:calm_llama",
                target: "self"
            }),
            new BPEntityComponents.SetGroupSize({
                radius: 40,
                filters: EntityFilters.isFamily('llama', 'other')
            }),
            new BPEntityComponents.SetBehaviorRangedAttack({
                priority: 0,
                attackInterval: {
                    min: 1,
                    max: 2
                },
                attackRange: {
                    min: 0,
                    max: 100
                },
                inRangeMovementMode: "hold_position",
                rangedFov: 360,
                speedMultiplier: 1.01,
                targetInSightTime: 0.1
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true,
                entityTypes: {
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('llama', 'other')
                    )
                }
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: false,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('wolf', 'other'),
                        ),
                        maxDist: 50
                    }
                ]
            }),
            new BPEntityComponents.SetFollowRange({
                value: 100
            }),
            new BPEntityComponents.SetReflectProjectiles({
                reflectedProjectiles: [
                    MinecraftEntityTypes.LlamaSpit
                ],
                azimuthAngle: "180.0 + Math.random(-20.0, 20.0)",
                reflectionScale: "0.5"
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('llama', 'other'),
                                EntityFilters.isFamily('llama', 'damager'),
                            )
                        },
                        cause: "all",
                        dealsDamage: "no"
                    }
                ]
            })
        ],
        events: {
            "ha:spawned_from_end": {
                sequence: [
                    {
                        trigger: "minecraft:entity_spawned"
                    },
                    {
                        add: {
                            componentGroups: [
                                "ha:from_end"
                            ]
                        }
                    }
                ]
            },

            "ha:angry_llama_start": {
                add: {
                    componentGroups: [
                        "ha:angry_llama"
                    ]
                }
            },
            "ha:calm_llama": {
                remove: {
                    componentGroups: [
                        "ha:angry_llama"
                    ]
                }
            },
        }
    }
});

export const LlamaTraderEntity = BPEntityTemplates.TraderLlamaTemplate({
    remove: {
        componentsGroups: {
            "minecraft:llama_angry": {},
            "minecraft:llama_angry_wolf": {},
        },
        components: [
            "minecraft:behavior.panic",
            "minecraft:behavior.nearest_attackable_target",
            "minecraft:on_target_escape",
            "minecraft:on_target_acquired",
            "minecraft:follow_range",
            "minecraft:behavior.hurt_by_target",
        ]
    },
    componentsGroups: {
        "minecraft:llama_adult": {
            "minecraft:loot": new BPEntityComponents.SetLoot({
                table: "loot_tables/entities/custom/cautious_drops/llama.json"
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:from_end": [
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    hurtOwner: true,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('llama', 'other'),
                            EntityFilters.isFamily('dragon', 'other'),
                        )
                    }
                }),
                new BPEntityComponents.SetPersistent(),
                new BPEntityComponents.SetLeashable({
                    canBeCut: false,
                    canBeStolen: false,
                    presets: [
                        {
                            hardDistance: 10,
                            softDistance: 5,
                            maxDistance: 20
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    mustSee: false,
                    reselectTargets: true,
                    attackOwner: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('wolf', 'other'),
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 90
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 0,
                    attackInterval: {
                        min: 4,
                        max: 4,
                    },
                    attackRange: {
                        min: 0,
                        max: 90,
                    },
                    speedMultiplier: 1.35,
                    rangedFov: 360
                }),
                new BPEntityComponents.SetFollowRange({
                    value: 9999
                })
            ],

            "ha:angry_llama": [
                new BPEntityComponents.SetAngry({
                    broadcastRange: 40,
                    broadcastTargets: ["llama"],
                    broadcastAngerWhenDying: true,
                    broadcastAnger: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    duration: 20,
                    calmEvent: {
                        event: "ha:calm_llama",
                        target: "self"
                    }
                })
            ]
        },
        components: [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 3,
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetOnTargetAcquired({
                event: "ha:angry_llama_start",
                target: "self"
            }),
            new BPEntityComponents.SetOnTargetEscape({
                event: "ha:calm_llama",
                target: "self"
            }),
            new BPEntityComponents.SetGroupSize({
                radius: 40,
                filters: EntityFilters.isFamily('llama', 'other')
            }),
            new BPEntityComponents.SetBehaviorRangedAttack({
                priority: 0,
                attackInterval: {
                    min: 1,
                    max: 2
                },
                attackRange: {
                    min: 0,
                    max: 100
                },
                inRangeMovementMode: "hold_position",
                rangedFov: 360,
                speedMultiplier: 1.01,
                targetInSightTime: 0.1
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true,
                entityTypes: {
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('llama', 'other')
                    )
                }
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: false,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('wolf', 'other'),
                        ),
                        maxDist: 50
                    }
                ]
            }),
            new BPEntityComponents.SetFollowRange({
                value: 100
            }),
            new BPEntityComponents.SetReflectProjectiles({
                reflectedProjectiles: [
                    MinecraftEntityTypes.LlamaSpit
                ],
                azimuthAngle: "180.0 + Math.random(-20.0, 20.0)",
                reflectionScale: "0.5"
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('llama', 'other'),
                                EntityFilters.isFamily('llama', 'damager'),
                            )
                        },
                        cause: "all",
                        dealsDamage: "no"
                    }
                ]
            })
        ],
        events: {
            "ha:spawned_from_end": {
                sequence: [
                    {
                        trigger: "minecraft:entity_spawned"
                    },
                    {
                        add: {
                            componentGroups: [
                                "ha:from_end"
                            ]
                        }
                    }
                ]
            },

            "ha:angry_llama_start": {
                add: {
                    componentGroups: [
                        "ha:angry_llama"
                    ]
                }
            },
            "ha:calm_llama": {
                remove: {
                    componentGroups: [
                        "ha:angry_llama"
                    ]
                }
            },
        }
    }
});