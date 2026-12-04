import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const MeltedSlimeItem = createBPItem({
    idItem: "ha:melted_slime",
    menuCategory: {
        category: "items"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:melted_slime"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetIcon("melted_slime"),
        new BPItemComponents.SetMaxStackSize(64),
        new BPItemComponents.SetRarity("common"),
    ]
});