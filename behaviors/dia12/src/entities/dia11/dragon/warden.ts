import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const WardenEntity = BPEntityTemplates.WardenTemplate({
    add: {
        componentsGroups: {
            "ha:from_dragon": [
                new BPEntityComponents.SetFollowRange({
                    value: 9999
                }),
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.hasTarget(false),
                                EntityFilters.allOf(
                                    EntityFilters.hasTarget(true),
                                    EntityFilters.isFamily('player', 'target', 'not'),
                                ),
                            ),
                            event: "ha:set_random_target_ply",
                            target: "self"
                        }
                    ]
                }),
                new BPEntityComponents.SetPersistent(),
                new BPEntityComponents.SetTickWorld({
                    neverDespawn: true,
                    radius: 4
                }),
                new BPEntityComponents.SetHealth({
                    value: 100,
                    max: 100,
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetScale({
                    value: 0.75
                }),
                new BPEntityComponents.SetAttack({
                    damage: 10
                }),
                new BPEntityComponents.SetMobEffect({
                    cooldownTime: 6,
                    effectRange: 20,
                    effectTime: 13,
                    entityFilter: EntityFilters.isFamily('memo', 'other'),
                    mobEffect: "darkness",
                }),
                new BPEntityComponents.SetBehaviorSonicBoom({
                    priority: 3,
                    duration: 2.75,
                    speedMultiplier: 1.2,
                    attackDamage: 5,
                    attackCooldown: 1.5,
                    knockbackVerticalStrength: 3,
                    knockbackHorizontalStrength: 3,
                    knockbackHeightCap: 0.5,
                    attackSound: "sonic_boom",
                    chargeSound: "sonic_charge",
                    attackRangeVertical: 150,
                    attackRangeHorizontal: 150,
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    hurtOwner: true,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('dragon', 'other')
                        )
                    }
                })
            ],

            "ha:natural_spawned": [
                new BPEntityComponents.SetDespawn({
                    despawnFromDistance: {},
                    despawnFromInactivity: true,
                    removeChildEntities: true
                })
            ]
        },
        events: {
            "ha:set_random_target_ply": {
                queueCommand: {
                    command: [
                        "damage @s 0 entity_attack entity @r[r=1000,tag=inSurvival,c=1]"
                    ]
                }
            },
            "ha:spawn_from_dragon": {
                add: {
                    componentGroups: [
                        "emerging",
                        "ha:from_dragon"
                    ]
                }
            },

            "ha:spawned_natural": {
                add: {
                    componentGroups: [
                        "emerging",
                        "ha:natural_spawned"
                    ]
                }
            }
        }
    }
});