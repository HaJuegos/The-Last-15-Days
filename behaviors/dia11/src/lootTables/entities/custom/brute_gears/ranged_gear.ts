import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteRangedGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:bow",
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