import { createBPRecipe, TypeRecipesVanillaEnums } from "simplified-mojang-jsons";

export const InfernalCrownRecipe = createBPRecipe({
    idRecipe: "ha:infernal_crown_recipe",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: [
            "crafting_table"
        ],
        pattern: [
            " B ",
            "PCM",
            " S "
        ],
        key: {
            "B": {
                "item": "ha:infernal_gem_blaze"
            },
            "P": {
                "item": "ha:infernal_gem_piglin"
            },
            "C": {
                "item": "ha:infernal_crown_empty"
            },
            "M": {
                "item": "ha:infernal_gem_magma"
            },
            "S": {
                "item": "ha:soul_fire"
            }
        },
        unlock: [
            {
                "tag": "ha:infernal_items"
            }
        ],
        result: {
            item: "ha:infernal_crown",
            count: 1
        }
    }
});