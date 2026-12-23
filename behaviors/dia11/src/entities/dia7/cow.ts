import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const CowEntity = BPEntityTemplates.CowTemplate({
    remove: {
        components: [
            "minecraft:behavior.panic"
        ]
    },
    add: {
        components: [
            new BPEntityComponents.SetAttack({
                damage: 2
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                cooldownTime: 1.35,
                horizontalReach: 2,
                meleeFov: 360,
                requireCompletePath: true,
                trackTarget: true
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: true,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 30
                    }
                ]
            }),
            new BPEntityComponents.SetBehaviorKnockbackRoar({
                priority: 3,
                duration: 1,
                attackTime: 0.5,
                knockbackDamage: 2,
                knockbackHorizontalStrength: 100,
                knockbackVerticalStrength: 4,
                knockbackRange: 10,
                damageFilters: EntityFilters.isFamily('sheep', 'other'),
                knockbackFilters: EntityFilters.allOf(
                    EntityFilters.isFamily('cow', 'other', '!=')
                ),
                cooldownTime: 20
            }),
            new BPEntityComponents.SetKnockbackResistance({
                value: 99999
            })
        ]
    }
});