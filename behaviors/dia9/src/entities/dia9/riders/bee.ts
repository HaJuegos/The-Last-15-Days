import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const BeeEntity = BPEntityTemplates.BeeTemplate({
    remove: {
        componentsGroups: {
            track_attacker: [],
            angry_bee: [
                "minecraft:behavior.melee_box_attack"
            ],
            escape_fire: [],
            countdown_to_perish: [
                "minecraft:behavior.panic",
                "minecraft:timer",
            ],
            perish: [],
            take_nearest_target: [
                "minecraft:behavior.nearest_attackable_target"
            ]
        },
        events: {
            "countdown_to_perish_event": true,
            "stop_panicking_after_fire": true,
            "perish_event": true,
        }
    },
    components: {
        "minecraft:behavior.float": new BPEntityComponents.SetBehaviorFloat({
            priority: 19,
            sinkWithPassengers: true,
            timeUnderWaterToDismountPassengers: 99999
        })
    },
    add: {
        componentsGroups: {
            "ha:can_despawn": [
                new BPEntityComponents.SetDespawn({
                    despawnFromDistance: {}
                })
            ],

            "ha:has_rider_skeleton": [
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    entityTypes: [
                        {
                            filters: EntityFilters.noneOf(
                                EntityFilters.isFamily('skeleton', 'other'),
                                EntityFilters.isFamily('bee', 'other'),
                            )
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorMountPathing({
                    priority: 2,
                    speedMultiplier: 1.25,
                    targetDist: 0,
                    trackTarget: true
                }),
                new BPEntityComponents.SetRideable({
                    controllingSeat: 1,
                    seatCount: 1,
                    familyTypes: ["skeleton", "wither"],
                    seats: [
                        {
                            minRiderCount: 1,
                            maxRiderCount: 1,
                            lockRiderRotation: 0,
                            position: [0, 0.355, 0]
                        }
                    ]
                }),
                new BPEntityComponents.SetAddRider({
                    riders: [
                        {
                            entityType: MinecraftEntityTypes.Skeleton,
                            spawnEvent: "ha:spawned_from_bee"
                        }
                    ]
                }),
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.isFamily('skeleton', 'other')
                            },
                            dealsDamage: "no"
                        },
                        {
                            cause: "fall",
                            dealsDamage: "no"
                        },
                        {
                            onDamage: {
                                filters: EntityFilters.isBlock('minecraft:sweet_berry_bush', 'block')
                            },
                            dealsDamage: "no"
                        }
                    ]
                })
            ]
        },
        components: [
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                speedMultiplier: 3,
                canSpreadOnFire: true,
                horizontalReach: 2,
                meleeFov: 360,
                trackTarget: true
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                            EntityFilters.isFamily('irongolem', 'other')
                        ),
                        maxDist: 20
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:has_rider_skeleton"
                    ]
                }
            },
            "ha:natural_entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:has_rider_skeleton",
                        "ha:can_despawn"
                    ]
                }
            }
        }
    }
});