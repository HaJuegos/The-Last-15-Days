import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const VexEntity = BPEntityTemplates.VexTemplate({
    properties: {
        "ha:is_glow": {
            type: "bool",
            clientSync: true,
            default: false
        },
        "ha:is_from_end": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:periodic_damage": [
                "minecraft:damage_over_time"
            ]
        }
    },
    add: {
        componentsGroups: {
            "minecraft:periodic_damage": [
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Allay}<minecraft:entity_spawned>`,
                    delay: {
                        value: 0.1
                    }
                })
            ],
            "minecraft:start_damage_timer": [
                new BPEntityComponents.SetIsShaking()
            ],

            "ha:timer_glowing": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 10,
                        max: 10
                    },
                    onEnd: {
                        event: "ha:remove_glow",
                        target: "self"
                    }
                })
            ]
        },
        components: [
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.isFamily('bomber_pillager', 'other')
                        },
                        cause: "all",
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                entityTypes: [
                    {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('illager', 'other'),
                            EntityFilters.isFamily('witch', 'other')
                        )
                    }
                ]
            }),
        ],
        events: {
            "ha:spawned_from_shulker": {
                setProperty: {
                    "ha:is_from_end": true
                }
            },

            "ha:set_glow": {
                setProperty: {
                    "ha:is_glow": true
                },
                add: {
                    componentGroups: [
                        "ha:timer_glowing"
                    ]
                }
            },
            "ha:remove_glow": {
                setProperty: {
                    "ha:is_glow": false
                },
                remove: {
                    componentGroups: [
                        "ha:timer_glowing"
                    ]
                }
            },
        }
    }
});