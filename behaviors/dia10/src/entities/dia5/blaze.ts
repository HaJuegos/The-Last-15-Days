import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const BlazeEntity = BPEntityTemplates.BlazeTemplate({
    components: {
        "minecraft:behavior.hurt_by_target": new BPEntityComponents.SetBehaviorHurtByTarget({
            priority: 1,
            entityTypes: {
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('blaze', 'other')
                )
            }
        }),
        "minecraft:behavior.nearest_attackable_target": new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            mustSee: true,
            reselectTargets: true,
            entityTypes: {
                filters: EntityFilters.anyOf(
                    EntityFilters.isFamily('player', 'other'),
                    EntityFilters.isFamily('irongolem', 'other'),
                    EntityFilters.isFamily('snowgolem', 'other'),
                ),
                maxDist: 60
            }
        })
    },
    add: {
        componentsGroups: {
            "ha:from_minion": [
                new BPEntityComponents.SetGroupSize({
                    radius: 40,
                    filters: EntityFilters.isFamily('blaze', 'other')
                }),
                new BPEntityComponents.SetLoot({
                    table: "loot_tables/empty.json"
                }),
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.anyOf(
                                    EntityFilters.isFamily('blaze', 'other'),
                                    EntityFilters.isFamily('blaze', 'damager'),
                                )
                            },
                            cause: "all",
                            dealsDamage: "no"
                        },
                        {
                            cause: "fall",
                            dealsDamage: "no"
                        }
                    ]
                }),
            ],
            "ha:convert_to_lord": [
                new BPEntityComponents.SetTransformation({
                    into: "ha:lord_blaze<minecraft:entity_spawned>",
                    delay: {
                        value: 0.1
                    }
                })
            ],
            "ha:angry_mode": [
                new BPEntityComponents.SetAngry({
                    broadcastAnger: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    broadcastAngerWhenDying: true,
                    broadcastRange: 64,
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('blaze', 'other')
                    ),
                    broadcastTargets: ["blaze"],
                    duration: 40,
                    calmEvent: {
                        event: "ha:chill_mode",
                        target: "self"
                    }
                })
            ]
        },
        components: [
            new BPEntityComponents.SetOnTargetAcquired({
                event: "ha:angry_mode",
                target: "self"
            }),
            new BPEntityComponents.SetOnTargetEscape({
                event: "ha:chill_mode",
                target: "self"
            }),
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:convert_to_lord"
                    ]
                }
            },
            "ha:spawned_minion_lord": {
                queueCommand: {
                    command: [
                        "particle minecraft:trial_spawner_detection ~ ~0.5 ~",
                        "playsound trial_spawner.spawn_mob @a ~ ~0.5 ~"
                    ]
                },
                add: {
                    componentGroups: [
                        "mode_switcher",
                        "ha:from_minion",
                    ]
                }
            },
            "ha:angry_mode": {
                add: {
                    componentGroups: [
                        "ha:angry_mode"
                    ]
                }
            },
            "ha:chill_mode": {
                remove: {
                    componentGroups: [
                        "ha:angry_mode"
                    ]
                }
            }
        }
    }
});