import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const PhantomEntity = BPEntityTemplates.PhantomTemplate({
    remove: {
        components: [
            "minecraft:burns_in_daylight",
            "minecraft:hurt_on_condition",
            "minecraft:behavior.avoid_mob_type"
        ]
    },
    components: {
        "minecraft:behavior.nearest_attackable_target": new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            reselectTargets: true,
            mustSee: false,
            entityTypes: [
                {
                    filters: EntityFilters.isFamily('player', 'other'),
                    maxDist: 64
                }
            ]
        }),
        "minecraft:behavior.swoop_attack": new BPEntityComponents.SetBehaviorSwoopAttack({
            priority: 0,
            speedMultiplier: 1.9,
            damageReach: 0.2,
            delayRange: {
                min: 0.1,
                max: 0.25
            }
        }),
        "minecraft:behavior.circle_around_anchor": new BPEntityComponents.SetBehaviorCircleAroundAnchor({
            priority: 3,
            speedMultiplier: 1.6,
            radiusChange: 2,
            radiusAdjustmentChance: 0.02,
            heightAdjustmentChance: 0.02,
            goalRadius: 1.5,
            angleChange: 25,
            radiusRange: {
                min: 2,
                max: 10
            },
            heightOffsetRange: {
                min: -3,
                max: 3
            },
            heightAboveTargetRange: {
                min: 1,
                max: 8
            }
        })
    },
    add: {
        components: [
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 3,
                        ambient: false,
                        visible: true
                    }
                ]
            })
        ]
    }
});