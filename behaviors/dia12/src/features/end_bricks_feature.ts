import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { FeatureListTypes, createBPFeature } from "simplified-mojang-jsons";

export const EndBricksFeature = createBPFeature({
    idFeature: "ha:end_bricks_feature",
    typeFeature: FeatureListTypes.OreFeature,
    ore: {
        count: 16,
        replaceRules: [
            {
                placesBlock: MinecraftBlockTypes.EndBricks,
                mayReplace: [
                    MinecraftBlockTypes.EndStone
                ]
            }
        ]
    }
});