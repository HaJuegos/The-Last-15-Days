import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { createBPLootTable } from "simplified-mojang-jsons";

export const BruteArmorDrop = createBPLootTable({
    pools: [
        {
            rolls: 1,
            conditions: [
                {
                    condition: "random_chance",
                    chance: 0.35
                }
            ],
            entries: [
                {
                    type: "item",
                    name: "ha:cautious_chestplate",
                    weight: 1
                }
            ]
        },
        {
            rolls: 1,
            conditions: [
                {
                    condition: "random_chance",
                    chance: 0.2
                }
            ],
            entries: [
                {
                    type: "item",
                    name: MinecraftItemTypes.EnchantedGoldenApple,
                    weight: 1
                }
            ]
        }
    ]
});