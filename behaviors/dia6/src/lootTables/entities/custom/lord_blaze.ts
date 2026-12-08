import { createBPLootTable } from "simplified-mojang-jsons";

export const LordBlazeDrop = createBPLootTable({
    pools: [
        {
            rolls: 1,
            conditions: [
                { condition: "killed_by_player_or_pets" },
                {
                    condition: "random_chance_with_looting",
                    chance: 0.3,
                    lootingMultiplier: 0.1
                }
            ],
            entries: [
                {
                    type: "item",
                    name: "ha:infernal_gem_blaze",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 1,
                            }
                        }
                    ]
                }
            ]
        },
        {
            rolls: 1,
            conditions: [
                {
                    condition: "killed_by_player_or_pets"
                }
            ],
            entries: [
                {
                    type: "item",
                    name: "minecraft:blaze_rod",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 0,
                                max: 1
                            }
                        },
                        {
                            function: "looting_enchant",
                            count: {
                                min: 0,
                                max: 1
                            }
                        }
                    ]
                }
            ]
        }
    ]
});