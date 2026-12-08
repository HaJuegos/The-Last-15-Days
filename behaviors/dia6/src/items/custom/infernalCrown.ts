import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const InfernalCrown = createBPItem({
    idItem: "ha:infernal_crown",
    menuCategory: {
        category: "items",
        group: "ha:itemGroup.name.nether_items"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:infernal_crown"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetFireResistant({
            value: true
        }),
        new BPItemComponents.SetGlint(true),
        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetIcon("infernal_crown"),
        new BPItemComponents.SetRarity("rare"),
        new BPItemComponents.SetShouldDespawn(false),
    ]
});

export const InfernalCrownEmpty = createBPItem({
    idItem: "ha:infernal_crown_empty",
    menuCategory: {
        category: "items",
        group: "ha:itemGroup.name.nether_items"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:infernal_crown_empty"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetFireResistant({
            value: true
        }),
        new BPItemComponents.SetGlint(true),
        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetIcon("infernal_crown_off"),
        new BPItemComponents.SetRarity("common"),
        new BPItemComponents.SetTags({
            tags: [
                "ha:infernal_items"
            ]
        })
    ]
});