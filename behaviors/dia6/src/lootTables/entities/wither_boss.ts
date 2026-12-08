import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const WitherBossDrop = BPLootTableTemplates.Entities.WitherBossTemplate({
    add: {
        pools: [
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
                        name: "ha:infernal_crown_empty",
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