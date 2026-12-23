import { createBPFeatureRule, EntityFilters, MoLang } from "simplified-mojang-jsons";

export const NurseHouseTwoFR = createBPFeatureRule({
    idRule: "ha:nurse_house_two_feature_rule",
    idFeatureToPlace: "ha:nurse_house_feature",
    rules: {
        conditions: {
            placementPass: "first_pass",
            "minecraft:biome_filter": EntityFilters.hasBiomeTag('the_end')
        },
        distribution: {
            iterations: "(v.originx == 0 && v.originz == -80) ? 1 : 0",
            scatterChance: {
                numerator: 1,
                denominator: 2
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