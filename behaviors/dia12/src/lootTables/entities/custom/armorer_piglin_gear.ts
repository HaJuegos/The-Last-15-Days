import { createBPLootTable } from "simplified-mojang-jsons";

export const ArmorerPiglinGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:piglin_mace",
                    functions: [
                        {
                            function: "enchant_with_levels",
                            treasure: true,
                            levels: {
                                min: 24,
                                max: 38
                            }
                        }
                    ]
                }
            ]
        }
    ]
});