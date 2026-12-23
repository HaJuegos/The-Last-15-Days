import { BPRecipeTemplates } from "simplified-mojang-jsons";

export const EnchantingTableRecipe = BPRecipeTemplates.EnchantingTableTemplate({
    shaped: {
        tags: ["deprecated"],
        pattern: [
            "B"
        ],
        key: {
            B: {
                item: "minecraft:enchanting_table"
            }
        },
        unlock: [
            {
                item: "minecraft:enchanting_table"
            }
        ],
        result: {
            item: "minecraft:enchanting_table"
        }
    }
});