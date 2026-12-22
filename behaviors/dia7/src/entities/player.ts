import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";
import * as vanilla from "@minecraft/vanilla-data";

export const MainPlyEntity = BPEntityTemplates.PlayerTemplate({
    properties: {
        "ha:damage_biome": {
            type: "enum",
            clientSync: true,
            default: "none",
            values: [
                "cold",
                "warm",
                "none",
            ]
        },
        "ha:start_damage_biome": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    animations: {
        "spawn_system": {
            idAnimation: "controller.animation.player.spawned_day"
        }
    },
    components: {
        "minecraft:environment_sensor": new BPEntityComponents.SetEnvironmentSensor({
            triggers: [
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasMobEffect('bad_omen'),
                        EntityFilters.isInVillage()
                    ),
                    event: "minecraft:gain_raid_omen"
                },

                // Para el sensor de dormir
                {
                    filters: EntityFilters.isSleeping(),
                    event: "ha:player_in_bed",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.isSleeping(false),
                        EntityFilters.hasTag('inBed')
                    ),
                    event: "ha:player_off_bed",
                    target: "self"
                },

                // Sensor de temperatura
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasTag('hasDamageBiome', 'self', 'not'),
                        EntityFilters.enumProperty('ha:damage_biome', 'none'),
                        EntityFilters.anyOf(
                            EntityFilters.isTemperatureType('cold'),
                            EntityFilters.isTemperatureType('ocean')
                        ),
                    ),
                    event: "ha:start_cooldown_biome_damage_cold",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasTag('hasDamageBiome', 'self', 'not'),
                        EntityFilters.enumProperty('ha:damage_biome', 'none'),
                        EntityFilters.anyOf(
                            EntityFilters.isTemperatureType('warm'),
                        ),
                    ),
                    event: "ha:start_cooldown_biome_damage_fire",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.enumProperty('ha:damage_biome', 'none', 'self', '!='),
                        EntityFilters.anyOf(
                            EntityFilters.hasTag('crownInInv', 'self'),
                            EntityFilters.noneOf(
                                EntityFilters.isTemperatureType('cold'),
                                EntityFilters.isTemperatureType('ocean'),
                                EntityFilters.isTemperatureType('warm'),
                            )
                        )
                    ),
                    event: "ha:remove_biome_damage",
                    target: "self"
                }
            ]
        }),
        "minecraft:insomnia": new BPEntityComponents.SetInsomnia({
            daysUntilInsomnia: 1
        })
    },
    add: {
        componentsGroups: {
            "ha:start_biome_damage_cooldown": [
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 120,
                        max: 120,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_damage_biome",
                        target: "self"
                    }
                })
            ],

            "ha:normal_breath": [
                new BPEntityComponents.SetBreathable({
                    totalSupply: 15,
                    suffocateTime: -1,
                    inhaleTime: 3.75,
                    generatesBubbles: false
                })
            ],
            "ha:remove_breath": [
                new BPEntityComponents.SetBreathable({
                    totalSupply: 0,
                    suffocateTime: -1,
                    inhaleTime: 3.75,
                    generatesBubbles: false
                })
            ],
        },
        components: [
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "all",
                        onDamage: {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isBlock(vanilla.MinecraftBlockTypes.Cactus, 'block'),
                                EntityFilters.isBlock(vanilla.MinecraftBlockTypes.SweetBerryBush, 'block'),
                            ),
                            event: "ha:add_effects_blocks",
                            target: "self"
                        },
                        dealsDamage: "yes"
                    },
                    {
                        cause: "block_explosion",
                        dealsDamage: "yes",
                        damageMultiplier: 2.0
                    },
                    {
                        cause: "entity_explosion",
                        dealsDamage: "yes",
                        damageMultiplier: 2.0
                    },
                    {
                        cause: "fire",
                        dealsDamage: "yes",
                        damageModifier: 6
                    },
                    {
                        cause: "fire_tick",
                        dealsDamage: "yes",
                        damageMultiplier: 6
                    },
                    {
                        cause: "lava",
                        dealsDamage: "yes",
                        damageMultiplier: 10
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {},

            "ha:set_normal_breath": {
                remove: {
                    componentGroups: [
                        "ha:remove_breath"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_breath"
                    ]
                }
            },
            "ha:set_remove_breath": {
                remove: {
                    componentGroups: [
                        "ha:normal_breath"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:remove_breath"
                    ]
                }
            },

            "ha:give_blind": {
                queueCommand: {
                    command: [
                        "effect @s blindness 20 100 false"
                    ]
                }
            },

            "ha:add_effects_blocks": {
                queueCommand: {
                    command: [
                        "effect @s fatal_poison 10",
                        "effect @s slowness 10"
                    ]
                }
            },

            "ha:start_cooldown_biome_damage_cold": {
                setProperty: {
                    "ha:damage_biome": "cold"
                },
                add: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },
            "ha:start_cooldown_biome_damage_fire": {
                setProperty: {
                    "ha:damage_biome": "warm"
                },
                add: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },

            "ha:start_damage_biome": {
                setProperty: {
                    "ha:start_damage_biome": true
                },
                queueCommand: {
                    command: [
                        "function damage_biome"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },
            "ha:remove_biome_damage": {
                setProperty: {
                    "ha:start_damage_biome": false,
                    "ha:damage_biome": "none"
                },
                remove: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },

            "ha:player_in_bed": {
                queueCommand: {
                    command: [
                        "function system/sleeping_events"
                    ]
                }
            },
            "ha:player_off_bed": {
                queueCommand: {
                    command: [
                        "tag @s remove inBed"
                    ]
                }
            }
        }
    }
});