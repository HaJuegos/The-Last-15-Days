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
        },
        events: {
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