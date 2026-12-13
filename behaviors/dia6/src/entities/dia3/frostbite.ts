import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const FrostbiteEntity = BPEntityTemplates.FrostbiteTemplate({
    add: {
        components: [
            new BPEntityComponents.SetTrail({
                blockType: MinecraftBlockTypes.SnowLayer,
                placementFilter: EntityFilters.noneOf(
                    EntityFilters.isTemperatureType("warm"),
                    EntityFilters.isTemperatureType("ocean"),
                )
            }),
            new BPEntityComponents.SetEquipment({
                table: "loot_tables/entities/zombie_equipment.json"
            })
        ]
    }
});