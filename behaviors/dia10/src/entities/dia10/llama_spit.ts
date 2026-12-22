import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const LlamaSpitEntity = BPEntityTemplates.LlamaSpitTemplate({
    components: {
        "minecraft:projectile": new BPEntityComponents.SetProjectile({
            onHit: {
                impactDamage: {
                    applyKnockbackToBlockingTargets: true,
                    damage: {
                        min: 100,
                        max: 100
                    },
                    knockback: false
                },
                removeOnHit: {}
            },
            anchor: "eye_height",
            gravity: 0.01,
            inertia: 1,
            liquidInertia: 1,
            offset: [0, 0.1, 0],
            isDangerous: true,
            isolatedPhysics: false,
            reflectOnHurt: true,
            multipleTargets: true,
            shouldBounce: "no",
            stopOnHurt: true,
            power: 3,
            uncertaintyBase: 0,
            uncertaintyMultiplier: 0
        })
    }
});