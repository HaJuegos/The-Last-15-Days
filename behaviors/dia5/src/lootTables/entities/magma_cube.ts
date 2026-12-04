import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const MagmaCubeDrop = BPLootTableTemplates.Entities.MagmaCubeTemplate({
    add: {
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
                        name: "ha:infernal_gem_magma",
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