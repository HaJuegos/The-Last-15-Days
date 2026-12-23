import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteFoodGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: ([
                ["minecraft:enchanted_golden_apple", 44],
                ["minecraft:golden_apple", 44],
                ["minecraft:porkchop", 5],
                ["minecraft:cooked_porkchop", 5],
                ["ha:iron_apple", 10],
                ["ha:lasagna", 10],
                ["ha:allay_dust", 10],
                ["ha:allay_essence", 10],
                ["ha:banana", 1]
            ] as const).map(([name, weight]) => ({
                type: "item" as const,
                name,
                weight
            }))
        }
    ]
});