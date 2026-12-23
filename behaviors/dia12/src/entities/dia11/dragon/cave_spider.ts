import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const CaveSpiderEntity = BPEntityTemplates.CaveSpiderTemplate({
    properties: {
        "ha:special_jockey": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    remove: {
        events: {
            "minecraft:entity_spawned": true
        }
    },
    add: {
        componentsGroups: {
            "ha:no_damage_fall": [
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.hasDamage('fall'),
                                target: "self",
                                event: "ha:remove_inmune_fall"
                            },
                            cause: "all",
                            dealsDamage: "no"
                        }
                    ]
                })
            ],
            "ha:spider_zombie_jockey_end": [
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 0,
                    canSpreadOnFire: true,
                    cooldownTime: 3.5,
                    meleeFov: 360,
                    minPathTime: 0.1,
                    maxPathTime: 0.1,
                    requireCompletePath: true,
                    reachMultiplier: 3,
                    trackTarget: true,
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    mustSee: false,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 40
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('dragon', 'other')
                        )
                    }
                }),
                new BPEntityComponents.SetPersistent(),
                new BPEntityComponents.SetTypeFamily({
                    family: [
                        "zombie_jockey",
                        "cavespider",
                        "monster",
                        "arthropod",
                        "mob"
                    ]
                }),
                new BPEntityComponents.SetBehaviorMountPathing({
                    priority: 3,
                    speedMultiplier: 1.25,
                    targetDist: 0,
                    trackTarget: true
                }),
                new BPEntityComponents.SetRideable({
                    familyTypes: ["baby_undead"],
                    seatCount: 1,
                    seats: [
                        {
                            position: [0.0, 0.325, 0.0]
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorFloat({
                    priority: 4,
                    timeUnderWaterToDismountPassengers: 9999,
                    sinkWithPassengers: true
                }),
                new BPEntityComponents.SetAddRider({
                    riders: [
                        {
                            entityType: MinecraftEntityTypes.Zombie,
                            spawnEvent: "ha:jockey_cave_spider_end"
                        }
                    ]
                })
            ],
        },
        components: [
            new BPEntityComponents.SetAddRider({
                riders: [
                    {
                        entityType: MinecraftEntityTypes.Zombie,
                        spawnEvent: "ha:from_cavespider"
                    }
                ]
            }),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 2,
                        ambient: false,
                        visible: true,
                    },
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 1,
                        ambient: false,
                        visible: true,
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                setProperty: {
                    "ha:special_jockey": true
                },
                add: {
                    componentGroups: [
                        "minecraft:spider_neutral"
                    ]
                }
            },
            "ha:from_end": {
                add: {
                    componentGroups: [
                        "ha:no_damage_fall",
                        "ha:spider_zombie_jockey_end",
                        "minecraft:spider_poison_hard"
                    ]
                }
            },

            "ha:remove_inmune_fall": {
                remove: {
                    componentGroups: [
                        "ha:no_damage_fall"
                    ]
                }
            }
        }
    }
});