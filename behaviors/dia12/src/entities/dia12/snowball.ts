import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const SnowballEntity = BPEntityTemplates.SnowballTemplate({
    add: {
        componentsGroups: {
            "ha:snowman_end": [
                new BPEntityComponents.SetProjectile({
                    onHit: {
                        impactDamage: {
                            applyKnockbackToBlockingTargets: true,
                            damage: {
                                min: 90,
                                max: 90
                            },
                            knockback: true,
                            deathMessageOverride: "death.attack.thrown"
                        },
                        particleOnHit: {
                            numParticles: 6,
                            onOtherHit: true,
                            onEntityHit: true,
                            particleType: "snowballpoof"
                        },
                        removeOnHit: {}
                    },
                    anchor: "eye_height",
                    angleOffset: 0,
                    offset: [0, -0.1, 0],
                    gravity: 0.025,
                    power: 4,
                    isolatedPhysics: false
                })
            ]
        },
        events: {
            "ha:variant_end": {
                add: {
                    componentGroups: [
                        "ha:snowman_end"
                    ]
                }
            }
        }
    }
});