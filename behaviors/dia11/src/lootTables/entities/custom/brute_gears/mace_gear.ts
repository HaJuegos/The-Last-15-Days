import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteMaceGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:mace",
                    weight: 1,
                    functions: [
                        {
                            function: "specific_enchants",
                            enchants: {
                                id: "wind_burst",
                                level: [1, 1]
                            }
                        },
                        {
                            function: "enchant_with_levels",
                            treasure: true,
                            levels: 100
                        }
                    ]
                }
            ]
        }
    ]
});