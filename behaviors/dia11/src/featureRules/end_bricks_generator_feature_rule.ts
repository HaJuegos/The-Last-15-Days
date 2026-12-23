import { createBPFeatureRule, EntityFilters } from "simplified-mojang-jsons";

export const EndBricksGeneratorFR = createBPFeatureRule({
    idRule: "ha:end_bricks_generator_feature_rule",
    idFeatureToPlace: "ha:end_bricks_feature",
    rules: {
        conditions: {
            placementPass: "underground_pass",
            "minecraft:biome_filter": EntityFilters.hasBiomeTag('the_end')
        },
        distribution: {
            iterations: "(math.abs(v.originx) <= 300 && math.abs(v.originz) <= 300) * 35",
            coordinateEvalOrder: "zyx",
            x: {
                distribution: "uniform",
                extent: [0, 15]
            },
            y: {
                distribution: "uniform",
                extent: [10, 70]
            },
            z: {
                distribution: "uniform",
                extent: [0, 15]
            }
        }
    }
});