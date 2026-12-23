import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const SmallFireballEntity = BPEntityTemplates.SmallFireballTemplate({
    components: {
        "minecraft:projectile": new BPEntityComponents.SetProjectile({
            anchor: "middle",
            gravity: 0,
            inertia: 1,
            liquidInertia: 1,
            onHit: {
                impactDamage: {
                    applyKnockbackToBlockingTargets: true,
                    catchFire: true,
                    damage: {
                        min: 12,
                        max: 12
                    },
                    knockback: true
                },
                catchFire: {
                    fireAffectedByGriefing: true
                },
                removeOnHit: {}
            },
            offset: [0, 0.5, 0],
            reflectOnHurt: true,
            power: 1.3,
            uncertaintyBase: 0,
            uncertaintyMultiplier: 0,
            isolatedPhysics: false
        })
    },
    add: {
        componentsGroups: {
            "ha:lord_fireball": [
                new BPEntityComponents.SetProjectile({
                    onHit: {
                        catchFire: {
                            fireAffectedByGriefing: true
                        },
                        impactDamage: {
                            applyKnockbackToBlockingTargets: true,
                            catchFire: true,
                            knockback: true,
                            damage: {
                                min: 30,
                                max: 30
                            }
                        },
                        definitionEvent: {
                            affectProjectile: true,
                            eventTrigger: {
                                event: "ha:start_explode_lord_fireball",
                                target: "self"
                            }
                        }
                    },
                    anchor: "middle",
                    gravity: 0,
                    inertia: 1,
                    liquidInertia: 1,
                    offset: [0, 0.5, 0],
                    multipleTargets: true,
                    isDangerous: true,
                    stopOnHurt: true,
                    reflectOnHurt: true,
                    power: 2,
                    uncertaintyBase: 0,
                    isolatedPhysics: false,
                    uncertaintyMultiplier: 0,
                    ignoredEntities: [
                        "blaze",
                        "ha:lord_blaze",
                    ]
                })
            ],
            "ha:explode_lord_fireball": [
                new BPEntityComponents.SetExplode({
                    power: 2,
                    knockbackScaling: 3,
                    fuseLength: 0,
                    fuseLit: true,
                    breaksBlocks: true,
                    allowUnderwater: true,
                    causesFire: false,
                    destroyAffectedByGriefing: true,
                    fireAffectedByGriefing: true,
                    togglesBlocks: true,
                    maxResistance: 4
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {},
            "ha:from_lord_blaze": {
                add: {
                    componentGroups: [
                        "ha:lord_fireball"
                    ]
                }
            },
            "ha:start_explode_lord_fireball": {
                add: {
                    componentGroups: [
                        "ha:explode_lord_fireball"
                    ]
                }
            }
        }
    }
});