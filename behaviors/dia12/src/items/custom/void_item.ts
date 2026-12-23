import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const VoidItem = createBPItem({
    idItem: "ha:void_item",
    menuCategory: {
        category: "none"
    },
    components: [
        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetAllowOffHand(true),
        new BPItemComponents.SetCanDestroyInCreative(false),
        new BPItemComponents.SetDisplayName({
            value: "item.ha:void_item"
        }),
        new BPItemComponents.SetFireResistant({
            value: true
        }),
        new BPItemComponents.SetEnchantable({
            slot: "carrot_stick",
            value: 1
        }),
        new BPItemComponents.SetIcon("void_item"),
        new BPItemComponents.SetRarity("rare"),
    ]
});