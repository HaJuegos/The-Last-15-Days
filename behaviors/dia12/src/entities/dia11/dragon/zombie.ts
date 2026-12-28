import { MinecraftEntityTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const ZombieChanges = BPEntityTemplates.ZombieTemplate({
    properties: {
        "ha:special_jockey": {
            type: "bool",
            clientSync: true,
            default: false
        },
        "ha:has_axe": {
            default: false,
            type: "bool",
            clientSync: true
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:can_have_equipment": [
                "minecraft:equipment"
            ],
            "minecraft:zombie_rider": [
                "minecraft:equipment"
            ]
        }
    },
    components: {
        "minecraft:behavior.melee_box_attack": new BPEntityComponents.SetBehaviorMeleeBoxAttack({
            priority: 0,
            canSpreadOnFire: true,
            cooldownTime: 2,
            meleeFov: 360,
            trackTarget: true
        })
    },
    add: {
        componentsGroups: {
            "ha:no_damage_fall": [
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.hasDamage('fall'),
                                target: "self",
                                event: "ha:remove_inmune_fall"
                            },
                            cause: "all",
                            dealsDamage: "no"
                        }
                    ]
                })
            ],
            "ha:jockey_zombie_end": [
                new BPEntityComponents.SetPersistent(),
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/special_jockey_gear.json"
                }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 4,
                    canSpreadOnFire: true,
                    cooldownTime: 3,
                    reachMultiplier: 2,
                    meleeFov: 360,
                    minPathTime: 0.1,
                    maxPathTime: 1,
                    requireCompletePath: true,
                    trackTarget: true
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('breeze', 'other'),
                            EntityFilters.isFamily('dragon', 'other'),
                        )
                    }
                })
            ],

            "ha:from_cave_spider": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/special_jockey_gear.json"
                })
            ],

            "ha:become_to_husk": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Husk}<minecraft:entity_spawned>`,
                    delay: {
                        value: 10
                    },
                    transformationSound: ["convert_to_drowned"],
                    dropEquipment: false,
                    dropInventory: false,
                    preserveEquipment: true
                })
            ],
            "ha:become_to_frostbite": [
                new BPEntityComponents.SetIsShaking(),
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Frostbite}<minecraft:entity_spawned>`,
                    delay: {
                        value: 10
                    },
                    transformationSound: ["convert_to_drowned"],
                    dropEquipment: false,
                    dropInventory: false,
                    preserveEquipment: true
                })
            ],

            "ha:zombie_sieger_leader": [
                new BPEntityComponents.SetHealth({
                    value: 40,
                    max: 40,
                }),
                new BPEntityComponents.SetBehaviorSummonEntity({
                    priority: 2,
                    summonChoices: [
                        {
                            minActivationRange: 0,
                            maxActivationRange: 30,
                            doCasting: false,
                            castDuration: 0.1,
                            cooldownTime: 20,
                            weight: 1,
                            sequence: [
                                {
                                    delayPerSummon: 0,
                                    entityType: "minecraft:zombie<ha:spawn_sieger_patrol>",
                                    numEntitiesSpawned: 20,
                                    shape: "circle",
                                    size: 1,
                                    summonCap: 20,
                                    summonCapRadius: 200,
                                    target: "self"
                                }
                            ]
                        }
                    ]
                })
            ],
            "ha:zombie_sieger": [
                new BPEntityComponents.SetBehaviorMoveToVillage({
                    priority: 4,
                    goalRadius: 2,
                    speedMultiplier: 1.15
                }),
                new BPEntityComponents.SetDweller({
                    canFindPoi: false,
                    canMigrate: true,
                    dwellingType: "village",
                    dwellerRole: "hostile",
                    updateIntervalBase: 60,
                    updateIntervalVariant: 40,
                    firstFoundingReward: 0
                })
            ],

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
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:axe_zombie",
                                "ha:axe_damage_attack"
                            ]
                        }
                    },
                    {
                        trigger: "ha:become_husk"
                    }
                ]
            },
            "minecraft:entity_born": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:axe_zombie",
                                "ha:axe_damage_attack"
                            ]
                        }
                    },
                    {
                        trigger: "ha:become_husk"
                    }
                ]
            },
            "ha:jockey_cave_spider_end": {
                add: {
                    componentGroups: [
                        "ha:no_damage_fall",
                        "ha:jockey_zombie_end",
                        "minecraft:zombie_default",
                        "minecraft:zombie_baby",
                        "minecraft:not_on_zombie_horse"
                    ]
                }
            },

            "ha:remove_inmune_fall": {
                remove: {
                    componentGroups: [
                        "ha:no_damage_fall"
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
            },

            "ha:from_cavespider": {
                sequence: [
                    {
                        setProperty: {
                            "ha:special_jockey": true
                        },
                        add: {
                            componentGroups: [
                                "ha:axe_zombie",
                                "ha:axe_damage_attack",

                                "ha:from_cave_spider"
                            ]
                        }
                    },
                    {
                        trigger: "minecraft:as_baby"
                    }
                ]
            },

            "ha:become_husk": {
                randomize: [
                    {
                        weight: 85
                    },
                    {
                        weight: 15,
                        randomize: [
                            {
                                weight: 1,
                                add: {
                                    componentGroups: [
                                        "ha:become_to_husk"
                                    ]
                                }
                            },
                            {
                                weight: 1,
                                add: {
                                    componentGroups: [
                                        "ha:become_to_frostbite"
                                    ]
                                }
                            }
                        ]
                    }
                ]
            },

            "ha:spawn_sieger_leader": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:zombie_sieger_leader",
                                "ha:zombie_sieger"
                            ]
                        }
                    },
                    {
                        trigger: "minecraft:entity_spawned"
                    }
                ]
            },
            "ha:spawn_sieger_patrol": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:zombie_sieger"
                            ]
                        }
                    },
                    {
                        trigger: "minecraft:entity_spawned"
                    }
                ]
            },
        }
    }
});