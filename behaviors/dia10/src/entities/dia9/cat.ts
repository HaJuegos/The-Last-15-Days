import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const CatEntity = BPEntityTemplates.CatTemplate({
    properties: {
        "ha:is_night_time": {
            clientSync: true,
            type: "bool",
            default: false
        }
    },
    remove: {
        componentsGroups: {
            "minecraft:cat_wild": [
                "minecraft:behavior.nearest_attackable_target",
                "minecraft:behavior.avoid_mob_type",
            ]
        },
        components: [
            "minecraft:attack_damage",
            "minecraft:behavior.panic",
            "minecraft:behavior.leap_at_target",
            "minecraft:behavior.ocelotattack"
        ]
    },
    add: {
        componentsGroups: {
            "ha:normal_mode": [
                new BPEntityComponents.SetSpellEffects({
                    removeEffects: [
                        "strength",
                        "speed"
                    ]
                }),
                new BPEntityComponents.SetAttackDamage({
                    value: 4
                }),
                new BPEntityComponents.SetBehaviorLeapAtTarget({
                    priority: 0
                }),
                new BPEntityComponents.SetBehaviorOcelotattack({
                    priority: 1,
                    cooldownTime: 1.0,
                    xMaxRotation: 30.0,
                    yMaxHeadRotation: 30.0,
                    maxDistance: 15.0,
                    maxSneakRange: 15.0,
                    maxSprintRange: 4.0,
                    reachMultiplier: 2.0,
                    sneakSpeedMultiplier: 0.6,
                    sprintSpeedMultiplier: 1.33,
                    walkSpeedMultiplier: 0.8
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 2
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 3,
                    reselectTargets: true,
                    withinRadius: 16,
                    entityTypes: [
                        {
                            filters: EntityFilters.isFamily('rabbit', 'other'),
                            maxDist: 8
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.isFamily('baby_turtle', 'other'),
                                EntityFilters.inWater(true, 'other', '!='),
                            ),
                            maxDist: 8
                        }
                    ]
                })
            ],
            "ha:night_mode": [
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "strength",
                            amplifier: 4,
                            duration: "infinite",
                            visible: true,
                            ambient: false
                        },
                        {
                            effect: "speed",
                            amplifier: 2,
                            duration: "infinite",
                            visible: true,
                            ambient: false
                        }
                    ]
                }),
                new BPEntityComponents.SetAttack({
                    damage: 8
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    hurtOwner: true
                }),
                new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                    priority: 0,
                    canSpreadOnFire: true,
                    horizontalReach: 1.15,
                    meleeFov: 360,
                    trackTarget: true
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 2,
                    mustSee: true,
                    reselectTargets: true,
                    attackOwner: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.isFamily('player', 'other'),
                            maxDist: 40
                        },
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 30
                        },
                        {
                            filters: EntityFilters.isFamily('rabbit', 'other'),
                            maxDist: 8
                        },
                        {
                            filters: EntityFilters.allOf(
                                EntityFilters.isFamily('baby_turtle', 'other'),
                                EntityFilters.inWater(true, 'other', '!='),
                            ),
                            maxDist: 8
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorSummonEntity({
                    priority: 0,
                    summonChoices: [
                        {
                            cooldownTime: 20,
                            minActivationRange: 0,
                            maxActivationRange: 40,
                            castDuration: 1,
                            weight: 1,
                            sequence: [
                                {
                                    delayPerSummon: 0.25,
                                    baseDelay: 0,
                                    entityLifespan: 20,
                                    entityType: MinecraftEntityTypes.Creeper,
                                    summonEvent: "ha:spawned_from_cat",
                                    numEntitiesSpawned: 4,
                                    shape: "circle",
                                    size: 1.5,
                                    target: "self",
                                }
                            ]
                        }
                    ]
                })
            ]
        },
        components: [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isDaytime(false),
                            EntityFilters.boolProperty('ha:is_night_time', false),
                        ),
                        event: "ha:become_night_mode",
                        target: "self"
                    },
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isDaytime(),
                            EntityFilters.boolProperty('ha:is_night_time', true),
                        ),
                        event: "ha:become_normal_mode",
                        target: "self"
                    }
                ]
            })
        ],
        events: {
            "ha:become_night_mode": {
                sequence: [
                    {
                        queueCommand: {
                            command: [
                                "playsound mob.betray_tamed.start @a ~~~"
                            ]
                        },
                        resetTarget: {},
                        stopMovement: {},
                        setProperty: {
                            "ha:is_night_time": true
                        }
                    },
                    {
                        remove: {
                            componentGroups: [
                                "ha:normal_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:night_mode"
                            ]
                        }
                    }
                ]
            },
            "ha:become_normal_mode": {
                sequence: [
                    {
                        resetTarget: {},
                        stopMovement: {},
                        setProperty: {
                            "ha:is_night_time": false
                        }
                    },
                    {
                        remove: {
                            componentGroups: [
                                "ha:night_mode"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:normal_mode"
                            ]
                        }
                    }
                ]
            },
        }
    }
});