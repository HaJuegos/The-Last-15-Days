import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const ChickenLoot = BPLootTableTemplates.Entities.ChickenTemplate({
    add: {
        pools: [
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
                        name: "ha:silla_disc",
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
    }
});