import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const ZombieGear = BPLootTableTemplates.Entities.ZombieEquipmentTemplate({
    clearAllData: true,
    add: {
        pools: [
            {
                rolls: 1,
                entries: [
                    {
                        type: "loot_table",
                        name: "loot_tables/entities/custom/all_diamond_set_gear.json"
                    }
                ]
            },
            {
                rolls: 1,
                entries: [
                    {
                        type: "item",
                        name: MinecraftItemTypes.DiamondAxe,
                        weight: 1,
                        functions: [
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
                        ]
                    }
                ]
            }
        ]
    }
});