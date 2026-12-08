import { MinecraftBlockTypes, MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPSpawnRuleComponents, createBPSpawnRule, EntityFilters } from "simplified-mojang-jsons";

export const WardenSpawnRule = createBPSpawnRule({
    idSpawnRule: MinecraftEntityTypes.Warden,
    categoryControl: "monster",
    conditions: [
        [
            new BPSpawnRuleComponents.SetBrightnessFilter({
                min: 0,
                max: 15,
                adjustForWeather: true
            }),
            new BPSpawnRuleComponents.SetDensityLimit({
                surface: 5,
                underground: 5
            }),
            new BPSpawnRuleComponents.SetDifficultyFilter({
                min: "easy",
                max: "hard"
            }),
            new BPSpawnRuleComponents.SetHerd({
                minSize: 1,
                maxSize: 1,
                event: "ha:spawned_natural"
            }),
            new BPSpawnRuleComponents.SetSpawnsUnderground(),
            new BPSpawnRuleComponents.SetWeight({
                default: 5
            }),
            new BPSpawnRuleComponents.SetBiomeFilter(EntityFilters.anyOf(
                EntityFilters.hasBiomeTag('deep_dark')
            )),
        ]
    ]
});