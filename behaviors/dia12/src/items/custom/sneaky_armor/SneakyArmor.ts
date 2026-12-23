import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

const armorPieces = [
    ["helmet", "armor_head", "head", 3],
    ["chestplate", "armor_torso", "chest", 8],
    ["leggings", "armor_legs", "legs", 6],
    ["boots", "armor_feet", "feet", 3]
] as const;

export const SneakyArmor = armorPieces.map(([piece, slot, icon, protection]) =>
    createBPItem({
        idItem: `ha:cautious_${piece}`,
        menuCategory: {
            category: "equipment",
            group: `minecraft:itemGroup.name.${piece}`
        },
        components: [
            new BPItemComponents.SetCanDestroyInCreative(true),
            new BPItemComponents.SetDisplayName({
                value: `item.ha:cautious_${piece}.name`
            }),
            new BPItemComponents.SetEnchantable({
                slot,
                value: 15
            }),
            new BPItemComponents.SetFireResistant({
                value: true
            }),
            new BPItemComponents.SetIcon(`cautious_${piece}`),
            new BPItemComponents.SetMaxStackSize(1),
            new BPItemComponents.SetRarity("rare"),
            new BPItemComponents.SetShouldDespawn(false),
            new BPItemComponents.SetTags({
                tags: [
                    "minecraft:is_armor",
                    "ha:cautious_tier",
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