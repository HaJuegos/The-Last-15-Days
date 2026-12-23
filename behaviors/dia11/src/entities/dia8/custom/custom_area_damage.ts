import { BPEntityComponents, createBPEntity, EntityFilters, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const CustomAreaDamage = createBPEntity({
    id: "ha:custom_damage_area",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        isExperimental: false,
        isSpawneable: false,
        isSummonable: true
    },
    componentsGroups: {
        "ha:remove": [
            new BPEntityComponents.SetInstantDespawn()
        ],

        "ha:radioactive_variant": [
            new BPEntityComponents.SetAreaAttack({
                damagePerTick: 4,
                damageRange: 5,
                cause: "magic",
                damageCooldown: 0.45,
                entityFilter: EntityFilters.noneOf(
                    EntityFilters.isFamily('creeper', 'other')
                )
            }),
            new BPEntityComponents.SetMobEffect({
                ambient: true,
                cooldownTime: 1,
                effectRange: 5,
                effectTime: 120,
                mobEffect: "fatal_poison",
                entityFilter: EntityFilters.noneOf(
                    EntityFilters.isFamily('creeper', 'other')
                )
            })
        ],
        "ha:debuff_variant": [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.hasTag("effects"),
                        event: "ha:debuff_effects",
                        target: "self"
                    }
                ]
            })
        ],
        "ha:timer_despawn": [
            new BPEntityComponents.SetTimer({
                time: {
                    min: 10,
                    max: 10
                },
                looping: false,
                timeDownEvent: {
                    event: "ha:despawn",
                    target: "self"
                }
            })
        ]
    },
    components: [
        new BPEntityComponents.SetCannotBeAttacked(),
        new BPEntityComponents.SetCollisionBox({
            height: 0.5,
            width: 0.5,
        }),
        new BPEntityComponents.SetPhysics({
            hasCollision: false,
            hasGravity: false
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    cause: "all",
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetDimensionBound(),
        new BPEntityComponents.SetTransient(),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "area_cloud",
                "inanimate",
                "mob"
            ]
        }),
    ],
    events: {
        "minecraft:entity_spawned": {
            add: {
                componentGroups: [
                    "ha:timer_despawn"
                ]
            }
        },
        "ha:spawned_by_radioactive": {
            trigger: "minecraft:entity_spawned",
            queueCommand: {
                command: [
                    "particle ha:cloud_radioactive ~~0.75~"
                ]
            },
            add: {
                componentGroups: [
                    "ha:radioactive_variant"
                ]
            }
        },
        "ha:spawned_by_debuff": {
            trigger: "minecraft:entity_spawned",
            queueCommand: {
                command: [
                    "particle ha:cloud_debuff ~~0.75~",
                    "tag @s add effects"
                ]
            },
            add: {
                componentGroups: [
                    "ha:debuff_variant"
                ]
            }
        },
        "ha:debuff_effects": {
            queueCommand: {
                command: [
                    "function mobs/debuff_effects"
                ]
            }
        },
        "ha:despawn": {
            add: {
                componentGroups: [
                    "ha:remove"
                ]
            }
        }
    }
});