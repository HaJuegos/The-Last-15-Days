import { createBPFeatureRule, EntityFilters, MoLang } from "simplified-mojang-jsons";

export const NurseHouseOneFR = createBPFeatureRule({
    idRule: "ha:nurse_house_one_feature_rule",
    idFeatureToPlace: "ha:nurse_house_feature",
    rules: {
        conditions: {
            placementPass: "first_pass",
            "minecraft:biome_filter": EntityFilters.hasBiomeTag('the_end')
        },
        distribution: {
            iterations: "(v.originx == 0 && v.originz == 64) ? 1 : 0",
            scatterChance: {
                numerator: 99,
                denominator: 100
            },
            coordinateEvalOrder: "xzy",
            x: {
                distribution: "uniform",
                extent: [0, 7]
            },
            y: `${MoLang.heightmap("v.worldx", "v.worldz")}`,
            z: {
                distribution: "uniform",
                extent: [0, 7]
            }
        }
    }
});