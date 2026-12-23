import { BPSpawnRuleComponents, createBPSpawnRule, EntityFilters } from "simplified-mojang-jsons";

export const SoulGhastSpawnRule = createBPSpawnRule({
    idSpawnRule: "ha:soul_ghast",
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 15,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetHerd({
                minSize: 1,
                maxSize: 2
            }),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetDifficultyFilter({
                min: "easy",
                max: "hard",
            }),
            new BPSpawnRuleComponents.SetWeight({
                default: 30
            }),
            new BPSpawnRuleComponents.SetDensityLimit({
                surface: 0,
                underground: 5
            }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.anyOf(
                EntityFilters.hasBiomeTag('nether'),
                EntityFilters.hasBiomeTag('spawn_ghast'),
            ))
        ]
    ]
});