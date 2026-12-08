import { MinecraftEntityTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { createBPLootTable } from "simplified-mojang-jsons";

export const SoulGhastDrop = createBPLootTable({
    pools: [
        {
            conditions: [
                {
                    condition: "random_chance_with_looting",
                    chance: 0.5,
                    lootingMultiplier: 0.1
                }
            ],
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:soul_fire",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 1
                            }
                        }
                    ]
                }
            ]
        },
        {
            conditions: [
                { condition: "killed_by_player_or_pets" },
                {
                    condition: "damaged_by_entity",
                    entityType: MinecraftEntityTypes.Fireball
                }
            ],
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: MinecraftItemTypes.MusicDiscTears,
                    weight: 1
                }
            ]
        }
    ]
});