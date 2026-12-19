import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const ZombieChanges = BPEntityTemplates.ZombieTemplate({
    properties: {
        "ha:special_jockey": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    add: {
        componentsGroups: {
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
        },
        events: {
            "minecraft:entity_spawned": {
                trigger: "ha:become_husk"
            },
            "minecraft:entity_born": {
                trigger: "ha:become_husk"
            },

            "ha:from_cavespider": {
                sequence: [
                    {
                        setProperty: {
                            "ha:special_jockey": true
                        },
                        add: {
                            componentGroups: [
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