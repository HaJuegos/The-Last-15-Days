import { MinecraftBlockTypes, MinecraftEntityTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

/**
 * Lista de bloques ignorados que no rompe la oveja.
 * @type {Set<MinecraftBlockTypes>}
 */
const excludeBlocks: Set<MinecraftBlockTypes> = new Set([
    MinecraftBlockTypes.Bedrock,
    MinecraftBlockTypes.CommandBlock,
    MinecraftBlockTypes.ChainCommandBlock,
    MinecraftBlockTypes.RepeatingCommandBlock,
    MinecraftBlockTypes.Barrier,
    MinecraftBlockTypes.Air
]);

export const SheepEntity = BPEntityTemplates.SheepTemplate({
    clearAllData: true,
    properties: {
        "ha:become_new": {
            clientSync: true,
            default: false,
            type: "bool"
        },
        "ha:custom_variant": {
            clientSync: true,
            type: "enum",
            default: "normal",
            values: ["normal", "iron"]
        }
    },
    add: {
        componentsGroups: {
            "ha:set_persist": [
                new BPEntityComponents.SetPersistent()
            ],
            "ha:is_baby": [
                new BPEntityComponents.SetColor({
                    value: 15
                }),
                new BPEntityComponents.SetIsBaby(),
                new BPEntityComponents.SetScale({
                    value: 0.5
                }),
                new BPEntityComponents.SetOnDeath({
                    event: "ha:on_death",
                    target: "self"
                }),
                new BPEntityComponents.SetMovement({
                    value: 0.25
                }),
                new BPEntityComponents.SetNavigationWalk({
                    canPathOverWater: true,
                    avoidWater: true
                }),
                new BPEntityComponents.SetMovementBasic(),
                new BPEntityComponents.SetJumpStatic(),
                new BPEntityComponents.SetBehaviorNearestPrioritizedAttackableTarget({
                    priority: 3,
                    mustSee: false,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            priority: 1,
                            filters: EntityFilters.isFamily('cow', 'other'),
                            maxDist: 30
                        },
                        {
                            priority: 0,
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other'),
                            ),
                            maxDist: 40
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorRandomStroll({
                    priority: 0,
                    speedMultiplier: 0.8
                }),
                new BPEntityComponents.SetPhysics(),
            ],
            "ha:iron_sheep": [
                new BPEntityComponents.SetOnDeath({
                    "event": "ha:on_death_iron",
                    "target": "self"
                }),
                new BPEntityComponents.SetSkinId({
                    value: 1
                }),
                new BPEntityComponents.SetHealth({
                    value: 200,
                    max: 200,
                }),
                new BPEntityComponents.SetMovement({
                    value: 0.1
                }),
                new BPEntityComponents.SetFlyingSpeed({
                    value: 0.2
                }),
                new BPEntityComponents.SetCanFly(),
                new BPEntityComponents.SetJumpStatic(),
                new BPEntityComponents.SetMovementHover(),
                new BPEntityComponents.SetNavigationHover({
                    avoidDamageBlocks: true,
                    avoidPortals: false,
                    avoidWater: true,
                    canJump: true,
                    canPathFromAir: true,
                    canPathOverLava: false,
                    canPathOverWater: true,
                    canWalk: true
                }),
                new BPEntityComponents.SetBehaviorRandomStroll({
                    priority: 5
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 3,
                    mustSee: false,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other'),
                            ),
                            maxDist: 40
                        }
                    ]
                }),
                new BPEntityComponents.SetPhysics({
                    hasGravity: false
                }),
            ],
            "ha:become_new": [
                new BPEntityComponents.SetTransformation({
                    into: `${MinecraftEntityTypes.Sheep}<minecraft:entity_spawned>`,
                    delay: {
                        value: 0.1
                    }
                }),
                new BPEntityComponents.SetInstantDespawn()
            ]
        },
        components: [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.boolProperty('ha:become_new', false),
                        event: "ha:recover_data",
                        target: "self"
                    }
                ]
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.isFamily('cow', 'damager'),
                            event: "ha:become_iron",
                            target: "self"
                        },
                        cause: "all",
                        dealsDamage: "yes",
                        damageModifier: 0
                    }
                ]
            }),
            new BPEntityComponents.SetKnockbackResistance({
                value: 9999
            }),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "speed",
                        amplifier: 1,
                        duration: "infinite",
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetInventory({
                containerType: "inventory",
                inventorySize: 30,
                restrictToOwner: true,
                canBeSiphonedFrom: false
            }),
            new BPEntityComponents.SetAttack({
                damage: 10
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                horizontalReach: 1.2,
                cooldownTime: 0.5,
                meleeFov: 360,
                trackTarget: true,
                speedMultiplier: 1.35
            }),
            new BPEntityComponents.SetBehaviorPickupItems({
                priority: 1,
                canPickupAnyItem: true,
                goalRadius: 1,
                maxDist: 50,
                pickupBasedOnChance: false,
                cooldownAfterBeingAttacked: -1,
                speedMultiplier: 2
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true
            }),
            new BPEntityComponents.SetIsHiddenWhenInvisible(),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "sheep",
                    "mob"
                ]
            }),
            new BPEntityComponents.SetBreathable({
                totalSupply: 15,
                suffocateTime: 0
            }),
            new BPEntityComponents.SetCollisionBox({
                width: 0.9,
                height: 1.3
            }),
            new BPEntityComponents.SetNameable(),
            new BPEntityComponents.SetHealth({
                value: 20,
                max: 20
            }),
            new BPEntityComponents.SetHurtOnCondition({
                damageConditions: [
                    {
                        filters: EntityFilters.inLava(),
                        cause: "lava",
                        damagePerTick: 4
                    }
                ]
            }),
            new BPEntityComponents.SetCanClimb(),
            new BPEntityComponents.SetLeashable(),
            new BPEntityComponents.SetBalloonable({
                mass: 0.75
            }),
            new BPEntityComponents.SetDespawn({
                despawnFromDistance: {}
            }),
            new BPEntityComponents.SetBehaviorFloat({
                priority: 4
            }),
            new BPEntityComponents.SetBehaviorMountPathing({
                priority: 5,
                speedMultiplier: 1.5,
                targetDist: 0,
                trackTarget: true
            }),
            new BPEntityComponents.SetBehaviorTempt({
                priority: 6,
                speedMultiplier: 1.25,
                items: [
                    MinecraftItemTypes.Wheat
                ]
            }),
            new BPEntityComponents.SetBehaviorFollowParent({
                priority: 7,
                speedMultiplier: 1.1
            }),
            new BPEntityComponents.SetBehaviorEatBlock({
                priority: 8,
                successChance: "query.is_baby ? 0.02 : 0.001",
                timeUntilEat: 1.8,
                eatAndReplaceBlockPairs: [
                    {
                        eatBlock: "grass",
                        replaceBlock: "dirt"
                    },
                    {
                        eatBlock: "tallgrass",
                        replaceBlock: "air"
                    },
                    {
                        eatBlock: "short_dry_grass",
                        replaceBlock: "air"
                    },
                    {
                        eatBlock: "tall_dry_grass",
                        replaceBlock: "air"
                    }
                ],
                onEat: {
                    event: "minecraft:on_eat_block",
                    target: "self"
                }
            }),
            new BPEntityComponents.SetBehaviorLookAtPlayer({
                priority: 10,
                lookDistance: 6.0,
                probability: 0.02
            }),
            new BPEntityComponents.SetBehaviorRandomLookAround({
                priority: 11
            }),
            new BPEntityComponents.SetPhysics(),
            new BPEntityComponents.SetPushableByBlock(),
            new BPEntityComponents.SetPushableByEntity(),
            new BPEntityComponents.SetConditionalBandwidthOptimization(),
            new BPEntityComponents.SetBreakBlocks({
                breakableBlocks: Object.values(MinecraftBlockTypes).filter((b) => {
                    return !excludeBlocks.has(b);
                })
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                setProperty: {
                    "ha:become_new": true
                },
                add: {
                    componentGroups: [
                        "ha:is_baby"
                    ]
                }
            },
            "ha:spawned_from_end": {
                trigger: "ha:become_iron",
                add: {
                    componentGroups: [
                        "ha:set_persist"
                    ]
                }
            },
            "ha:become_iron": {
                setProperty: {
                    "ha:custom_variant": "iron"
                },
                resetTarget: {},
                playSound: {
                    sound: "armor.equip_chain"
                },
                remove: {
                    componentGroups: [
                        "ha:is_baby"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:iron_sheep"
                    ]
                }
            },
            "ha:on_death": {
                queueCommand: {
                    command: [
                        "summon tnt ~~~"
                    ]
                }
            },
            "ha:on_death_iron": {
                queueCommand: {
                    command: [
                        "summon ender_crystal ~~~"
                    ]
                }
            },
            "ha:recover_data": {
                add: {
                    componentGroups: [
                        "ha:become_new"
                    ]
                }
            },
        }
    }
});