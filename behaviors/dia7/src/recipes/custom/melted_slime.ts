import { createBPRecipe, TypeRecipesVanillaEnums } from "simplified-mojang-jsons";

export const MeltedSlimeRecipe = createBPRecipe({
    idRecipe: "ha:furnace_melted_slime",
    typeRecipe: TypeRecipesVanillaEnums.RecipeFurnace,
    furnace: {
        targetBlocks: ["furnace", "campfire", "soul_campfire"],
        input: "minecraft:slime_ball",
        output: "ha:melted_slime",
        unlock: [
            {
                item: "minecraft:slime_ball"
            }
        ]
    }
});