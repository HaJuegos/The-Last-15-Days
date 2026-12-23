import { BPSpawnRuleComponents, BPSpawnRuleTemplates } from "simplified-mojang-jsons";

export const HoglinSpawnRule = BPSpawnRuleTemplates.HoglinTemplate({
    conditions: [
        {
            "minecraft:herd": new BPSpawnRuleComponents.SetHerd({
                minSize: 1,
                maxSize: 2
            }),
            "minecraft:weight": new BPSpawnRuleComponents.SetWeight({
                default: 5
            })
        }
    ]
});