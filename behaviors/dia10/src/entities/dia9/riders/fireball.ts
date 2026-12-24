import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const FireballEntity = BPEntityTemplates.FireballTemplate({
    componentsGroups: {
        "minecraft:exploding": {
            "minecraft:explode": new BPEntityComponents.SetExplode({
                causesFire: true,
                fireAffectedByGriefing: true,
                fuseLit: true,
                power: 2.5,
                destroyAffectedByGriefing: true,
                fuseLength: 0
            })
        }
    },
    add: {
        componentsGroups: {
            "ha:from_skeleton": [
                new BPEntityComponents.SetProjectile({
                    onHit: {
                        definitionEvent: {
                            affectProjectile: true,
                            eventTrigger: {
                                event: "ha:skeleton_explode",
                                target: "self"
                            }
                        },
                        impactDamage: {
                            applyKnockbackToBlockingTargets: true,
                            damage: {
                                min: 6,
                                max: 6
                            },
                            knockback: false
                        },
                        catchFire: {},
                        stickInGround: {},
                    },
                    reflectImmunity: 1,
                    anchor: "middle",
                    gravity: 0,
                    catchFire: true,
                    inertia: 1,
                    liquidInertia: 1,
                    offset: [0, -0.1, 0],
                    power: 2,
                    isDangerous: true,
                    multipleTargets: true,
                    shouldBounce: "if_invulnerable",
                    stopOnHurt: true,
                    uncertaintyBase: 2,
                    uncertaintyMultiplier: 1,
                    isolatedPhysics: false,
                })
            ],
            "ha:skeleton_explode": [
                new BPEntityComponents.SetExplode({
                    power: 2,
                    causesFire: false,
                    fireAffectedByGriefing: true,
                    destroyAffectedByGriefing: true,
                    fuseLit: true,
                    fuseLength: 0,
                    allowUnderwater: true,
                    breaksBlocks: true,
                    togglesBlocks: true,
                    knockbackScaling: 2.5
                })
            ]
        },
        events: {
            "ha:from_skeleton": {
                add: {
                    componentGroups: [
                        "ha:from_skeleton"
                    ]
                }
            },
            "ha:skeleton_explode": {
                add: {
                    componentGroups: [
                        "ha:skeleton_explode"
                    ]
                }
            }
        }
    }
});