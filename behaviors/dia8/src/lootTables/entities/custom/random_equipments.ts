import { createBPLootTable } from "simplified-mojang-jsons";

const materialsArmor = [
    "leather",
    "chainmail",
    "copper",
    "iron",
    "golden",
    "diamond"
];

const armorPieces = [
    "helmet",
    "chestplate",
    "leggings",
    "boots"
];

const materialsWeapons = [
    "wooden",
    "stone",
    "copper",
    "iron",
    "golden",
    "diamond"
];

const weaponTypes = [
    "sword",
    "axe",
    "spear"
];

/**
 * Funcion auxiliar que crea un item de tipo pool en un loot tables.
 * @param {string} name Nombre del item en cuestion a añadir al loot table.
 * @param {number} weight Peso de probabilidad del mismo item a añadir.
 * @returns {{ type: string; name: string; weight: number; functions: Record<string, string | boolean | Object>[]; }} Devuelve el objecto formado final.
 * @author HaJuegos - 02-12-2026
 */
function createItemPool(name: string, weight: number): { type: string; name: string; weight: number; functions: Record<string, string | boolean | Object>[]; } {
    return {
        type: "item",
        name,
        weight,
        functions: [
            {
                function: "enchant_with_levels",
                treasure: true,
                levels: {
                    min: 25,
                    max: 40
                }
            }
        ],
    };
}

/**
 * Funcion auxiliar que crea un item de armadura de tipo pool en un loot tables.
 * @param {(typeof armorPieces)[number]} piece Pieza de armadura a considerar en cuestion.
 * @returns {{ rolls: number; entries: Object; }} Devuelve el objecto formado final.
 * @author HaJuegos - 02-12-2026
 */
function createArmorPool(piece: (typeof armorPieces)[number]) {
    return {
        rolls: 1,
        entries: materialsArmor.map((material) => {
            return createItemPool(`minecraft:${material}_${piece}`, material == "diamond" ? 2 : 3);
        })
    };
}

/**
 * Todos los items añadidos al final del loot table.
 * @author HaJuegos - 02-12-2026
 */
const weaponEntries = [
    ...weaponTypes.flatMap((weapon) => {
        return materialsWeapons.map((material) => {
            return createItemPool(`minecraft:${material}_${weapon}`, material == "diamond" ? 2 : 3);
        });
    }),
    createItemPool("minecraft:crossbow", 2),
    createItemPool("ha:piglin_mace", 1)
];

export const RandomEquiptsGear = createBPLootTable({
    pools: [
        // @ts-ignore
        ...armorPieces.map(createArmorPool),
        {
            rolls: 1,
            // @ts-ignore
            entries: weaponEntries
        }
    ]
});