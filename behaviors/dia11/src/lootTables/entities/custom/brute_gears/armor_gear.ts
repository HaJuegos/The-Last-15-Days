import { createBPLootTable } from "simplified-mojang-jsons";

const armorPieces = [
    "helmet",
    "chestplate",
    "leggings",
    "boots"
];

export const BruteArmorGear = createBPLootTable({
    pools: armorPieces.map(piece => ({
        rolls: 1,
        entries: [
            {
                type: "item",
                name: `ha:fake_netherite_${piece}`,
                weight: 1,
                functions: [
                    {
                        function: "enchant_with_levels",
                        treasure: true,
                        levels: 100
                    }
                ]
            }
        ]
    }))
});