import { createBPLootTable } from "simplified-mojang-jsons";

export const BrutePotionsGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: ([
                "strong_strength",
                "strong_regeneration",
                "strong_swiftness",
                "invisibility",
                "strong_leaping",
                "strong_healing",
                "strong_turtle_master"
            ] as const).map(id => ({
                type: "item" as const,
                name: "minecraft:potion",
                weight: 1,
                functions: [
                    {
                        function: "set_potion" as const,
                        id
                    }
                ]
            }))
        }
    ]
});