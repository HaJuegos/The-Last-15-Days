import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const CaveSpiderEntity = BPEntityTemplates.CaveSpiderTemplate({
    properties: {
        "ha:special_jockey": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    remove: {
        events: {
            "minecraft:entity_spawned": true
        }
    },
    add: {
        components: [
            new BPEntityComponents.SetAddRider({
                riders: [
                    {
                        entityType: MinecraftEntityTypes.Zombie,
                        spawnEvent: "ha:from_cavespider"
                    }
                ]
            }),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 2,
                        ambient: false,
                        visible: true,
                    },
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 1,
                        ambient: false,
                        visible: true,
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                setProperty: {
                    "ha:special_jockey": true
                },
                add: {
                    componentGroups: [
                        "minecraft:spider_neutral"
                    ]
                }
            }
        }
    }
});