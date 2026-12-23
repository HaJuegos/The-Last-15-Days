import { BPSpawnRuleComponents, createBPSpawnRule, EntityFilters } from "simplified-mojang-jsons";

export const SnowGolemSpawnRule = createBPSpawnRule({
    idSpawnRule: "minecraft:snow_golem",
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetSpawnsOnSurface(),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetWeight({
                default: 10
            }),
            new BPSpawnRuleComponents.SetBiomeFilter(
                EntityFilters.hasBiomeTag('the_end')
            ),
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 15,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({
                min: "easy",
                max: "hard",
            }),
            new BPSpawnRuleComponents.SetHerd({
                event: "ha:spawned_from_end",
                minSize: 1,
                maxSize: 2,
            })
        ]
    ]
});