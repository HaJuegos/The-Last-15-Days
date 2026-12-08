import { createBPRecipe, TypeRecipesVanillaEnums } from "simplified-mojang-jsons";

export const SlimePearlRecipe = createBPRecipe({
    idRecipe: "ha:slime_pearl_recipe",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: ["crafting_table"],
        pattern: [
            "SSS",
            "SPS",
            "SSS"
        ],
        key: {
            "S": {
                "item": "ha:melted_slime"
            },
            "P": {
                "item": "minecraft:ender_pearl"
            }
        },
        unlock: [
            {
                "item": "ha:melted_slime"
            },
            {
                "item": "minecraft:ender_pearl"
            }
        ],
        result: {
            item: "ha:slime_pearl",
            count: 1
        }
    }
});