import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const PiglinGearMelee = BPLootTableTemplates.Entities.PiglinGearMeleeTemplate({
    pools: [
        {
            entries: [
                {
                    name: MinecraftItemTypes.NetheriteAxe
                }
            ]
        }
    ]
});