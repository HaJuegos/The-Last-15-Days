import { BPSpawnRuleComponents, BPSpawnRuleTemplates, EntityFilters } from "simplified-mojang-jsons";

export const CreeperSpawnRule = BPSpawnRuleTemplates.CreeperTemplate({
    add: {
        conditions: [
            [
                new BPSpawnRuleComponents.SetSpawnsOnSurface(),
                new BPSpawnRuleComponents.SetSpawnsUnderground(),
                new BPSpawnRuleComponents.SetBrightnessFilter({
                    min: 0,
                    max: 15,
                    adjustForWeather: true
                }),
                new BPSpawnRuleComponents.SetDifficultyFilter({
                    min: "easy",
                    max: "hard",
                }),
                new BPSpawnRuleComponents.SetWeight({
                    default: 10
                }),
                new BPSpawnRuleComponents.SetHerd({
                    minSize: 1,
                    maxSize: 3,
                    event: "ha:spawned_from_end"
                }),
                new BPSpawnRuleComponents.SetBiomeFilter(
                    EntityFilters.hasBiomeTag('the_end')
                ),
            ],
            [
                new BPSpawnRuleComponents.SetSpawnsUnderwater(),
                new BPSpawnRuleComponents.SetBrightnessFilter({
                    min: 0,
                    max: 15,
                    adjustForWeather: true
                }),
                new BPSpawnRuleComponents.SetDifficultyFilter({
                    min: "easy",
                    max: "hard",
                }),
                new BPSpawnRuleComponents.SetWeight({
                    default: 10
                }),
                new BPSpawnRuleComponents.SetHerd({
                    minSize: 1,
                    maxSize: 3,
                    event: "ha:spawned_from_end"
                }),
                new BPSpawnRuleComponents.SetBiomeFilter(
                    EntityFilters.hasBiomeTag('the_end')
                ),
            ]
        ]
    }
});