import { BPEntityComponents } from "simplified-mojang-jsons";
import { EntityExtraData } from "../../../../../../utils/types/ExplosiveMobsGenerator";

export const oldWanderingData: EntityExtraData = {
    remove: {
        components: [
            "minecraft:timer"
        ]
    },
    add: {
        componentsGroups: {
            "ha:timer_despawn": [
                new BPEntityComponents.SetTimer({
                    looping: false,
                    randomTimeChoices: [
                        {
                            value: 2400,
                            weight: 50
                        },
                        {
                            value: 3600,
                            weight: 50
                        }
                    ],
                    timeDownEvent: {
                        event: "minecraft:start_despawn",
                        target: "self"
                    }
                })
            ],
            "ha:become_socrates": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            singleUse: true,
                            shouldLeash: false,
                            spawnEntity: "ha:socrates_npc",
                            spawnEvent: "minecraft:entity_spawned"
                        }
                    ]
                }),
                new BPEntityComponents.SetInstantDespawn({
                    removeChildEntities: true
                })
            ]
        },
        components: [
            new BPEntityComponents.SetTimer({
                time: {
                    min: 1,
                    max: 1,
                },
                looping: false,
                timeDownEvent: {
                    event: "minecraft:entity_spawned",
                    target: "self"
                }
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        add: {
                            componentGroups: [
                                "ha:timer_despawn"
                            ]
                        }
                    },
                    {
                        randomize: [
                            {
                                weight: 20,
                                add: {
                                    componentGroups: [
                                        "ha:become_socrates"
                                    ]
                                }
                            },
                            {
                                weight: 80
                            }
                        ]
                    }
                ]
            },
        }
    }
};