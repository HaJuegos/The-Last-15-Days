import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

const armorPieces = [
    ["helmet", "armor_head", "head", 3],
    ["chestplate", "armor_torso", "chest", 8],
    ["leggings", "armor_legs", "legs", 6],
    ["boots", "armor_feet", "feet", 3]
] as const;

export const FakeNetheriteArmor = armorPieces.map(([piece, slot, icon, protection]) =>
    createBPItem({
        idItem: `ha:fake_netherite_${piece}`,
        menuCategory: {
            category: "none"
        },
        components: [
            new BPItemComponents.SetCanDestroyInCreative(true),
            new BPItemComponents.SetDisplayName({
                value: `item.ha:fake_netherite_${piece}.name`
            }),
            new BPItemComponents.SetEnchantable({
                slot,
                value: 15
            }),
            new BPItemComponents.SetFireResistant({
                value: true
            }),
            new BPItemComponents.SetIcon(`fake_n_${piece}`),
            new BPItemComponents.SetMaxStackSize(1),
            new BPItemComponents.SetRarity("rare"),
            new BPItemComponents.SetTags({
                tags: [
                    "minecraft:is_armor",
                    "minecraft:netherite_tier",
                    "minecraft:trimmable_armors"
                ]
            }),
            new BPItemComponents.SetWearable({
                slot: `slot.armor.${icon}`,
                protection,
                hidesPlayerLocation: false
            })
        ]
    })
);