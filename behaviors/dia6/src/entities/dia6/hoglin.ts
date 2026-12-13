import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const HoglinEntity = BPEntityTemplates.HoglinTemplate({
    properties: {
        "ha:is_new_ver": {
            default: false,
            clientSync: true,
            type: "bool"
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:hoglin_adult": [
                "minecraft:attack",
                "minecraft:behavior.melee_box_attack",
                "minecraft:behavior.hurt_by_target",
                "minecraft:group_size"
            ],
            "minecraft:hoglin_baby": [
                "minecraft:attack",
                "minecraft:behavior.melee_box_attack",
                "minecraft:behavior.panic"
            ]
        },
        components: [
            "minecraft:behavior.nearest_attackable_target",
            "minecraft:hurt_on_condition",
            "minecraft:experience_reward",
            "minecraft:health",
            "minecraft:navigation.walk",
        ]
    },
    componentsGroups: {
        attack_cooldown: {
            "minecraft:attack_cooldown": new BPEntityComponents.SetAttackCooldown({
                attackCooldownTime: [0, 0.1],
                attackCooldownCompleteEvent: {
                    event: "attack_cooldown_complete_event",
                    target: "self"
                }
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:become_new": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            singleUse: true,
                            shouldLeash: false,
                            spawnEntity: MinecraftEntityTypes.Hoglin,
                            spawnEvent: "minecraft:entity_spawned"
                        }
                    ]
                }),
                new BPEntityComponents.SetInstantDespawn()
            ]
        },
        components: [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.boolProperty('ha:new_hoglin', false),
                        target: "self",
                        event: "ha:become_new"
                    }
                ]
            }),
            new BPEntityComponents.SetOnDeath({
                event: "ha:drop_chance",
                target: "self"
            }),
            new BPEntityComponents.SetFollowRange({
                value: 50
            }),
            new BPEntityComponents.SetLavaMovement({
                value: 0.2
            }),
            new BPEntityComponents.SetFloatsInLiquid(),
            new BPEntityComponents.SetBehaviorRiseToLiquidLevel({
                priority: 8,
                liquidYOffset: 0.01,
                riseDelta: 0.1,
                sinkDelta: 0.1
            }),
            new BPEntityComponents.SetSkinId({
                value: 1
            }),
            new BPEntityComponents.SetReflectProjectiles({
                reflectedProjectiles: [
                    "xp_bottle",
                    "thrown_trident",
                    "shulker_bullet",
                    "dragon_fireball",
                    "arrow",
                    "snowball",
                    "egg",
                    "fireball",
                    "splash_potion",
                    "ender_pearl",
                    "wither_skull",
                    "wither_skull_dangerous",
                    "small_fireball",
                    "lingering_potion",
                    "llama_spit",
                    "fireworks_rocket",
                    "fishing_hook",
                    "wind_charge_projectile",
                    "breeze_wind_charge_projectile",
                    "ha:dynamite",
                    "ha:slime_pearl",
                    "ha:soul_fireball"
                ],
                reflectionSound: "reflect",
                azimuthAngle: "Math.random(-360, 360)",
                elevationAngle: "Math.random(-360, 360)",
                reflectionScale: "0.85"
            }),
            new BPEntityComponents.SetHealth({
                value: 50,
                max: 50,
            }),
            new BPEntityComponents.SetExperienceReward({
                onBred: "Math.Random(1,7)",
                onDeath: "q.last_hit_by_player ? 100 : 0"
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.noneOf(
                                EntityFilters.hasDamage('attack'),
                            )
                        },
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetAttack({
                damage: {
                    min: 9,
                    max: 15,
                }
            }),
            new BPEntityComponents.SetBehaviorMeleeAttack({
                priority: 0,
                canSpreadOnFire: true,
                cooldownTime: 1.15,
                reachMultiplier: 3,
                meleeFov: 360,
                requireCompletePath: true,
                trackTarget: false
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                entityTypes: {
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily('hoglin', 'other')
                    )
                }
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                reselectTargets: true,
                mustSee: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 30
                    }
                ]
            }),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 3,
                        ambient: false,
                        visible: true
                    },
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 0,
                        ambient: false,
                        visible: true
                    },
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 2,
                        ambient: false,
                        visible: true
                    }
                ]
            }),
            new BPEntityComponents.SetNavigationWalk({
                canPathOverWater: true,
                canWalkInLava: true,
                canPathOverLava: true,
                avoidWater: false,
                avoidDamageBlocks: false
            }),
            new BPEntityComponents.SetBehaviorFloat({
                priority: 9,
                sinkWithPassengers: true
            })
        ],
        events: {
            "ha:become_new": {
                add: {
                    componentGroups: [
                        "ha:become_new"
                    ]
                }
            },

            "ha:drop_chance": {
                randomize: [
                    {
                        weight: 75
                    },
                    {
                        weight: 25,
                        queueCommand: {
                            command: [
                                "structure load ha:hoglin_sword ~ ~1 ~"
                            ]
                        }
                    }
                ]
            },

            "minecraft:entity_spawned": {
                setProperty: {
                    "ha:new_hoglin": true
                }
            },
            "minecraft:entity_born": {
                setProperty: {
                    "ha:new_hoglin": true
                }
            },
            "minecraft:ageable_grow_up": {
                setProperty: {
                    "ha:new_hoglin": true
                }
            }
        }
    }
});