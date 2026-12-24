import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

/**
 * Lista de bloques ignorados por el espiritu azul en el wither.
 * @type {Set<MinecraftBlockTypes>}
 */
const excludeBlocks: Set<MinecraftBlockTypes> = new Set([
    MinecraftBlockTypes.Bedrock,
    MinecraftBlockTypes.CommandBlock,
    MinecraftBlockTypes.ChainCommandBlock,
    MinecraftBlockTypes.RepeatingCommandBlock,
    MinecraftBlockTypes.Barrier,
    MinecraftBlockTypes.Air
]);

export const WitherBossEntity = BPEntityTemplates.WitherTemplate({
    components: {
        "minecraft:boss": new BPEntityComponents.SetBoss({
            hudRange: 55,
            shouldDarkenSky: true,
            name: "§p§lKing Wither§r"
        }),
        "minecraft:experience_reward": new BPEntityComponents.SetExperienceReward({
            onDeath: "500"
        }),
        "minecraft:health": new BPEntityComponents.SetHealth({
            value: 850,
            max: 850,
        })
    },
    add: {
        componentsGroups: {
            "ha:remove_clown": [
                new BPEntityComponents.SetSkinId({
                    value: 0
                })
            ],
            "ha:cooldown_fist_spawn": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.actorHealth(500, 'self', '>='),
                            ),
                            target: "self",
                            event: "ha:start_cooldown_spirits"
                        }
                    ]
                })
            ],
            "ha:cooldown_time": [
                new BPEntityComponents.SetSpellEffects({
                    removeEffects: [
                        "instant_damage"
                    ]
                }),
                new BPEntityComponents.SetVariant({
                    value: 0
                }),
                new BPEntityComponents.SetTimer({
                    randomTimeChoices: [
                        {
                            weight: 1,
                            value: 15
                        },
                        {
                            weight: 1,
                            value: 20
                        }
                    ],
                    looping: false,
                    timeDownEvent: {
                        event: "ha:select_random_spirit",
                        target: "self"
                    }
                })
            ],

            "ha:red_spirit_stuff": [
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "instant_damage",
                            duration: 1,
                            ambient: false,
                            amplifier: 1,
                            visible: false
                        }
                    ]
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 5,
                        max: 5,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_cooldown",
                        target: "self"
                    }
                })
            ],
            "ha:orange_spirit_stuff": [
                new BPEntityComponents.SetVariant({
                    value: 3
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 9,
                        max: 9,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_cooldown",
                        target: "self"
                    }
                })
            ],
            "ha:yellow_spirit_stuff": [
                new BPEntityComponents.SetVariant({
                    value: 4
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 9,
                        max: 9,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_cooldown",
                        target: "self"
                    }
                })
            ],
            "ha:blue_spirit_stuff": [
                new BPEntityComponents.SetVariant({
                    value: 2
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 9,
                        max: 15,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_cooldown",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetBreakBlocks({
                    breakableBlocks: Object.values(MinecraftBlockTypes).filter((b) => {
                        return !excludeBlocks.has(b);
                    })
                })
            ],
        },
        components: [
            new BPEntityComponents.SetSkinId({
                value: 1
            }),
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.hasTag('noSpirits', 'self', '!='),
                            EntityFilters.actorHealth(150, 'self', '>='),
                        ),
                        target: "self",
                        event: "ha:remove_spirits"
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:cooldown_fist_spawn"
                    ]
                }
            },
            "ha:start_cooldown_spirits": {
                remove: {
                    componentGroups: [
                        "ha:cooldown_fist_spawn"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:cooldown_time"
                    ]
                }
            },
            "ha:select_random_spirit": {
                sequence: [
                    {
                        queueCommand: {
                            command: [
                                "playsound mob.king_wither.start_spirit @a ~~~"
                            ]
                        },
                        remove: {
                            componentGroups: [
                                "ha:cooldown_time"
                            ]
                        }
                    },
                    {
                        randomize: [
                            {
                                weight: 1,
                                queueCommand: {
                                    command: [
                                        "particle ha:spirit_red_attack ~~1~",
                                        "effect @s instant_damage 10 0 true"
                                    ]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:red_spirit_stuff"
                                    ]
                                }
                            },
                            {
                                weight: 1,
                                queueCommand: {
                                    command: [
                                        "particle ha:spirit_blue_attack ~~1~"
                                    ]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:blue_spirit_stuff"
                                    ]
                                }
                            },
                            {
                                weight: 1,
                                queueCommand: {
                                    command: [
                                        "particle ha:spirit_yellow_attack ~~1~",
                                        "scriptevent ha:give_bad_effects_wither"
                                    ]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:yellow_spirit_stuff"
                                    ]
                                }
                            },
                            {
                                weight: 1,
                                queueCommand: {
                                    command: [
                                        "particle ha:spirit_orange_attack ~~1~",
                                        "scriptevent ha:randomize_inventory_plys"
                                    ]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:orange_spirit_stuff"
                                    ]
                                }
                            }
                        ]
                    }
                ]
            },
            "ha:start_cooldown": {
                remove: {
                    componentGroups: [
                        "ha:red_spirit_stuff",
                        "ha:yellow_spirit_stuff",
                        "ha:blue_spirit_stuff",
                        "ha:orange_spirit_stuff"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:cooldown_time"
                    ]
                }
            },
            "ha:remove_spirits": {
                queueCommand: {
                    command: [
                        "tag @s add noSpirits"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:cooldown_fist_spawn",
                        "ha:cooldown_time",
                        "ha:red_spirit_stuff",
                        "ha:blue_spirit_stuff",
                        "ha:yellow_spirit_stuff",
                        "ha:orange_spirit_stuff"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:remove_clown"
                    ]
                }
            }
        }
    }
});