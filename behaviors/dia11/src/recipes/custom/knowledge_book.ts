import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { createBPRecipe, TypeRecipesVanillaEnums } from "simplified-mojang-jsons";

export const KnowledgeBookRecipe = createBPRecipe({
    idRecipe: "ha:knowledge_book",
    typeRecipe: TypeRecipesVanillaEnums.RecipeShaped,
    shaped: {
        tags: ["crafting_table"],
        pattern: [
            " S ",
            "SBS",
            " S "
        ],
        key: {
            "B": {
                item: MinecraftItemTypes.WritableBook
            },
            "S": {
                item: "ha:soul_fire"
            }
        },
        unlock: [
            {
                item: MinecraftItemTypes.WritableBook
            },
            {
                item: "ha:soul_fire"
            }
        ],
        result: {
            item: "ha:knowledge_book",
            count: 1
        }
    }
});