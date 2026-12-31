import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const PiglinBruteGear = BPLootTableTemplates.Entities.PiglinBruteGearTemplate({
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