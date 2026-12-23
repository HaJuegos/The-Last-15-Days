import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const KnowledgeBook = createBPItem({
    idItem: "ha:knowledge_book",
    menuCategory: {
        category: "items"
    },
    components: [
        new BPItemComponents.SetCustomComponent("ha:knowledge_book_events"),

        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetDisplayName({
            value: "item.ha:knowledge_book.name"
        }),
        new BPItemComponents.SetGlint(true),
        new BPItemComponents.SetIcon("knowledge_book"),
        new BPItemComponents.SetRarity("rare")
    ]
});