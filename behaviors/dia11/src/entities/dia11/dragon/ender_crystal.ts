import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const EnderCrystalEntity = BPEntityTemplates.EnderCrystalTemplate({
    remove: {
        components: [
            "minecraft:on_hurt"
        ]
    },
    add: {
        componentsGroups: {
            "ha:normal_crystal": [
                new BPEntityComponents.SetVariant({
                    value: 0
                }),
                new BPEntityComponents.SetOnHurt({
                    event: "minecraft:crystal_explode",
                    target: "self"
                })
            ],
            "ha:end_crystal": [
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.anyOf(
                                    EntityFilters.isFamily('player', 'other'),
                                    EntityFilters.isFamily('player', 'damager'),
                                ),
                                target: "self",
                                event: "ha:crystal_explode_end"
                            },
                            dealsDamage: "yes"
                        },
                        {
                            onDamage: {
                                filters: EntityFilters.noneOf(
                                    EntityFilters.isFamily('player', 'other')
                                )
                            },
                            cause: "all",
                            dealsDamage: "no"
                        }
                    ]
                })
            ],

            "ha:end_crystal_exploding": [
                new BPEntityComponents.SetExplode({
                    power: 8,
                    fuseLit: true,
                    fuseLength: 0,
                    allowUnderwater: true,
                    breaksBlocks: true,
                    causesFire: false,
                    destroyAffectedByGriefing: true,
                    fireAffectedByGriefing: true,
                    knockbackScaling: 4,
                    togglesBlocks: true,
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:end_crystal"
                            ]
                        }
                    },
                    {
                        filters: EntityFilters.isFamily('player', 'other'),
                        remove: {
                            componentGroups: [
                                "ha:end_crystal"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:normal_crystal"
                            ]
                        }
                    }
                ]
            },
            "ha:from_sheep": {
                add: {
                    componentGroups: [
                        "ha:normal_crystal"
                    ]
                }
            },

            "ha:crystal_explode_end": {
                add: {
                    componentGroups: [
                        "ha:end_crystal_exploding"
                    ]
                }
            },
            "minecraft:crystal_explode": {
                add: {
                    componentGroups: [
                        "crystal_exploding"
                    ]
                }
            }
        }
    }
});