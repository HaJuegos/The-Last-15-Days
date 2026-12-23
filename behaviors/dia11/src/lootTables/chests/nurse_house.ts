import { createBPLootTable } from "simplified-mojang-jsons";

export const NurseHouseLoot = createBPLootTable({
    pools: [
        {
            rolls: {
                min: 3,
                max: 6
            },
            entries: [
                {
                    type: "item",
                    name: "minecraft:enchanted_golden_apple",
                    weight: 3,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 20
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:golden_apple",
                    weight: 15,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 30,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:slime_pearl",
                    weight: 18,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:splash_potion",
                    weight: 12,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 4
                            }
                        },
                        {
                            function: "set_data",
                            data: {
                                min: 22,
                                max: 23
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:potion",
                    weight: 12,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 3
                            }
                        },
                        {
                            function: "set_data",
                            data: {
                                min: 28,
                                max: 29
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:totem_of_undying",
                    weight: 2,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 2
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:cooked_beef",
                    weight: 22,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 8,
                                max: 32
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:arrow",
                    weight: 20,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 16,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:bow",
                    weight: 8,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 130
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:hoglin_fang",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 500
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:obsidian",
                    weight: 18,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 30,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:end_crystal",
                    weight: 4,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:wind_charge",
                    weight: 14,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:diamond",
                    weight: 7,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 64
                            }
                        }
                    ]
                },
                {
                    type: "empty",
                    weight: 25
                }
            ]
        }
    ]
});