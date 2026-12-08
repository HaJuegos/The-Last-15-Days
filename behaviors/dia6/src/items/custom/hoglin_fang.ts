import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const HoglinFangItem = createBPItem({
    idItem: "ha:hoglin_fang",
    menuCategory: {
        category: "equipment",
        group: "minecraft:itemGroup.name.sword"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:hoglin_fang"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(false),
        new BPItemComponents.SetDamage({
            value: 10
        }),

        new BPItemComponents.SetDamageAbsorption({
            absorbableCauses: ["all"]
        }),
        new BPItemComponents.SetDurability({
            damageChance: {
                min: 0,
                max: 100,
            },
            maxDurability: 2032
        }),
        new BPItemComponents.SetEnchantable({
            slot: "sword",
            value: 20
        }),
        new BPItemComponents.SetFireResistant({
            value: true
        }),
        new BPItemComponents.SetHandEquipped(true),
        new BPItemComponents.SetIcon("hoglin_fang"),
        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetRarity("rare"),
        new BPItemComponents.SetTags({
            tags: [
                "minecraft:netherite_tier",
                "minecraft:is_sword",
            ]
        }),
        new BPItemComponents.SetDigger({
            useEfficiency: true,
            destroySpeeds: [
                {
                    block: "minecraft:web",
                    speed: 15
                },
                {
                    block: "minecraft:bamboo",
                    speed: 10
                }
            ]
        }),
        new BPItemComponents.SetRepairable({
            repairItems: [
                {
                    items: ["ha:hoglin_fang"],
                    repairAmount: "math.min(q.remaining_durability + c.other->q.remaining_durability + math.floor(q.max_durability / 20), c.other->q.max_durability)"
                }
            ]
        }),
    ]
});