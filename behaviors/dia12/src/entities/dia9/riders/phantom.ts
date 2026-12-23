import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const PhantomEntity = BPEntityTemplates.PhantomTemplate({
    remove: {
        components: [
            "minecraft:burns_in_daylight",
            "minecraft:hurt_on_condition",
            "minecraft:behavior.avoid_mob_type"
        ]
    },
    components: {
        "minecraft:behavior.nearest_attackable_target": new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            reselectTargets: true,
            mustSee: false,
            entityTypes: [
                {
                    filters: EntityFilters.isFamily('player', 'other'),
                    maxDist: 64
                }
            ]
        }),
        "minecraft:behavior.swoop_attack": new BPEntityComponents.SetBehaviorSwoopAttack({
            priority: 0,
            speedMultiplier: 1.9,
            damageReach: 0.2,
            delayRange: {
                min: 0.1,
                max: 0.25
            }
        }),
        "minecraft:behavior.circle_around_anchor": new BPEntityComponents.SetBehaviorCircleAroundAnchor({
            priority: 3,
            speedMultiplier: 1.6,
            radiusChange: 2,
            radiusAdjustmentChance: 0.02,
            heightAdjustmentChance: 0.02,
            goalRadius: 1.5,
            angleChange: 25,
            radiusRange: {
                min: 2,
                max: 10
            },
            heightOffsetRange: {
                min: -3,
                max: 3
            },
            heightAboveTargetRange: {
                min: 1,
                max: 8
            }
        })
    },
    add: {
        componentsGroups: {
            "ha:has_wither_rider": [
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
                            entityType: MinecraftEntityTypes.WitherSkeleton,
                            spawnEvent: "ha:spawned_from_phantom"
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
                        }
                    ]
                })
            ]
        },
        components: [
            new BPEntityComponents.SetBehaviorFloat({
                priority: 19,
                sinkWithPassengers: true,
                timeUnderWaterToDismountPassengers: 99999
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 3,
                        ambient: false,
                        visible: true
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:has_wither_rider"
                    ]
                }
            }
        }
    }
});