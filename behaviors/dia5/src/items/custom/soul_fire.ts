import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const SoulFireItem = createBPItem({
    idItem: "ha:soul_fire",
    menuCategory: {
        category: "items",
        group: "ha:itemGroup.name.nether_items"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:soul_fire.name"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetFireResistant({
            value: true
        }),
        new BPItemComponents.SetGlint({
            value: true
        }),
        new BPItemComponents.SetIcon("soul_fire"),
        new BPItemComponents.SetMaxStackSize(16),
        new BPItemComponents.SetRarity("uncommon"),
        new BPItemComponents.SetTags({
            tags: [
                "ha:infernal_items"
            ]
        }),
    ]
});