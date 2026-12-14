import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const WolfEntity = BPEntityTemplates.WolfTemplate({
    properties: {
        "ha:is_night_time": {
            clientSync: true,
            type: "bool",
            default: false
        },
        "ha:mode_initialized": {
            clientSync: false,
            type: "bool",
            default: false
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:wolf_baby": [
                "minecraft:behavior.panic"
            ],
            "minecraft:wolf_wild": [
                "minecraft:behavior.nearest_attackable_target"
            ],
            "minecraft:wolf_tame": [
                "minecraft:behavior.owner_hurt_by_target",
                "minecraft:behavior.owner_hurt_target",
                "minecraft:behavior.nearest_attackable_target"
            ]
        },
        components: [
            "minecraft:behavior.panic",
            "minecraft:behavior.hurt_by_target",
            "minecraft:behavior.leap_at_target",
            "minecraft:behavior.melee_box_attack",
        ]
    },
    add: {
        componentsGroups: {
            "ha:normal_mode": [
                new BPEntityComponents.SetSpellEffects({
                    removeEffects: [
                        "strength",
                        "speed"
                    ]
                }),
                new BPEntityComponents.SetBehaviorLeapAtTarget({
                    priority: 0
                }),
                new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                    priority: 1
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 2
                }),
            ],
            "ha:tamed_mode": [
                new BPEntityComponents.SetBehaviorOwnerHurtByTarget({
                    priority: 1,
                }),
                new BPEntityComponents.SetBehaviorOwnerHurtTarget({
                    priority: 2
                })
            ],
            "ha:night_mode": [
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "strength",
                            amplifier: 4,
                            duration: "infinite",
                            visible: true,
                            ambient: false
                        },
                        {
                            effect: "speed",
                            amplifier: 2,
                            duration: "infinite",
                            visible: true,
                            ambient: false
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorLeapAtTarget({
                    priority: 0
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 2,
                    hurtOwner: true
                }),
                new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                    priority: 1,
                    canSpreadOnFire: true,
                    horizontalReach: 1.15,
                    meleeFov: 360,
                    trackTarget: true
                }),
            ],

            "ha:normal_wild_targets": [
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 4,
                    mustSee: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('skeleton', 'other'),
                                EntityFilters.isFamily('sheep', 'other'),
                                EntityFilters.isFamily('rabbit', 'other'),
                                EntityFilters.isFamily('fox', 'other'),
                            ),
                            maxDist: 16
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.inWater(true, 'other', '!='),
                                EntityFilters.isFamily('baby_turtle', 'other')
                            ),
                            maxDist: 16
                        }
                    ]
                })
            ],
            "ha:normal_tamed_targets": [
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 5,
                    mustSee: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.isFamily('skeleton', 'other'),
                            maxDist: 16
                        }
                    ]
                })
            ],
            "ha:night_wild_targets": [
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    reselectTargets: true,
                    mustSee: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 40
                        },
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('skeleton', 'other'),
                                EntityFilters.isFamily('sheep', 'other'),
                                EntityFilters.isFamily('rabbit', 'other'),
                                EntityFilters.isFamily('fox', 'other'),
                            ),
                            maxDist: 16
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.inWater(true, 'other', '!='),
                                EntityFilters.isFamily('baby_turtle', 'other')
                            ),
                            maxDist: 16
                        }
                    ]
                })
            ],
            "ha:night_tamed_targets": [
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    reselectTargets: true,
                    mustSee: true,
                    attackOwner: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 40
                        },
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('skeleton', 'other'),
                                EntityFilters.isFamily('sheep', 'other'),
                                EntityFilters.isFamily('rabbit', 'other'),
                                EntityFilters.isFamily('fox', 'other'),
                            ),
                            maxDist: 16
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.inWater(true, 'other', '!='),
                                EntityFilters.isFamily('baby_turtle', 'other')
                            ),
                            maxDist: 16
                        }
                    ]
                })
            ],
        },
        components: [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isDaytime(false),
                            EntityFilters.boolProperty('ha:is_night_time', false),
                        ),
                        event: "ha:become_night_mode",
                        target: "self"
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isDaytime(),
                            EntityFilters.boolProperty('ha:is_night_time', true),
                        ),
                        event: "ha:become_normal_mode",
                        target: "self"
                    },
                    {
                        filters: EntityFilters.boolProperty('ha:mode_initialized', false),
                        event: "ha:init_mode",
                        target: "self"
                    },
                ]
            })
        ],
        events: {
            "minecraft:on_tame": {
                sequence: [
                    {
                        filters: EntityFilters.boolProperty('ha:is_night_time', false),
                        trigger: "ha:become_normal_mode"
                    },
                    {
                        filters: EntityFilters.boolProperty('ha:is_night_time', true),
                        trigger: "ha:become_night_mode"
                    }
                ]
            },
            "ha:become_normal_mode": {
                sequence: [
                    {
                        resetTarget: {},
                        stopMovement: {},
                        setProperty: {
                            "ha:is_night_time": false
                        },
                        remove: {
                            componentGroups: [
                                "ha:night_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:normal_mode"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.isTamed(),
                        remove: {
                            componentGroups: [
                                "ha:normal_wild_targets",
                                "ha:night_wild_targets",
                                "ha:night_tamed_targets"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:tamed_mode",

                                "ha:normal_tamed_targets"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.isTamed(false),
                        remove: {
                            componentGroups: [
                                "ha:tamed_mode",

                                "ha:normal_tamed_targets",
                                "ha:night_wild_targets",
                                "ha:night_tamed_targets"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:normal_wild_targets"
                            ]
                        }
                    }
                ]
            },
            "ha:become_night_mode": {
                sequence: [
                    {
                        resetTarget: {},
                        stopMovement: {},
                        setProperty: {
                            "ha:is_night_time": true
                        },
                        queueCommand: {
                            command: [
                                "playsound mob.betray_tamed.start @a ~~~"
                            ]
                        },
                        remove: {
                            componentGroups: [
                                "ha:normal_mode",
                                "ha:tamed_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:night_mode"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.isTamed(),
                        remove: {
                            componentGroups: [
                                "ha:normal_wild_targets",
                                "ha:night_wild_targets",
                                "ha:normal_tamed_targets"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:night_tamed_targets"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.isTamed(false),
                        remove: {
                            componentGroups: [
                                "ha:normal_tamed_targets",
                                "ha:night_tamed_targets",
                                "ha:normal_wild_targets"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:night_wild_targets"
                            ]
                        }
                    }
                ]
            },
            "ha:init_mode": {
                sequence: [
                    {
                        setProperty: {
                            "ha:mode_initialized": true
                        }
                    },
                    {
                        filters: EntityFilters.isDaytime(),
                        trigger: "ha:become_normal_mode"
                    },
                    {
                        filters: EntityFilters.isDaytime(false),
                        trigger: "ha:become_night_mode"
                    }
                ]
            },
        }
    }
});