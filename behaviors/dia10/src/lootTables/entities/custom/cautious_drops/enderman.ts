import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const EndermanArmorDrop = BPLootTableTemplates.Entities.EndermanTemplate({
    add: {
        pools: [
            {
                rolls: 1,
                conditions: [
                    {
                        condition: "random_chance_with_looting",
                        chance: 0.05,
                        lootingMultiplier: 0.1
                    }
                ],
                entries: [
                    {
                        type: "item",
                        name: "ha:cautious_helmet",
                        weight: 1
                    }
                ]
            }
        ]
    }
});