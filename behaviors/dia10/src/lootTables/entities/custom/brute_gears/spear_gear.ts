import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteSpearGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:netherite_spear",
                    weight: 1,
                    functions: [
                        {
                            function: "specific_enchants",
                            enchants: [
                                {
                                    id: "lure",
                                    level: [3, 3]
                                }
                            ]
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