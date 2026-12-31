import { MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPLootTableTemplates } from "simplified-mojang-jsons";

export const ZombiePigmanGear = BPLootTableTemplates.Entities.ZombiePigmanGearTemplate({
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