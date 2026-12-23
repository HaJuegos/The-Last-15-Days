import { BPItemComponents, createBPItem, MoLang } from "simplified-mojang-jsons";

export const PiglinMaceEntity = createBPItem({
    idItem: "ha:piglin_mace",
    menuCategory: {
        category: "equipment",
        group: "minecraft:itemGroup.name.sword"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:piglin_mace"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(false),
        new BPItemComponents.SetIcon("piglin_mace"),
        new BPItemComponents.SetMaxStackSize(1),
        new BPItemComponents.SetRarity("rare"),
        new BPItemComponents.SetTags({
            tags: [
                "minecraft:netherite_tier",
                "minecraft:is_sword",
                "minecraft:is_tool"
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
                    items: ["ha:piglin_mace"],
                    repairAmount: `math.min(${MoLang.remainingDurability()} + c.other-> ${MoLang.remainingDurability()} + math.floor(q.max_durability / 20), c.other-> ${MoLang.remainingDurability()})`
                }
            ]
        }),
        new BPItemComponents.SetEnchantable({
            slot: "sword",
            value: 10
        }),
        new BPItemComponents.SetDamage({
            value: 8
        }),
        new BPItemComponents.SetDurability({
            maxDurability: 5000,
            damageChance: {
                min: 0,
                max: 100
            }
        }),
        new BPItemComponents.SetDamageAbsorption({
            absorbableCauses: ["all"]
        })
    ]
});