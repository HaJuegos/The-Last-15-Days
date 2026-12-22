import { createBPLootTable } from "simplified-mojang-jsons";

export const BrutePickxeGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:netherite_pickaxe",
                    weight: 1,
                    functions: [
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