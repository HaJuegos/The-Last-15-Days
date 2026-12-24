import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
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

export const PiglinBruteEntity = BPEntityTemplates.PiglinBruteTemplate({
    clearAllData: true,
    properties: {
        "ha:is_new_brute": {
            clientSync: true,
            type: "bool",
            default: false
        }
    },
    animations: {
        "critic_sensor": {
            idAnimation: "controller.animation.brute_sensors.critic"
        }
    },
    add: {
        componentsGroups: {
            "ha:adult_mode": [
                new BPEntityComponents.SetRideable({
                    familyTypes: ["baby_piglin"],
                    pullInEntities: true,
                    seatCount: 5,
                    seats: [
                        {
                            lockRiderRotation: 0,
                            position: [0, 1.18, -0.4]
                        },
                        {
                            lockRiderRotation: 0,
                            position: [0, 2, -0.4]
                        },
                        {
                            lockRiderRotation: 0,
                            position: [0, 3, -0.4]
                        },
                        {
                            lockRiderRotation: 0,
                            position: [0, 4, -0.4]
                        },
                        {
                            lockRiderRotation: 0,
                            position: [0, 5, -0.4]
                        }
                    ]
                })
            ],
            "ha:baby_mode": [
                new BPEntityComponents.SetIsBaby(),
                new BPEntityComponents.SetScale({ value: 0.5 }),
                new BPEntityComponents.SetCollisionBox({ height: 1.96, width: 0.98 }),
                new BPEntityComponents.SetMovement({ value: 0.42 }),
                new BPEntityComponents.SetTypeFamily({
                    family: [
                        "piglin",
                        "baby_piglin",
                        "baby_piglin_brute",
                        "piglin_brute",
                        "monster"
                    ]
                }),
                new BPEntityComponents.SetBehaviorFindMount({
                    priority: 1,
                    withinRadius: 16,
                    startDelay: 15,
                    maxFailedAttempts: 20
                })
            ],
            "ha:replace_piglin": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            shouldLeash: false,
                            singleUse: true,
                            spawnEntity: "minecraft:piglin_brute",
                            spawnEvent: "minecraft:entity_spawned"
                        }
                    ]
                }),
                new BPEntityComponents.SetInstantDespawn()
            ],
            "ha:initial_comps": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        }
                    ]
                }),
                new BPEntityComponents.SetOnTargetAcquired({
                    filters: EntityFilters.noneOf(
                        EntityFilters.allOf(
                            EntityFilters.isFamily("baby_piglin"),
                            EntityFilters.isRiding()
                        )
                    ),
                    target: "self",
                    event: "ha:start_pearl_mode"
                })
            ],
            "ha:angry_mode": [
                new BPEntityComponents.SetAngry({
                    broadcastAnger: true,
                    broadcastAngerOnAttack: true,
                    broadcastAngerOnBeingAttacked: true,
                    broadcastAngerWhenDying: true,
                    broadcastRange: 100,
                    duration: 230,
                    broadcastTargets: ["piglin"],
                    angrySoundId: "angry",
                    filters: EntityFilters.noneOf(
                        EntityFilters.isFamily("piglin", "other")
                    ),
                    soundInterval: {
                        rangeMax: 5,
                        rangeMin: 2
                    }
                })
            ],
            "ha:pearl_sensors": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.targetDistance(5, "self", "<="),
                            target: "self",
                            event: "ha:start_melee_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.targetDistance(6, "self", ">"),
                                EntityFilters.targetDistance(10, "self", "<")
                            ),
                            target: "self",
                            event: "ha:start_ranged_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.isUnderground(true, "target"),
                                EntityFilters.randomChance(150),
                                EntityFilters.isMoving(false, "target"),
                                EntityFilters.inLava(false),
                                EntityFilters.hasTag("mining_mode", "self", "!=")
                            ),
                            target: "self",
                            event: "ha:start_mining"
                        }
                    ]
                })
            ],
            "ha:pearl_mode": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/pearl_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            def: "ha:slime_pearl<ha:spawned_by_brute>"
                        }
                    ]
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 0,
                    attackInterval: {
                        min: 0.95,
                        max: 1
                    },
                    attackRange: {
                        min: 0,
                        max: 100
                    },
                    rangedFov: 360,
                    speedMultiplier: 1.05,
                    swing: true
                })
            ],
            "ha:melee_normal_sensors": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.targetDistance(6, "self", ">"),
                                EntityFilters.targetDistance(9, "self", "<=")
                            ),
                            target: "self",
                            event: "ha:start_ranged_mode"
                        },
                        {
                            filters: EntityFilters.targetDistance(10, "self", ">="),
                            target: "self",
                            event: "ha:start_pearl_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.isUnderground(true, "target"),
                                EntityFilters.randomChance(150),
                                EntityFilters.isMoving(false, "target"),
                                EntityFilters.inLava(false),
                                EntityFilters.hasTag("mining_mode", "self", "!=")
                            ),
                            target: "self",
                            event: "ha:start_mining"
                        }
                    ]
                })
            ],
            "ha:melee_spear_sensors": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.targetDistance(24, "self", ">"),
                                EntityFilters.targetDistance(30, "self", "<=")
                            ),
                            target: "self",
                            event: "ha:start_ranged_mode"
                        },
                        {
                            filters: EntityFilters.targetDistance(31, "self", ">="),
                            target: "self",
                            event: "ha:start_pearl_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.isUnderground(true, "target"),
                                EntityFilters.randomChance(150),
                                EntityFilters.isMoving(false, "target"),
                                EntityFilters.inLava(false),
                                EntityFilters.hasTag("mining_mode", "self", "!=")
                            ),
                            target: "self",
                            event: "ha:start_mining"
                        }
                    ]
                })
            ],
            "ha:melee_mace_sensors": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.targetDistance(24, "self", ">"),
                                EntityFilters.targetDistance(30, "self", "<=")
                            ),
                            target: "self",
                            event: "ha:start_ranged_mode"
                        },
                        {
                            filters: EntityFilters.targetDistance(31, "self", ">="),
                            target: "self",
                            event: "ha:start_pearl_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.isUnderground(true, "target"),
                                EntityFilters.randomChance(150),
                                EntityFilters.isMoving(false, "target"),
                                EntityFilters.inLava(false),
                                EntityFilters.hasTag("mining_mode", "self", "!=")
                            ),
                            target: "self",
                            event: "ha:start_mining"
                        }
                    ]
                })
            ],
            "ha:melee_normal_equips": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/melee_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                })
            ],
            "ha:melee_mace_equips": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/mace_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                })
            ],
            "ha:melee_spear_equips": [
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/spear_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                })
            ],
            "ha:mace_loop": [
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 1,
                        max: 1,
                    },
                    looping: true,
                    timeDownEvent: {
                        filters: EntityFilters.anyOf(
                            EntityFilters.onGround(),
                            EntityFilters.inLava()
                        ),
                        event: "ha:summon_wind_charge",
                        target: "self"
                    }
                })
            ],
            "ha:set_resistance": [
                new BPEntityComponents.SetKnockbackResistance({
                    value: 999
                })
            ],
            "ha:remove_resistance": [
                new BPEntityComponents.SetKnockbackResistance({
                    value: 0
                })
            ],
            "ha:melee_mode_normal": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0, max: 0
                    },
                    durationRange: {
                        min: 20, max: 20
                    },
                    onEnd: {
                        event: "ha:start_pearl_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetVariant({ value: 1 }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 0,
                    canSpreadOnFire: true,
                    cooldownTime: 2,
                    meleeFov: 360,
                    reachMultiplier: 5,
                    trackTarget: true,
                    minPathTime: 0.1,
                    maxPathTime: 0.15,
                    requireCompletePath: false
                })
            ],
            "ha:melee_mode_mace": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 20,
                        max: 20
                    },
                    onEnd: {
                        event: "ha:start_pearl_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 0,
                    canSpreadOnFire: true,
                    cooldownTime: 0.75,
                    meleeFov: 360,
                    reachMultiplier: 7,
                    trackTarget: true,
                    minPathTime: 0.1,
                    maxPathTime: 0.15,
                    requireCompletePath: false
                })
            ],
            "ha:melee_mode_spear": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 10,
                        max: 10
                    },
                    onEnd: {
                        event: "ha:start_pearl_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetVariant({
                    value: 1
                }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 1,
                    canSpreadOnFire: true,
                    cooldownTime: 0.75,
                    meleeFov: 360,
                    reachMultiplier: 7,
                    trackTarget: true,
                    minPathTime: 0.1,
                    maxPathTime: 0.15,
                    requireCompletePath: false
                }),
                new BPEntityComponents.SetBehaviorUseKineticWeapon({
                    priority: 0,
                    cooldownDistance: {
                        min: 0,
                        max: 0
                    },
                    cooldownSpeedMultiplier: 1.8,
                    cooldownTime: 0,
                    hijackMountNavigation: true,
                    meleeFov: 360,
                    minPathTime: 0,
                    maxPathTime: 0.1,
                    repositionDistance: {
                        min: 0,
                        max: 0
                    },
                    repositionSpeedMultiplier: 1.8,
                    requireCompletePath: false,
                    speedMultiplier: 1.8,
                    trackTarget: true,
                    weaponReachMultiplier: 1,
                    weaponMinSpeedMultiplier: 0.2
                })
            ],
            "ha:ranged_sensor": [
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.targetDistance(6, "self", "<="),
                            target: "self",
                            event: "ha:start_melee_mode"
                        },
                        {
                            filters: EntityFilters.targetDistance(10, "self", ">="),
                            target: "self",
                            event: "ha:start_pearl_mode"
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.hasTarget(),
                                EntityFilters.isUnderground(true, "target"),
                                EntityFilters.randomChance(150),
                                EntityFilters.isMoving(false, "target"),
                                EntityFilters.inLava(false),
                                EntityFilters.hasTag("mining_mode", "self", "!=")
                            ),
                            target: "self",
                            event: "ha:start_mining"
                        }
                    ]
                })
            ],
            "ha:ranged_mode": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 20,
                        max: 20
                    },
                    onEnd: {
                        event: "ha:start_pearl_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/ranged_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            filters: EntityFilters.hasMobEffect("slowness", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_brute_arrow>",
                            auxVal: 19
                        },
                        {
                            filters: EntityFilters.hasMobEffect("slow_falling", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_brute_arrow>",
                            auxVal: 42
                        },
                        {
                            filters: EntityFilters.hasMobEffect("nausea", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_nausea_arrow>",
                            auxVal: 0
                        },
                        {
                            filters: EntityFilters.hasMobEffect("poison", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_brute_arrow>",
                            auxVal: 28
                        },
                        {
                            filters: EntityFilters.hasMobEffect("wither", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_brute_arrow>",
                            auxVal: 37
                        },
                        {
                            filters: EntityFilters.hasMobEffect("infested", "target", "!="),
                            def: "minecraft:arrow<ha:spawn_brute_arrow>",
                            auxVal: 47
                        },
                        {
                            def: "minecraft:arrow<ha:spawn_brute_arrow>", auxVal: 25
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 0,
                    targetInSightTime: 0.1,
                    inRangeMovementMode: "follow_target",
                    attackInterval: {
                        min: 1.95,
                        max: 2.35
                    },
                    attackRange: {
                        min: 0,
                        max: 50,
                    },
                    rangedFov: 360,
                    speedMultiplier: 1.15
                })
            ],
            "ha:normal_damage": [
                new BPEntityComponents.SetSkinId({
                    value: 0
                }),
                new BPEntityComponents.SetAttack({
                    damage: 25
                })
            ],
            "ha:critic_damage": [
                new BPEntityComponents.SetSkinId({
                    value: 1
                }),
                new BPEntityComponents.SetAttack({
                    damage: 30
                })
            ],
            "ha:normal_targets": [
                new BPEntityComponents.SetBehaviorNearestPrioritizedAttackableTarget({
                    priority: 2,
                    mustSee: true,
                    mustSeeForgetDuration: 60,
                    mustReach: true,
                    reselectTargets: true,
                    withinRadius: 95,
                    entityTypes: [
                        {
                            priority: 0,
                            filters: EntityFilters.isFamily("player", "other"),
                            maxDist: 100,
                            mustSee: true
                        },
                        {
                            priority: 1,
                            filters: EntityFilters.allOf(
                                EntityFilters.isFamily("player", "other"),
                                EntityFilters.randomChance(89)
                            ),
                            maxDist: 100,
                            mustSee: false
                        },
                        {
                            priority: 2,
                            filters: EntityFilters.isFamily("player_ghost", "other"),
                            cooldown: 60,
                            maxDist: 100
                        },
                        {
                            priority: 3,
                            filters: EntityFilters.allOf(
                                EntityFilters.distanceToNearestPlayer(25, "self", ">="),
                                EntityFilters.anyOf(
                                    EntityFilters.isFamily("wither", "other"),
                                    EntityFilters.isFamily("hoglin", "other"),
                                    EntityFilters.isFamily("irongolem", "other"),
                                    EntityFilters.isFamily("snowgolem", "other"),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_helmet", "any", "self", "not"),
                                        EntityFilters.isFamily("enderman", "other")
                                    ),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_leggings", "any", "self", "not"),
                                        EntityFilters.isFamily("ravager", "other")
                                    ),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_boots", "any", "self", "not"),
                                        EntityFilters.isFamily("llama", "other")
                                    )
                                )
                            ),
                            cooldown: 60,
                            mustSee: false,
                            maxDist: 100
                        }
                    ]
                })
            ],
            "ha:pickaxe_targets": [
                new BPEntityComponents.SetBehaviorNearestPrioritizedAttackableTarget({
                    priority: 2,
                    mustSee: false,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            priority: 0,
                            filters: EntityFilters.isFamily("player", "other"),
                            maxDist: 150
                        },
                        {
                            priority: 1,
                            filters: EntityFilters.isFamily("player_ghost", "other"),
                            cooldown: 300,
                            maxDist: 150
                        },
                        {
                            priority: 2,
                            filters: EntityFilters.allOf(
                                EntityFilters.distanceToNearestPlayer(25, "self", ">="),
                                EntityFilters.anyOf(
                                    EntityFilters.isFamily("wither", "other"),
                                    EntityFilters.isFamily("hoglin", "other"),
                                    EntityFilters.isFamily("irongolem", "other"),
                                    EntityFilters.isFamily("snowgolem", "other"),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_helmet", "any", "self", "not"),
                                        EntityFilters.isFamily("enderman", "other")
                                    ),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_leggings", "any", "self", "not"),
                                        EntityFilters.isFamily("ravager", "other")
                                    ),
                                    EntityFilters.allOf(
                                        EntityFilters.hasEquipment("ha:cautious_boots", "any", "self", "not"),
                                        EntityFilters.isFamily("llama", "other")
                                    )
                                )
                            ),
                            cooldown: 300,
                            maxDist: 150
                        }
                    ]
                })
            ],
            "ha:scare_brute": [
                new BPEntityComponents.SetBehaviorAvoidMobType({
                    priority: 1,
                    removeTarget: true,
                    walkSpeedMultiplier: 2,
                    sprintSpeedMultiplier: 2,
                    sprintDistance: 10,
                    maxDist: 64,
                    ignoreVisibility: false,
                    entityTypes: {
                        filters: EntityFilters.isFamily("piglin", "other", "!=")
                    }
                })
            ],
            "ha:foods_mode_reg": [
                new BPEntityComponents.SetHealable({
                    forceUse: true,
                    items: [
                        {
                            item: "minecraft:porkchop", healAmount: 10
                        },
                        {
                            item: "minecraft:cooked_porkchop", healAmount: 25
                        },
                        {
                            item: "minecraft:golden_apple", healAmount: 30
                        },
                        {
                            item: "minecraft:enchanted_golden_apple", healAmount: 50
                        },
                        {
                            item: "ha:iron_apple", healAmount: 100
                        }
                    ]
                }),
                new BPEntityComponents.SetVariant({ value: 0 }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 2.9,
                        max: 2.9,
                    },
                    looping: true,
                    timeDownEvent: { event: "ha:remove_regenerating", target: "self" }
                }),
                new BPEntityComponents.SetBehaviorEatCarriedItem({ priority: 0 }),
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/food_gear.json",
                    slotDropChance: [
                        { slot: "slot.weapon.mainhand", dropChance: -1 }
                    ]
                })
            ],
            "ha:potions_mode_reg": [
                new BPEntityComponents.SetVariant({
                    value: 0
                }),
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 1.9,
                        max: 1.9,
                    },
                    looping: true,
                    timeDownEvent: { event: "ha:remove_regenerating", target: "self" }
                }),
                new BPEntityComponents.SetBehaviorDrinkPotion({
                    priority: 0,
                    potions: [
                        {
                            filters: EntityFilters.hasMobEffect("regeneration", "self", "!="),
                            id: 28,
                            chance: 1
                        },
                        {
                            filters: EntityFilters.hasMobEffect("speed", "self", "!="),
                            id: 16,
                            chance: 1
                        },
                        {
                            filters: EntityFilters.hasMobEffect("jump_boost", "self", "!="),
                            id: 11,
                            chance: 1
                        },
                        {
                            filters: EntityFilters.hasMobEffect("infested", "self", "!="),
                            id: 46,
                            chance: 1
                        },
                        {
                            filters: EntityFilters.hasMobEffect("resistance", "self", "!="),
                            id: 39,
                            chance: 1
                        },
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isMissingHealth(),
                                EntityFilters.actorHealth(350, "self", "<")
                            ),
                            id: 22,
                            chance: 1
                        }
                    ]
                })
            ],
            "ha:pickaxe_sensor": [
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 15,
                        max: 15,
                    },
                    looping: true,
                    timeDownEvent: {
                        event: "ha:start_melee_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetEnvironmentSensor({
                    triggers: [
                        {
                            filters: EntityFilters.actorHealth(70, "self", "<="),
                            target: "self",
                            event: "ha:start_regenerating"
                        },
                        {
                            filters: EntityFilters.targetDistance(4, "self", "<="),
                            target: "self",
                            event: "ha:start_melee_mode"
                        }
                    ]
                })
            ],
            "ha:pickaxe_mode": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 15,
                        max: 15
                    },
                    onEnd: {
                        event: "ha:start_pearl_mode",
                        target: "self"
                    }
                }),
                new BPEntityComponents.SetEquipment({
                    table: "loot_tables/entities/custom/brute_gears/pickaxe_gear.json",
                    slotDropChance: [
                        {
                            slot: "slot.weapon.mainhand",
                            dropChance: -1
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 0,
                    canSpreadOnFire: true,
                    meleeFov: 360,
                    minPathTime: 0.1,
                    maxPathTime: 0.2,
                    reachMultiplier: 0,
                    requireCompletePath: true,
                    trackTarget: true,
                    speedMultiplier: 1.15,
                    onAttack: { target: "self", event: "ha:start_melee_mode" }
                }),
                new BPEntityComponents.SetBreakBlocks({
                    breakableBlocks: Object.values(MinecraftBlockTypes).filter((b) => {
                        return !excludeBlocks.has(b);
                    })
                })
            ],
            "ha:path_normal": [
                new BPEntityComponents.SetMovementBasic(),
                new BPEntityComponents.SetNavigationWalk({
                    avoidDamageBlocks: false,
                    avoidWater: false,
                    avoidPortals: false,
                    avoidSun: false,
                    canBreakDoors: true,
                    canJump: true,
                    canOpenDoors: true,
                    canOpenIronDoors: true,
                    canPassDoors: true,
                    canPathOverLava: true,
                    canPathOverWater: true,
                    canBreach: true,
                    canFloat: true,
                    canSink: false,
                    canSwim: true,
                    canWalk: true,
                    canWalkInLava: true
                })
            ],
            "ha:path_melee": [
                new BPEntityComponents.SetMovementGeneric(),
                new BPEntityComponents.SetNavigationClimb({
                    avoidDamageBlocks: false,
                    avoidWater: false,
                    avoidPortals: false,
                    avoidSun: false,
                    canBreakDoors: true,
                    canJump: true,
                    canOpenDoors: true,
                    canOpenIronDoors: true,
                    canPassDoors: true,
                    canPathOverLava: true,
                    canPathOverWater: true,
                    canBreach: true,
                    canFloat: true,
                    canSink: false,
                    canSwim: true,
                    canWalk: true,
                    canWalkInLava: true
                })
            ]
        },
        components: [
            new BPEntityComponents.SetOffspring({
                offspringPairs: {
                    "minecraft:piglin_brute": "minecraft:piglin_brute<ha:spawn_baby>"
                }
            }),
            new BPEntityComponents.SetSpawnEggInteraction(),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetInventory({
                canBeSiphonedFrom: false,
                containerType: "inventory",
                inventorySize: 74,
                restrictToOwner: true
            }),
            new BPEntityComponents.SetJumpStatic(),
            new BPEntityComponents.SetOnTargetEscape({
                target: "self",
                event: "ha:calm_event"
            }),
            new BPEntityComponents.SetEquipment({
                table: "loot_tables/entities/custom/brute_gears/armor_gear.json"
            }),
            new BPEntityComponents.SetShareables({
                allItems: true,
                allItemsMaxAmount: 64,
                items: [
                    {
                        item: "ha:cautious_helmet",
                        priority: 0,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "ha:cautious_chestplate",
                        priority: 0,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "ha:cautious_leggings",
                        priority: 0,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "ha:cautious_boots",
                        priority: 0,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:netherite_helmet",
                        priority: 1,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:netherite_chestplate",
                        priority: 1,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:netherite_leggings",
                        priority: 1,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:netherite_boots",
                        priority: 1,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:elytra",
                        priority: 2,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:netherite_sword",
                        priority: 2,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:shield",
                        priority: 2,
                        surplusAmount: 1,
                        wantAmount: 1
                    },
                    {
                        item: "minecraft:totem_of_undying",
                        priority: 1,
                        surplusAmount: 1,
                        wantAmount: 1
                    }
                ]
            }),
            new BPEntityComponents.SetFloatsInLiquid(),
            new BPEntityComponents.SetPreferredPath({
                maxFallBlocks: 9999
            }),
            new BPEntityComponents.SetEquipItem({
                canWearArmor: true,
                excludedItems: [
                    {
                        item: "minecraft:banner:15"
                    }
                ]
            }),
            new BPEntityComponents.SetGroupSize({
                radius: 32,
                filters: EntityFilters.allOf(
                    EntityFilters.hasComponent("minecraft:is_baby", "self", "not"),
                    EntityFilters.isFamily("piglin")
                )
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
                azimuthAngle: "180.0 + Math.random(-20.0, 20.0)",
                reflectionScale: "0.5"
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "all",
                        onDamage: {
                            filters: EntityFilters.noneOf(
                                EntityFilters.hasDamage("block_explosion"),
                                EntityFilters.hasDamage("entity_explosion")
                            )
                        },
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetCanClimb(),
            new BPEntityComponents.SetBlockClimber(),
            new BPEntityComponents.SetTickWorld({
                neverDespawn: false,
                radius: 4
            }),
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.boolProperty("ha:is_new_brute", false),
                        event: "ha:forced_change",
                        target: "self"
                    }
                ]
            }),
            new BPEntityComponents.SetAnnotationOpenDoor(),
            new BPEntityComponents.SetAnnotationBreakDoor({
                breakTime: 2,
                minDifficulty: "hard"
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true,
                entityTypes: {
                    filters: EntityFilters.isFamily("piglin", "other", "not")
                }
            }),
            new BPEntityComponents.SetBehaviorEquipItem({
                priority: 5
            }),
            new BPEntityComponents.SetBuoyant({
                movementType: "waves",
                canAutoStepFromLiquid: true,
                applyGravity: false,
                baseBuoyancy: 1,
                liquidBlocks: ["minecraft:lava", "minecraft:flowing_lava"]
            }),
            new BPEntityComponents.SetBehaviorRiseToLiquidLevel({
                priority: 4,
                liquidYOffset: 0.01,
                riseDelta: 0.1,
                sinkDelta: 0.1
            }),
            new BPEntityComponents.SetBehaviorPickupItems({
                priority: 3,
                canPickupAnyItem: false,
                canPickupToHandOrEquipment: true,
                cooldownAfterBeingAttacked: 0,
                goalRadius: 2,
                maxDist: 100,
                pickupBasedOnChance: false,
                speedMultiplier: 1.05,
                trackTarget: false
            }),
            new BPEntityComponents.SetBehaviorBreakDoor({
                priority: 6
            }),
            new BPEntityComponents.SetBehaviorOpenDoor({
                priority: 7,
                closeDoorAfter: true
            }),
            new BPEntityComponents.SetBehaviorLookAtPlayer({
                priority: 8,
                lookTime: {
                    min: 1,
                    max: 2
                }
            }),
            new BPEntityComponents.SetBehaviorRandomLookAround({
                priority: 9
            }),
            new BPEntityComponents.SetBehaviorRandomStroll({
                priority: 10,
                speedMultiplier: 1
            }),
            new BPEntityComponents.SetBehaviorStompTurtleEgg({
                priority: 11,
                goalRadius: 1.14,
                searchHeight: 2,
                interval: 20,
                searchRange: 10,
                speedMultiplier: 1
            }),
            new BPEntityComponents.SetBehaviorMountPathing({
                priority: 12,
                targetDist: 0,
                speedMultiplier: 1.25,
                trackTarget: true
            }),
            new BPEntityComponents.SetRotationLockedToVehicle(),
            new BPEntityComponents.SetCollisionBox({
                height: 1.9,
                width: 0.6
            }),
            new BPEntityComponents.SetConditionalBandwidthOptimization(),
            new BPEntityComponents.SetDespawn({
                despawnFromDistance: {}
            }),
            new BPEntityComponents.SetExperienceReward({
                onDeath: 20
            }),
            new BPEntityComponents.SetFollowRange({
                value: 64
            }),
            new BPEntityComponents.SetHealth({
                value: 350,
                max: 350
            }),
            new BPEntityComponents.SetIsHiddenWhenInvisible(),
            new BPEntityComponents.SetLoot({
                table: "loot_tables/entities/custom/cautious_drops/piglin_brute.json"
            }),
            new BPEntityComponents.SetMovement({
                value: 0.35
            }),
            new BPEntityComponents.SetUnderwaterMovement({
                value: 0.32
            }),
            new BPEntityComponents.SetLavaMovement({
                value: 0.32
            }),
            new BPEntityComponents.SetNameable({
                allowNameTagRenaming: false,
                alwaysShow: true
            }),
            new BPEntityComponents.SetPushableByBlock(),
            new BPEntityComponents.SetPushableByEntity(),
            new BPEntityComponents.SetPhysics(),
            new BPEntityComponents.SetTypeFamily({
                family: [
                    "piglin",
                    "adult_piglin",
                    "piglin_brute",
                    "monster"
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        setProperty: {
                            "ha:is_new_brute": true
                        },
                        queueCommand: {
                            command: ["tag @s remove mining_mode"]
                        },
                        remove: {
                            componentGroups: ["ha:set_resistance", "ha:pickaxe_targets"]
                        },
                        add: {
                            componentGroups: [
                                "ha:initial_comps",
                                "ha:path_normal",
                                "ha:remove_resistance",
                                "ha:normal_targets",
                                "ha:adult_mode",
                                "ha:normal_damage"
                            ]
                        }
                    },
                    {
                        randomize: [
                            { weight: 10 },
                            {
                                weight: 90,
                                queueCommand: {
                                    command: ["replaceitem entity @s slot.weapon.offhand 0 totem_of_undying"]
                                }
                            }
                        ]
                    },
                    {
                        randomize: [
                            { weight: 10, trigger: "ha:set_baby" },
                            { weight: 90 }
                        ]
                    }
                ]
            },
            "ha:spawn_baby": {
                sequence: [
                    {
                        setProperty: {
                            "ha:is_new_brute": true
                        },
                        queueCommand: {
                            command: ["tag @s remove mining_mode"]
                        },
                        remove: {
                            componentGroups: ["ha:set_resistance", "ha:pickaxe_targets"]
                        },
                        add: {
                            componentGroups: [
                                "ha:initial_comps",
                                "ha:path_normal",
                                "ha:remove_resistance",
                                "ha:normal_targets"
                            ]
                        }
                    },
                    {
                        randomize: [
                            { weight: 10 },
                            {
                                weight: 90,
                                queueCommand: {
                                    command: ["replaceitem entity @s slot.weapon.offhand 0 totem_of_undying"]
                                }
                            }
                        ]
                    },
                    { trigger: "ha:set_baby" }
                ]
            },
            "ha:set_baby": {
                remove: {
                    componentGroups: ["ha:adult_mode"]
                },
                add: {
                    componentGroups: ["ha:baby_mode"]
                }
            },
            "ha:forced_change": {
                add: {
                    componentGroups: ["ha:replace_piglin"]
                }
            },
            "ha:start_pearl_mode": {
                sequence: [
                    {
                        filters: EntityFilters.hasComponent('minecraft:angry', 'self', 'not'),
                        add: {
                            componentGroups: [
                                "ha:angry_mode"
                            ]
                        }
                    },
                    {
                        queueCommand: {
                            command: ["tag @s remove mining_mode"]
                        },
                        remove: {
                            componentGroups: [
                                "ha:initial_comps",
                                "ha:melee_normal_sensors",
                                "ha:melee_spear_sensors",
                                "ha:melee_mace_sensors",
                                "ha:melee_normal_equips",
                                "ha:melee_mace_equips",
                                "ha:melee_spear_equips",
                                "ha:mace_loop",
                                "ha:melee_mode_mace",
                                "ha:melee_mode_normal",
                                "ha:melee_mode_spear",
                                "ha:ranged_sensor",
                                "ha:ranged_mode",
                                "ha:path_melee",
                                "ha:set_resistance",
                                "ha:scare_brute",
                                "ha:foods_mode_reg",
                                "ha:potions_mode_reg",
                                "ha:pickaxe_targets",
                                "ha:pickaxe_sensor",
                                "ha:pickaxe_mode",
                                "ha:pearl_mode",
                                "ha:pearl_sensors",
                                "ha:normal_targets",
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:pearl_mode",
                                "ha:pearl_sensors",
                                "ha:normal_targets",
                                "ha:path_normal",
                                "ha:remove_resistance"
                            ]
                        }
                    }
                ]
            },
            "ha:start_melee_mode": {
                sequence: [
                    {
                        queueCommand: {
                            command: ["tag @s remove mining_mode"]
                        },
                        remove: {
                            componentGroups: [
                                "ha:initial_comps",
                                "ha:remove_resistance",
                                "ha:ranged_sensor",
                                "ha:ranged_mode",
                                "ha:melee_normal_sensors",
                                "ha:melee_spear_sensors",
                                "ha:melee_mace_sensors",
                                "ha:melee_normal_equips",
                                "ha:melee_mace_equips",
                                "ha:melee_spear_equips",
                                "ha:mace_loop",
                                "ha:melee_mode_normal",
                                "ha:melee_mode_mace",
                                "ha:melee_mode_spear",
                                "ha:scare_brute",
                                "ha:foods_mode_reg",
                                "ha:potions_mode_reg",
                                "ha:pearl_sensors",
                                "ha:pearl_mode",
                                "ha:path_normal",
                                "ha:normal_targets",
                                "ha:pickaxe_sensor",
                                "ha:pickaxe_mode",
                                "ha:pickaxe_targets"
                            ]
                        },
                        add: {
                            componentGroups: ["ha:normal_targets", "ha:path_melee"]
                        }
                    },
                    {
                        randomize: [
                            {
                                weight: 65,
                                remove: {
                                    componentGroups: ["ha:remove_resistance"]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:melee_normal_sensors",
                                        "ha:melee_normal_equips",
                                        "ha:melee_mode_normal",
                                        "ha:set_resistance"
                                    ]
                                }
                            },
                            {
                                weight: 25,
                                remove: {
                                    componentGroups: ["ha:set_resistance"]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:melee_mace_sensors",
                                        "ha:melee_mace_equips",
                                        "ha:mace_loop",
                                        "ha:melee_mode_mace",
                                        "ha:remove_resistance"
                                    ]
                                }
                            },
                            {
                                weight: 10,
                                remove: {
                                    componentGroups: ["ha:remove_resistance"]
                                },
                                add: {
                                    componentGroups: [
                                        "ha:melee_spear_sensors",
                                        "ha:melee_spear_equips",
                                        "ha:melee_mode_spear",
                                        "ha:set_resistance"
                                    ]
                                }
                            }
                        ]
                    }
                ]
            },
            "ha:start_ranged_mode": {
                queueCommand: {
                    command: ["tag @s remove mining_mode"]
                },
                remove: {
                    componentGroups: [
                        "ha:initial_comps",
                        "ha:remove_resistance",
                        "ha:pearl_sensors",
                        "ha:ranged_sensor",
                        "ha:melee_normal_sensors",
                        "ha:melee_mace_sensors",
                        "ha:melee_spear_sensors",
                        "ha:pearl_mode",
                        "ha:ranged_mode",
                        "ha:melee_mode_normal",
                        "ha:melee_mode_mace",
                        "ha:melee_mode_spear",
                        "ha:mace_loop",
                        "ha:melee_normal_equips",
                        "ha:melee_mace_equips",
                        "ha:melee_spear_equips",
                        "ha:path_melee",
                        "ha:set_resistance",
                        "ha:scare_brute",
                        "ha:foods_mode_reg",
                        "ha:potions_mode_reg",
                        "ha:pickaxe_targets",
                        "ha:pickaxe_sensor",
                        "ha:pickaxe_mode"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_targets",
                        "ha:path_normal",
                        "ha:ranged_sensor",
                        "ha:ranged_mode",
                        "ha:remove_resistance"
                    ]
                }
            },
            "ha:summon_wind_charge": {
                queueCommand: {
                    command: ["scriptevent ha:force_lava_knockback"]
                }
            },
            "ha:calm_event": {
                queueCommand: {
                    command: ["tag @s remove mining_mode"]
                },
                remove: {
                    componentGroups: [
                        "ha:angry_mode",
                        "ha:pearl_mode",
                        "ha:pearl_sensors",
                        "ha:melee_normal_sensors",
                        "ha:melee_mace_sensors",
                        "ha:ranged_sensor",
                        "ha:melee_normal_equips",
                        "ha:melee_mace_equips",
                        "ha:melee_spear_equips",
                        "ha:mace_loop",
                        "ha:melee_mode_normal",
                        "ha:melee_mode_mace",
                        "ha:melee_mode_spear",
                        "ha:scare_brute",
                        "ha:foods_mode_reg",
                        "ha:potions_mode_reg",
                        "ha:ranged_mode",
                        "ha:path_melee",
                        "ha:set_resistance",
                        "ha:pickaxe_targets",
                        "ha:pickaxe_sensor",
                        "ha:pickaxe_mode",
                        "ha:melee_spear_sensors"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_targets",
                        "ha:path_normal",
                        "ha:initial_comps",
                        "ha:remove_resistance"
                    ]
                }
            },
            "ha:start_regenerating": {
                sequence: [
                    {
                        queueCommand: {
                            command: ["tag @s remove mining_mode"]
                        },
                        remove: {
                            componentGroups: [
                                "ha:initial_comps",
                                "ha:angry_mode",
                                "ha:pearl_sensors",
                                "ha:melee_normal_sensors",
                                "ha:melee_spear_sensors",
                                "ha:melee_mace_sensors",
                                "ha:ranged_sensor",
                                "ha:pearl_mode",
                                "ha:melee_normal_equips",
                                "ha:melee_mace_equips",
                                "ha:melee_spear_equips",
                                "ha:mace_loop",
                                "ha:melee_mode_normal",
                                "ha:melee_mode_mace",
                                "ha:melee_mode_spear",
                                "ha:ranged_mode",
                                "ha:path_melee",
                                "ha:set_resistance",
                                "ha:pickaxe_targets",
                                "ha:normal_targets",
                                "ha:pickaxe_sensor",
                                "ha:pickaxe_mode",
                                "ha:scare_brute",
                                "ha:foods_mode_reg",
                                "ha:potions_mode_reg"
                            ]
                        },
                        add: {
                            componentGroups: ["ha:path_normal", "ha:scare_brute", "ha:remove_resistance"]
                        }
                    },
                    {
                        randomize: [
                            {
                                weight: 70,
                                add: {
                                    componentGroups: ["ha:foods_mode_reg"]
                                }
                            },
                            {
                                weight: 30,
                                add: {
                                    componentGroups: ["ha:potions_mode_reg"]
                                }
                            }
                        ]
                    }
                ]
            },
            "ha:remove_regenerating": {
                remove: {
                    componentGroups: ["ha:potions_mode_reg", "ha:foods_mode_reg", "ha:scare_brute"]
                },
                add: {
                    componentGroups: ["ha:normal_targets", "ha:initial_comps"]
                }
            },
            "ha:start_mining": {
                queueCommand: {
                    command: ["tag @s add mining_mode"]
                },
                remove: {
                    componentGroups: [
                        "ha:initial_comps",
                        "ha:pearl_sensors",
                        "ha:melee_normal_sensors",
                        "ha:melee_spear_sensors",
                        "ha:melee_mace_sensors",
                        "ha:ranged_sensor",
                        "ha:pearl_mode",
                        "ha:melee_normal_equips",
                        "ha:melee_mace_equips",
                        "ha:melee_spear_equips",
                        "ha:mace_loop",
                        "ha:set_resistance",
                        "ha:melee_mode_normal",
                        "ha:melee_mode_mace",
                        "ha:melee_mode_spear",
                        "ha:ranged_mode",
                        "ha:scare_brute",
                        "ha:foods_mode_reg",
                        "ha:potions_mode_reg",
                        "ha:path_melee",
                        "ha:normal_targets"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:pickaxe_targets",
                        "ha:pickaxe_sensor",
                        "ha:pickaxe_mode",
                        "ha:path_normal",
                        "ha:remove_resistance"
                    ]
                }
            },
            "ha:normal_damage": {
                remove: {
                    componentGroups: ["ha:critic_damage"]
                },
                add: {
                    componentGroups: ["ha:normal_damage"]
                }
            },
            "ha:critic_damage": {
                remove: {
                    componentGroups: ["ha:normal_damage"]
                },
                add: {
                    componentGroups: ["ha:critic_damage"]
                }
            }
        }
    }
});