import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const LlamaArmorDrop = BPLootTableTemplates.Entities.LlamaTemplate({
    add: {
        pools: [
            {
                rolls: 1,
                conditions: [
                    {
                        condition: "random_chance_with_looting",
                        chance: 0.4,
                        lootingMultiplier: 0.05
                    }
                ],
                entries: [
                    {
                        type: "item",
                        name: "ha:cautious_boots",
                        weight: 1
                    }
                ]
            },
        ]
    }
});