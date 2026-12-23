import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { createBPFeature, FeatureListTypes } from "simplified-mojang-jsons";

export const NurseHouseFeature = createBPFeature({
    idFeature: "ha:nurse_house_feature",
    typeFeature: FeatureListTypes.StructureTemplateFeature,
    structureTemplate: {
        structureName: "ha:nurse_house",
        adjustmentRadius: 8,
        facingDirection: "random",
        groundLevel: 1,
        rotateAroundCenter: true,
        constraints: {
            grounded: {},
            blockIntersection: {
                blockAllowlist: [
                    MinecraftBlockTypes.EndBricks,
                    MinecraftBlockTypes.EndStone,
                    MinecraftBlockTypes.Air
                ]
            },
        }
    }
});