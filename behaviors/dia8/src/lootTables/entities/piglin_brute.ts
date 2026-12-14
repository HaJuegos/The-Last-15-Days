import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { createBPLootTable } from "simplified-mojang-jsons";

export const PiglinBruteDrop = createBPLootTable({
    pools: [
        {
            rolls: 1,
            conditions: [
                {
                    condition: "random_chance_with_looting",
                    chance: 0.2,
                    lootingMultiplier: 0.1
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