import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const DrownedDrops = BPLootTableTemplates.Entities.DrownedTemplate({
    pools: [
        {},
        {
            conditions: [
                {
                    condition: "killed_by_player_or_pets"
                },
                {
                    condition: "random_chance_with_looting",
                    chance: 0.11,
                    lootingMultiplier: 0.02
                }
            ],
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "minecraft:gold_ingot",
                    weight: 5
                }
            ]
        }
    ]
});