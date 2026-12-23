import { createBPLootTable } from "simplified-mojang-jsons";

export const NurseGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:cautious_helmet",
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                }
            ]
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:cautious_chestplate",
                    functions: [
                        {
                            function: "enchant_with_levels",
                            levels: 350,
                            treasure: true
                        }
                    ]
                }
            ]
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:potion",
                    functions: [
                        {
                            function: "set_potion",
                            id: "strong_healing"
                        }
                    ]
                }
            ]
        }
    ]
});