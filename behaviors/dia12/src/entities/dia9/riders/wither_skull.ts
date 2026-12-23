import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const WitherSkullEntity = BPEntityTemplates.WitherSkullTemplate({
    componentsGroups: {
        "minecraft:exploding": {
            "minecraft:explode": new BPEntityComponents.SetExplode({
                causesFire: false,
                fuseLit: true,
                power: 3,
                destroyAffectedByGriefing: true,
                fuseLength: 0,
                allowUnderwater: true
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:wither_skeleton_explode": [
                new BPEntityComponents.SetExplode({
                    power: 3,
                    fuseLength: 0,
                    fuseLit: true,
                    causesFire: false,
                    destroyAffectedByGriefing: true,
                    fireAffectedByGriefing: true,
                    allowUnderwater: true,
                    togglesBlocks: true,
                    maxResistance: 4
                })
            ],

            "ha:from_wither_skeleton": [
                new BPEntityComponents.SetProjectile({
                    onHit: {
                        definitionEvent: {
                            affectProjectile: true,
                            eventTrigger: {
                                event: "ha:wither_skeleton_explode",
                                target: "self"
                            }
                        },
                        mobEffect: {
                            effects: [
                                {
                                    effect: "wither",
                                    durationhard: 800,
                                    durationeasy: 800,
                                    durationnormal: 800,
                                    amplifier: 2
                                }
                            ]
                        },
                        stickInGround: {},
                    },
                    power: 3,
                    gravity: 0,
                    anchor: "middle",
                    inertia: 1,
                    liquidInertia: 1,
                    hitSound: "bow.hit",
                    shootSound: "bow",
                    uncertaintyBase: 2,
                    uncertaintyMultiplier: 1,
                    offset: [0, -0.1, 0],
                    shootTarget: true,
                    stopOnHurt: true,
                    isDangerous: true,
                    isolatedPhysics: false
                })
            ]
        },
        events: {
            "ha:from_wither_skeleton": {
                add: {
                    componentGroups: [
                        "ha:from_wither_skeleton"
                    ]
                }
            },

            "ha:wither_skeleton_explode": {
                add: {
                    componentGroups: [
                        "ha:wither_skeleton_explode"
                    ]
                }
            }
        }
    }
});