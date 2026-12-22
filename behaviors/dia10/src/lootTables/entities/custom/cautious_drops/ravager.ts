import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const RavagerArmorDrop = BPLootTableTemplates.Entities.RavagerTemplate({
    add: {
        pools: [
            {
                rolls: 1,
                conditions: [
                    {
                        condition: "random_chance_with_looting",
                        chance: 0.35,
                        lootingMultiplier: 0.1
                    }
                ],
                entries: [
                    {
                        type: "item",
                        name: "ha:cautious_leggings",
                        weight: 1
                    }
                ]
            }
        ]
    }
});