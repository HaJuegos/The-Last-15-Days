import { createBPItemCatalog } from "simplified-mojang-jsons";

export const CraftingItemCatalog = createBPItemCatalog({
    categories: [
        {
            categoryName: "items",
            groups: [
                {
                    groupIdentifier: {
                        icon: "ha:soul_fire",
                        name: "ha:itemGroup.name.nether_items"
                    },
                    items: [
                        "ha:soul_fire",
                        "ha:infernal_crown",
                        "ha:infernal_crown_empty",
                        "ha:infernal_gem_blaze",
                        "ha:infernal_gem_piglin",
                        "ha:infernal_gem_magma"
                    ]
                }
            ]
        }
    ]
});