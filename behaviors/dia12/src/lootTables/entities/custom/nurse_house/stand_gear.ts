import { createBPLootTable } from "simplified-mojang-jsons";

export const StandGearNurse = createBPLootTable({
    pools: [
        {
            rolls: {
                min: 2,
                max: 4
            },
            entries: [
                {
                    type: "item",
                    name: "minecraft:diamond_helmet",
                    weight: 10,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:diamond_chestplate",
                    weight: 10,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:diamond_leggings",
                    weight: 10,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:diamond_boots",
                    weight: 10,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:iron_helmet",
                    weight: 15,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:iron_chestplate",
                    weight: 15,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:iron_leggings",
                    weight: 15,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "minecraft:iron_boots",
                    weight: 15,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:cautious_helmet",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:cautious_chestplate",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:cautious_leggings",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                },
                {
                    type: "item",
                    name: "ha:cautious_boots",
                    weight: 5,
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                }
            ]
        }
    ]
});