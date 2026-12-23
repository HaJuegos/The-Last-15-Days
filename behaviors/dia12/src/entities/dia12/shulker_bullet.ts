import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const ShulkerBulletEntity = BPEntityTemplates.ShulkerBulletTemplate({
    components: {
        "minecraft:projectile": new BPEntityComponents.SetProjectile({
            onHit: {
                impactDamage: {
                    applyKnockbackToBlockingTargets: true,
                    damage: {
                        min: 4,
                        max: 4
                    },
                    knockback: true
                },
                mobEffect: {
                    effects: [
                        {
                            effect: "levitation",
                            amplifier: 0,
                            durationeasy: 200,
                            durationnormal: 200,
                            durationhard: 200,
                        }
                    ]
                },
                particleOnHit: {
                    onOtherHit: true,
                    particleType: "largeexplode"
                }
            },
            anchor: "eye_height",
            critParticleOnHurt: true,
            homing: true,
            destroyOnHurt: true,
            gravity: 0.05,
            hitSound: "bullet.hit",
            offset: [0, -0.1, 0],
            power: 3,
            shouldBounce: "if_no_damage_dealt",
            uncertaintyBase: 0,
            uncertaintyMultiplier: 0,
            isolatedPhysics: false
        })
    }
});