import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const SkeletonChanges = BPEntityTemplates.SkeletonTemplate({
    properties: {
        "ha:is_rider": {
            clientSync: true,
            default: false,
            type: "bool"
        },
    },
    remove: {
        componentsGroups: {
            "minecraft:melee_attack": {},
            "minecraft:ranged_attack": {},
            "minecraft:ranged_attack_hard": {}
        },
        components: [
            "minecraft:behavior.ranged_attack",
            "minecraft:shooter",
            "minecraft:behavior.nearest_attackable_target"
        ]
    },
    add: {
        componentsGroups: {
            "ha:become_stray": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Stray}<minecraft:entity_spawned>`,
                    delay: {
                        value: 10
                    },
                    transformationSound: ["convert_to_drowned"],
                    dropEquipment: false,
                    dropInventory: false,
                    preserveEquipment: true
                })
            ],
            "ha:become_bogged": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Bogged}<minecraft:entity_spawned>`,
                    delay: {
                        value: 10
                    },
                    transformationSound: ["convert_to_drowned"],
                    dropEquipment: false,
                    dropInventory: false,
                    preserveEquipment: true
                })
            ],
            "ha:become_parched": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Parched}<minecraft:entity_spawned>`,
                    delay: {
                        value: 10
                    },
                    transformationSound: ["convert_to_drowned"],
                    dropEquipment: false,
                    dropInventory: false,
                    preserveEquipment: true
                })
            ],

            "ha:has_skeleton_rider": [
                new BPEntityComponents.SetBehaviorFindMount({
                    priority: 3,
                    maxFailedAttempts: 100,
                    startDelay: 1,
                    withinRadius: 100,
                    avoidWater: false,
                    mountDistance: 2
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    entityTypes: [
                        {
                            filters: EntityFilters.noneOf(
                                EntityFilters.isFamily('skeleton', 'other'),
                                EntityFilters.isFamily('bee', 'other'),
                            )
                        }
                    ]
                }),
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.isRiding(false),
                                EntityFilters.isPersistent(),
                            ),
                            target: "self",
                            event: "ha:remove_persist"
                        }
                    ]
                })
            ],
            "ha:can_despawn": [
                new BPEntityComponents.SetDespawn({
                    despawnFromDistance: {}
                })
            ],
            "ha:set_persist": [
                new BPEntityComponents.SetPersistent()
            ]
        },
        components: [
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "entity_explosion",
                        dealsDamage: "no"
                    },
                    {
                        cause: "block_explosion",
                        dealsDamage: "no"
                    },
                    {
                        cause: "all",
                        onDamage: {
                            filters: EntityFilters.isFamily('skeleton', 'other')
                        },
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                reselectTargets: true,
                mustSee: true,
                entityTypes: [
                    {
                        filters: EntityFilters.isFamily('player', 'other'),
                        maxDist: 40
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('piglin', 'other'),
                            EntityFilters.isDifficulty('peaceful', 'self', '!='),
                        ),
                        maxDist: 40
                    },
                    {
                        filters: EntityFilters.isFamily('irongolem', 'other'),
                        maxDist: 40
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('baby_turtle', 'other'),
                            EntityFilters.inWater(true, 'other', '!='),
                        ),
                        maxDist: 40
                    }
                ]
            }),
            new BPEntityComponents.SetFollowRange({
                value: 50
            }),
            new BPEntityComponents.SetShooter({
                def: `${MinecraftEntityTypes.Fireball}<ha:from_skeleton>`
            }),
            new BPEntityComponents.SetBehaviorRangedAttack({
                priority: 0,
                speedMultiplier: 1.25,
                attackInterval: {
                    min: 1.05,
                    max: 1.65,
                },
                attackRange: {
                    min: 0,
                    max: 40,
                },
                rangedFov: 360,
                swing: true,
                targetInSightTime: 0.1
            }),
            new BPEntityComponents.SetOnDeath({
                event: "ha:random_drop_bow",
                target: "self"
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                trigger: "ha:random_transform"
            },

            "ha:random_transform": {
                randomize: [
                    {
                        weight: 85
                    },
                    {
                        weight: 15,
                        add: {
                            componentGroups: [
                                "ha:become_stray"
                            ]
                        }
                    },
                    {
                        weight: 15,
                        add: {
                            componentGroups: [
                                "ha:become_bogged"
                            ]
                        }
                    },
                    {
                        weight: 15,
                        add: {
                            componentGroups: [
                                "ha:become_parched"
                            ]
                        }
                    }
                ]
            },

            "ha:spawned_from_bee": {
                sequence: [
                    {
                        setProperty: {
                            "ha:is_rider": true
                        },
                        add: {
                            componentGroups: [
                                "ha:has_skeleton_rider",
                                "ha:set_persist"
                            ]
                        }
                    },
                    {
                        trigger: "minecraft:entity_spawned"
                    }
                ]
            },
            "ha:remove_persist": {
                remove: {
                    componentGroups: [
                        "ha:set_persist"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:can_despawn"
                    ]
                }
            },

            "ha:random_drop_bow": {
                randomize: [
                    {
                        weight: 90
                    },
                    {
                        weight: 10,
                        queueCommand: {
                            command: [
                                "structure load ha:super_bow ~~1~"
                            ]
                        }
                    }
                ]
            }
        }
    }
});