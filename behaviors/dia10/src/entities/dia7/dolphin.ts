import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const DolphinEntity = BPEntityTemplates.DolphinTemplate({
    remove: {
        componentsGroups: {
            dolphin_adult: [
                "minecraft:behavior.melee_box_attack"
            ],
            dolphin_baby: [
                "minecraft:behavior.panic"
            ]
        },
        components: [
            "minecraft:behavior.hurt_by_target"
        ]
    },
    add: {
        components: [
            new BPEntityComponents.SetBehaviorMeleeAttack({
                priority: 0,
                canSpreadOnFire: true,
                cooldownTime: 2,
                meleeFov: 360,
                reachMultiplier: 2,
                trackTarget: true,
                requireCompletePath: true
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                reselectTargets: true,
                mustSee: true,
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
            })
        ]
    }
});