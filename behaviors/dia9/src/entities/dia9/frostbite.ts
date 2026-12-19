import { MinecraftBlockTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const FrostbiteEntity = BPEntityTemplates.FrostbiteTemplate({
    properties: {
        "ha:has_axe": {
            default: false,
            type: "bool",
            clientSync: true
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:ranged_equipment": [
                "minecraft:equipment"
            ]
        }
    },
    componentsGroups: {
        "minecraft:melee_mode": {
            "minecraft:behavior.melee_box_attack": new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                cooldownTime: 2,
                meleeFov: 360,
                trackTarget: true
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:normal_damage_attack": [
                new BPEntityComponents.SetAttack({
                    damage: 3
                })
            ],
            "ha:axe_damage_attack": [
                new BPEntityComponents.SetAttack({
                    damage: 24
                })
            ],

            "ha:axe_zombie": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/zombie_equipment.json"
                }),
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasEquipment(MinecraftItemTypes.DiamondAxe, 'hand'),
                                EntityFilters.boolProperty('ha:has_axe', false),
                            ),
                            event: "ha:set_damage_axe",
                            target: "self"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasEquipment(MinecraftItemTypes.DiamondAxe, 'hand', 'self', '!='),
                                EntityFilters.boolProperty('ha:has_axe', true),
                            ),
                            event: "ha:remove_damage_axe",
                            target: "self"
                        }
                    ]
                })
            ],
        },
        components: [
            new BPEntityComponents.SetTrail({
                blockType: MinecraftBlockTypes.SnowLayer,
                placementFilter: EntityFilters.noneOf(
                    EntityFilters.isTemperatureType("warm"),
                    EntityFilters.isTemperatureType("ocean"),
                )
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:axe_zombie",
                        "ha:axe_damage_attack"
                    ]
                }
            },
            "minecraft:entity_born": {
                add: {
                    componentGroups: [
                        "ha:axe_zombie",
                        "ha:axe_damage_attack"
                    ]
                }
            },

            "ha:set_damage_axe": {
                setProperty: {
                    "ha:has_axe": true
                },
                remove: {
                    componentGroups: [
                        "ha:normal_damage_attack"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:axe_damage_attack"
                    ]
                }
            },
            "ha:remove_damage_axe": {
                setProperty: {
                    "ha:has_axe": false
                },
                remove: {
                    componentGroups: [
                        "ha:axe_damage_attack"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_damage_attack"
                    ]
                }
            }
        }
    }
});