import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { createBPLootTable } from "simplified-mojang-jsons";

/**
 * Tipado general que espera la construccion de un nuevo entries de loot table.
 * @author HaJuegos - 13-12-2026
 */
type ItemSpec = string | { name: string, weight?: number; };

/**
 * Funcion auxiliar que crea las entries automatizadas de forma simplificada.
 * @author HaJuegos - 13-12-2026
 */
const buildEntries = ((items: ItemSpec[], functions: any[]) => {
    return items.map((item) => ({
        type: "item" as const,
        name: typeof item === "string" ? item : item.name,
        weight: typeof item === "string" ? 1 : (item.weight ?? 1),
        functions
    }));
});

/**
 * Lista de items automatizados simplificados a crear.
 * @author HaJuegos - 13-12-2026
 */
const gearItems = {
    diamondArmor: buildEntries(
        [
            MinecraftItemTypes.DiamondHelmet,
            MinecraftItemTypes.DiamondChestplate,
            MinecraftItemTypes.DiamondLeggings,
            MinecraftItemTypes.DiamondBoots,
        ],
        [
            {
                function: "specific_enchants",
                enchants: [
                    {
                        id: "protection",
                        level: [4, 4]
                    }
                ]
            },
            {
                function: "enchant_with_levels",
                treasure: true,
                levels: {
                    min: 20,
                    max: 50
                }
            }
        ]
    ),
    diamondGear: buildEntries([
        MinecraftItemTypes.DiamondAxe
    ], [
        {
            function: "specific_enchants",
            enchants: [
                {
                    id: "sharpness",
                    level: [1, 1]
                }
            ]
        },
        {
            function: "enchant_with_levels",
            treasure: true,
            levels: {
                min: 20,
                max: 50
            }
        }
    ])
};

export const SpecialJockeyGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: gearItems.diamondArmor
        },
        {
            rolls: 1,
            entries: gearItems.diamondGear
        }
    ]
});