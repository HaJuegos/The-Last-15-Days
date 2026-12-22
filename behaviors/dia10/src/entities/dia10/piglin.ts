import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const PiglinEntity = BPEntityTemplates.PiglinTemplate({
    componentsGroups: {
        ranged_unit: {
            "minecraft:shooter": new BPEntityComponents.SetShooter({
                projectiles: [
                    {
                        def: "minecraft:arrow<ha:piglin_arrow>"
                    }
                ]
            }),
        }
    },
    remove: {
        componentsGroups: {
            "alert_for_attack_targets": [
                "minecraft:behavior.nearest_attackable_target"
            ],
            "take_target_as_response_to_block_break": [
                "minecraft:behavior.nearest_attackable_target"
            ],
            piglin_baby: [
                "minecraft:behavior.panic"
            ]
        }
    },
    add: {
        componentsGroups: {
            "ha:random_equipments": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/random_equipments.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: 0
                        },
                        {
                            slot: "slot.armor.head",
                            dropChance: 0
                        },
                        {
                            slot: "slot.armor.chest",
                            dropChance: 0
                        },
                        {
                            slot: "slot.armor.legs",
                            dropChance: 0
                        },
                        {
                            slot: "slot.armor.feet",
                            dropChance: 0
                        }
                    ]
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 0.1,
                        max: 0.1,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:update_attack_mode",
                        target: "self"
                    }
                })
            ],
            "ha:melee_mode": [
                new BPEntityComponents.SetBehaviorUseKineticWeapon({
                    priority: 8,
                    trackTarget: true,
                    approachDistance: 10.0,
                    repositionDistance: {
                        min: 6.0,
                        max: 7.0
                    },
                    cooldownDistance: {
                        min: 9.0,
                        max: 11.0
                    },
                    weaponReachMultiplier: 0.5,
                    weaponMinSpeedMultiplier: 0.2,
                    hijackMountNavigation: true
                }),
                new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                    priority: 9,
                    speedMultiplier: 1.0,
                    trackTarget: true
                }),
                new BPEntityComponents.SetAttack({
                    damage: 12
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                })
            ],
            "ha:ranged_mode": [
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 8,
                    attackInterval: {
                        min: 1,
                        max: 1
                    },
                    attackRange: {
                        min: 4,
                        max: 8
                    },
                    speedMultiplier: 1,
                    targetInSightTime: 0.1
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            def: "minecraft:arrow<ha:piglin_arrow>"
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorChargeHeldItem({
                    priority: 3,
                    items: ["minecraft:arrow"]
                }),
                new BPEntityComponents.SetVariant({
                    value: 0
                })
            ],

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
        components: [
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 7,
                mustSee: true,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.isFamily('wither', 'other'),
                        maxDist: 16
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('piglin_hunter', "self"),
                            EntityFilters.isFamily('hoglin_huntable', 'other'),
                            EntityFilters.hasComponent('minecraft:is_baby', "other", 'not'),
                            EntityFilters.hasComponent('minecraft:attack_cooldown', 'self', 'not')
                        ),
                        maxDist: 16
                    },
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 16
                    }
                ]
            })
        ],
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
            },

            "ha:set_random_equipment": {
                add: {
                    componentGroups: [
                        "ha:random_equipments"
                    ]
                }
            },
            "ha:update_attack_mode": {
                sequence: [
                    {
                        remove: {
                            componentGroups: [
                                "ranged_unit",
                                "melee_unit"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.hasRangedWeapon(),
                        add: {
                            componentGroups: [
                                "ha:ranged_mode"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.hasRangedWeapon(false),
                        add: {
                            componentGroups: [
                                "ha:melee_mode"
                            ]
                        }
                    },
                    {
                        queueCommand: {
                            command: [
                                "playsound mob.piglin.get_armor @a ~~~",
                                "particle ha:get_armor_particle ~~1.5~"
                            ]
                        }
                    }
                ]
            },
        }
    }
});