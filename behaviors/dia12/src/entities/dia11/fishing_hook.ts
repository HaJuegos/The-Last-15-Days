import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const FishingHookEntity = BPEntityTemplates.FishingHookTemplate({
    add: {
        componentsGroups: {
            "ha:spawn_goat": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            spawnEntity: MinecraftEntityTypes.Goat,
                            spawnEvent: "minecraft:entity_spawned",
                            singleUse: true,
                            shouldLeash: false
                        }
                    ]
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {
                randomize: [
                    {
                        weight: 50
                    },
                    {
                        weight: 50,
                        add: {
                            componentGroups: [
                                "ha:spawn_goat"
                            ]
                        }
                    }
                ]
            }
        }
    }
});