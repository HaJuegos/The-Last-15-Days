import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

const gemVars = ["blaze", "magma", "piglin"];

export const [
    BlazeGemItem,
    MagmaGemItem,
    PiglinGemItem,
] = gemVars.map(variant => {
    const id = `ha:infernal_gem_${variant}`;

    return createBPItem({
        idItem: id,
        menuCategory: {
            category: "items",
            group: "ha:itemGroup.name.nether_items"
        },
        components: [
            new BPItemComponents.SetAllowOffHand(false),
            new BPItemComponents.SetCanDestroyInCreative(true),
            new BPItemComponents.SetDisplayName({
                value: `item.ha:infernal_gem_${variant}.name`
            }),
            new BPItemComponents.SetFireResistant({
                value: true
            }),
            new BPItemComponents.SetGlint(true),
            new BPItemComponents.SetIcon(`infernal_gem_${variant}`),
            new BPItemComponents.SetMaxStackSize(16),
            new BPItemComponents.SetRarity("common"),
            new BPItemComponents.SetShouldDespawn(false),
            new BPItemComponents.SetTags({
                tags: [
                    "ha:infernal_gem",
                    "ha:infernal_items"
                ]
            }),
        ]

    });
});