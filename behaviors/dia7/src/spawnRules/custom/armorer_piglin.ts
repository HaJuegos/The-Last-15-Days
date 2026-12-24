import { BPSpawnRuleComponents, createBPSpawnRule, EntityFilters } from "simplified-mojang-jsons";

export const ArmorerPiglinSpawnRule = createBPSpawnRule({
    idSpawnRule: "ha:armorer_piglin",
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetDifficultyFilter({
                min: "peaceful",
                max: "hard",
            }),
            new BPSpawnRuleComponents.SetWeight({
                default: 7
            }),
            new BPSpawnRuleComponents.SetHerd({
                minSize: 1,
                maxSize: 2,
            }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.anyOf(
                EntityFilters.hasBiomeTag('spawn_piglin'),
                EntityFilters.hasBiomeTag('spawn_few_piglins'),
            ))
        ]
    ]
});