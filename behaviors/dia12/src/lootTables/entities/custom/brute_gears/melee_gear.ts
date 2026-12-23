import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteMeleeGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: ([
                ["minecraft:netherite_axe", 95],
                ["ha:hoglin_fang", 5],
                ["ha:piglin_mace", 5]
            ] as const).map(([name, weight]) => ({
                type: "item" as const,
                name,
                weight,
                functions: [
                    {
                        function: "enchant_with_levels" as const,
                        treasure: true,
                        levels: 100
                    }
                ]
            }))
        }
    ]
});