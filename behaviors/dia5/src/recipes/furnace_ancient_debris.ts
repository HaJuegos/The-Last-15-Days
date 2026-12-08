import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { BPRecipeTemplates } from "simplified-mojang-jsons";

export const FurnaceAncientDebris = BPRecipeTemplates.FurnaceAncientDebrisTemplate({
    furnace: {
        targetBlocks: ["deprecated"],
        input: MinecraftBlockTypes.AncientDebris,
        output: MinecraftBlockTypes.AncientDebris
    }
});