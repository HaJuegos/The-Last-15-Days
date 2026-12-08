import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const EndermiteEntity = BPEntityTemplates.EndermiteTemplate({
    remove: {
        components: [
            "minecraft:hurt_on_condition",
            "minecraft:behavior.nearest_attackable_target"
        ]
    },
    components: {
        "minecraft:attack": new BPEntityComponents.SetAttack({
            damage: 20
        }),
        "minecraft:health": new BPEntityComponents.SetHealth({
            value: 120,
            max: 120
        }),
        "minecraft:behavior.melee_box_attack": new BPEntityComponents.SetBehaviorMeleeBoxAttack({
            priority: 0,
            canSpreadOnFire: true,
            cooldownTime: 0.75,
            horizontalReach: 2,
            meleeFov: 360,
            speedMultiplier: 1.15,
            trackTarget: true,
            requireCompletePath: true
        }),
    },
    add: {
        componentsGroups: {
            "minecraft:silverfish_angry": [
                new BPEntityComponents.SetAngry({
                    broadcastAnger: true,
                    broadcastAngerWhenDying: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    broadcastTargets: ["silverfish", "endermite"],
                    broadcastRange: 20,
                    duration: 40,
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('silverfish', 'other'),
                        EntityFilters.isFamily('endermite', 'other'),
                    ),
                    calmEvent: {
                        event: "minecraft:on_calm",
                        target: "self"
                    }
                })
            ],
            "minecraft:silverfish_calm": [
                new BPEntityComponents.SetOnTargetAcquired({
                    event: "minecraft:become_angry",
                    target: "self"
                })
            ],
        },
        components: [
            new BPEntityComponents.SetBehaviorNearestPrioritizedAttackableTarget({
                priority: 2,
                reselectTargets: true,
                mustSee: false,
                entityTypes: [
                    {
                        priority: 0,
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                        ),
                        maxDist: 64
                    },
                    {
                        priority: 1,
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('enderman', 'other')
                        ),
                        cooldown: 10,
                        maxDist: 15
                    }
                ]
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetGroupSize({
                radius: 100,
                filters: EntityFilters.anyOf(
                    EntityFilters.isFamily('silverfish', 'other'),
                    EntityFilters.isFamily('endermite', 'other')
                )
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1
            })
        ],
        events: {
            "minecraft:become_angry": {
                add: {
                    componentGroups: [
                        "minecraft:silverfish_angry"
                    ]
                },
                remove: {
                    componentGroups: [
                        "minecraft:silverfish_calm"
                    ]
                }
            },
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "minecraft:silverfish_calm"
                    ]
                }
            },
            "minecraft:on_calm": {
                add: {
                    componentGroups: [
                        "minecraft:silverfish_calm"
                    ]
                },
                remove: {
                    componentGroups: [
                        "minecraft:silverfish_angry"
                    ]
                }
            }
        }
    }
});