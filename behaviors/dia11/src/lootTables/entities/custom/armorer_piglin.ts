import { createBPLootTable } from "simplified-mojang-jsons";

export const ArmorerPiglinDrop = createBPLootTable({
    pools: [
        {
            rolls: 1,
            conditions: [
                {
                    condition: "killed_by_player_or_pets"
                },
                {
                    condition: "random_chance_with_looting",
                    chance: 0.3,
                    lootingMultiplier: 0.1
                }
            ],
            entries: [
                {
                    type: "item",
                    name: "ha:infernal_gem_piglin",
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
            conditions: [
                {
                    condition: "killed_by_player_or_pets"
                },
                {
                    condition: "random_chance_with_looting",
                    chance: 0.2,
                    lootingMultiplier: 0.1
                }
            ],
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:piglin_mace",
                    weight: 1,
                    functions: [
                        {
                            function: "set_damage",
                            damage: 0.5
                        },
                        {
                            function: "enchant_with_levels",
                            treasure: false,
                            levels: {
                                min: 24,
                                max: 38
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
                    condition: "random_chance_with_looting",
                    chance: 0.15,
                    lootingMultiplier: 0.1
                }
            ],
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:party_disc",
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
        }
    ]
});