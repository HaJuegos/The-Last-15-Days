import { BPEntityComponents, createBPEntity, EntityFilters, MoLang, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const SocratesEntity = createBPEntity({
    id: "ha:socrates_npc",
    description: {
        spawnCategory: SpawnCategoryEntities.Misc,
        isExperimental: false,
        isSpawneable: true,
        isSummonable: true
    },
    componentsGroups: {
        "ha:become_npc": [
            new BPEntityComponents.SetNpc({
                npcData: {
                    skinList: []
                }
            })
        ],
        "ha:angry": [
            new BPEntityComponents.SetAngry({
                broadcastAnger: true,
                broadcastAngerWhenDying: true,
                broadcastAngerOnAttack: true,
                broadcastAngerOnBeingAttacked: true,
                broadcastRange: 10,
                calmEvent: {
                    event: "minecraft:become_calm",
                    target: "self"
                },
                broadcastFilters: EntityFilters.isLeashedTo(true, 'other'),
                broadcastTargets: [
                    "llama",
                    "trader_llama"
                ],
                duration: 5
            })
        ],
        "ha:become_skeleton": [
            new BPEntityComponents.SetTransformation({
                into: "minecraft:skeleton<minecraft:entity_spawned>",
                delay: {
                    value: 0.1
                },
                dropEquipment: true,
                dropInventory: true,
                keepOwner: true,
                keepLevel: true,
                preserveEquipment: false
            })
        ],
        "despawning": [
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "socrates",
                    "wandering_trader",
                    "wandering_trader_despawning",
                    "mob"
                ]
            })
        ],
        "ha:go_sleep": [
            new BPEntityComponents.SetBehaviorSleep({
                priority: 5,
                speedMultiplier: 0.8,
                sleepColliderHeight: 0.3,
                sleepColliderWidth: 0.3,
                sleepYOffset: 0.6,
                canSleepWhileRiding: true
            })
        ],
    },
    components: [
        new BPEntityComponents.SetEnvironmentSensor({
            triggers: [
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.isDaytime(false),
                        EntityFilters.isSleeping(false),
                    ),
                    target: "self",
                    event: "ha:sleep"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.isDaytime(true),
                        EntityFilters.isSleeping(true),
                    ),
                    target: "self",
                    event: "ha:no_sleep"
                }
            ]
        }),
        new BPEntityComponents.SetDweller({
            canFindPoi: true,
            dwellingType: "village",
            canMigrate: true,
            dwellerRole: "inhabitant",
            firstFoundingReward: 5,
            updateIntervalBase: 60,
            updateIntervalVariant: 40
        }),
        new BPEntityComponents.SetBehaviorOpenDoor({
            priority: 0,
            closeDoorAfter: true
        }),
        new BPEntityComponents.SetAnnotationOpenDoor(),
        new BPEntityComponents.SetInventory({
            containerType: "inventory",
            inventorySize: 70,
            private: false,
            canBeSiphonedFrom: false,
            restrictToOwner: true
        }),
        new BPEntityComponents.SetEquipment({
            slotDropChance: [
                {
                    slot: "slot.weapon.mainhand",
                    dropChance: -1
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorPickupItems({
            canPickupAnyItem: true,
            pickupBasedOnChance: false,
            trackTarget: true,
            goalRadius: 2,
            priority: 4,
            maxDist: 20,
            speedMultiplier: 1.15
        }),
        new BPEntityComponents.SetShareables({
            items: [
                {
                    item: "minecraft:bread",
                    storedInInventory: true,
                    surplusAmount: 6,
                    wantAmount: 3
                },
                {
                    item: "minecraft:carrot",
                    storedInInventory: true,
                    surplusAmount: 24,
                    wantAmount: 60
                },
                {
                    item: "minecraft:potato",
                    storedInInventory: true,
                    surplusAmount: 24,
                    wantAmount: 60
                },
                {
                    item: "minecraft:beetroot",
                    storedInInventory: true,
                    surplusAmount: 24,
                    wantAmount: 60
                },
                {
                    item: "minecraft:wheat_seeds",
                    pickupOnly: true,
                    storedInInventory: true,
                    surplusAmount: 64,
                    wantAmount: 64
                },
                {
                    item: "minecraft:beetroot_seeds",
                    pickupOnly: true,
                    storedInInventory: true,
                    surplusAmount: 64,
                    wantAmount: 64
                },
                {
                    item: "minecraft:torchflower_seeds",
                    pickupOnly: true,
                    storedInInventory: true,
                    surplusAmount: 64,
                    wantAmount: 64
                },
                {
                    item: "minecraft:pitcher_pod",
                    pickupOnly: true,
                    storedInInventory: true,
                    surplusAmount: 64,
                    wantAmount: 64
                },
                {
                    item: "minecraft:bone_meal",
                    storedInInventory: true,
                    surplusAmount: 64,
                    wantAmount: 64
                },
                {
                    craftInto: "minecraft:bread",
                    wantAmount: 45,
                    item: "minecraft:wheat",
                    storedInInventory: true,
                    surplusAmount: 18
                },
                {
                    item: "minecraft:netherite_sword",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_sword",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_sword",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_sword",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_sword",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:stone_sword",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:wooden_sword",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_spear",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_spear",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_spear",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_spear",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_spear",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:stone_spear",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:wooden_spear",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_helmet",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_helmet",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_helmet",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_helmet",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_helmet",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_helmet",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_helmet",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:turtle_helmet",
                    priority: 7,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:skull:0",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:skull:1",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:carved_pumpkin",
                    priority: 8,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_chestplate",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_chestplate",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_chestplate",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_chestplate",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_chestplate",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_chestplate",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_chestplate",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_leggings",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_leggings",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_leggings",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_leggings",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_leggings",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_leggings",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_leggings",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:netherite_boots",
                    priority: 0,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:diamond_boots",
                    priority: 1,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:iron_boots",
                    priority: 2,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:chainmail_boots",
                    priority: 3,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:golden_boots",
                    priority: 4,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:copper_boots",
                    priority: 5,
                    surplusAmount: 1,
                    wantAmount: 1
                },
                {
                    item: "minecraft:leather_boots",
                    priority: 6,
                    surplusAmount: 1,
                    wantAmount: 1
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorHarvestFarmBlock({
            priority: 4,
            speedMultiplier: 0.8,
            searchRange: 16,
            goalRadius: 1.5
        }),
        new BPEntityComponents.SetBehaviorShareItems({
            entityTypes: [
                {
                    filters: EntityFilters.isFamily('player', 'other')
                }
            ],
            goalRadius: 2,
            priority: 10,
            maxDist: 3,
            speedMultiplier: 0.5
        }),
        new BPEntityComponents.SetTradeTable({
            table: "trading/economy_trades/socrates_trades.json",
            displayName: "entity.ha:socrates_npc.name",
            newScreen: true
        }),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    onDamage: {
                        target: "self",
                        event: "minecraft:become_scared"
                    },
                    cause: "all",
                    dealsDamage: "yes"
                }
            ]
        }),
        new BPEntityComponents.SetOnDeath({
            target: "self",
            event: "ha:time_traveler"
        }),
        new BPEntityComponents.SetExperienceReward({
            onDeath: `${MoLang.lastHitByPlayer()} ? math.random(1, 30) : 0`
        }),
        new BPEntityComponents.SetBehaviorMoveTowardsHomeRestriction({
            speedMultiplier: 0.6,
            priority: 6
        }),
        new BPEntityComponents.SetBehaviorFloat({
            priority: 0
        }),
        new BPEntityComponents.SetBehaviorAvoidMobType({
            priority: 2,
            entityTypes: [
                {
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily('zombie', 'other'),
                        EntityFilters.isFamily('zombie_villager', 'other'),
                        EntityFilters.isFamily('zombie_pigman', 'other'),
                        EntityFilters.isFamily('illager', 'other'),
                        EntityFilters.isFamily('vex', 'other'),
                        EntityFilters.isFamily('zoglin', 'other'),
                    ),
                    walkSpeedMultiplier: 0.65,
                    sprintSpeedMultiplier: 0.65
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorLookAtPlayer({
            priority: 8,
            lookTime: {
                min: 1,
                max: 2
            }
        }),
        new BPEntityComponents.SetBehaviorLookAtTradingPlayer({
            priority: 6
        }),
        new BPEntityComponents.SetBehaviorPanic({
            priority: 1,
            speedMultiplier: 0.75
        }),
        new BPEntityComponents.SetBehaviorRandomLookAround({
            priority: 6
        }),
        new BPEntityComponents.SetBehaviorRandomStroll({
            priority: 7,
            speedMultiplier: 0.55
        }),
        new BPEntityComponents.SetBehaviorTradeInterest({
            priority: 3,
            carriedItemSwitchTime: 2,
            cooldown: 2,
            interestTime: 45,
            withinRadius: 6,
            removeItemTime: 1
        }),
        new BPEntityComponents.SetBehaviorTradeWithPlayer({
            priority: 1,
            filters: EntityFilters.noneOf(
                EntityFilters.inWater(true),
                EntityFilters.onGround(false),
                EntityFilters.isSleeping(true)
            )
        }),
        new BPEntityComponents.SetBreathable({
            suffocateTime: 0,
            totalSupply: 15
        }),
        new BPEntityComponents.SetCanClimb(),
        new BPEntityComponents.SetCollisionBox({
            height: 1.9,
            width: 0.6
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDespawn({
            filters: EntityFilters.allOf(
                EntityFilters.distanceToNearestPlayer(24, 'self', '>'),
                EntityFilters.anyOf(
                    EntityFilters.isFamily('wandering_trader_despawning'),
                    EntityFilters.hasTradeSupply(false)
                )
            )
        }),
        new BPEntityComponents.SetHealth({
            max: 20,
            value: 20
        }),
        new BPEntityComponents.SetHome({
            restrictionRadius: 16,
            restrictionType: "random_movement"
        }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava()
                }
            ]
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetMovement({
            value: 0.5
        }),
        new BPEntityComponents.SetMovementBasic(),
        new BPEntityComponents.SetNameable({
            allowNameTagRenaming: false,
            alwaysShow: true
        }),
        new BPEntityComponents.SetNavigationWalk({
            avoidWater: true,
            usingDoorAnnotation: true,
            canOpenDoors: true,
            canPassDoors: true,
            canPathOverWater: true
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetSpawnEntity({
            entities: [
                {
                    minWaitTime: 0,
                    maxWaitTime: 0,
                    numToSpawn: 2,
                    singleUse: true,
                    shouldLeash: true,
                    spawnEntity: "trader_llama",
                    spawnEvent: "minecraft:from_wandering_trader"
                }
            ]
        }),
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
        }),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "socrates",
                "wandering_trader",
                "mob"
            ]
        })
    ],
    events: {
        "minecraft:entity_spawned": {},
        "ha:set_npc_mode": {
            add: {
                componentGroups: [
                    "ha:become_npc"
                ]
            }
        },
        "ha:remove_npc_mode": {
            "remove": {
                componentGroups: [
                    "ha:become_npc"
                ]
            }
        },
        "ha:sleep": {
            add: {
                componentGroups: [
                    "ha:go_sleep"
                ]
            }
        },
        "ha:no_sleep": {
            "remove": {
                componentGroups: [
                    "ha:go_sleep"
                ]
            }
        },
        "minecraft:become_calm": {
            "remove": {
                componentGroups: [
                    "ha:angry"
                ]
            }
        },
        "minecraft:become_scared": {
            add: {
                componentGroups: [
                    "ha:angry"
                ]
            }
        },
        "minecraft:start_despawn": {
            add: {
                componentGroups: [
                    "despawning"
                ]
            }
        },
        "ha:time_traveler": {
            add: {
                componentGroups: [
                    "ha:become_skeleton"
                ]
            }
        }
    }
});