import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const SilverFishEntity = BPEntityTemplates.SilverfishTemplate({
    remove: {
        componentsGroups: {
            "minecraft:silverfish_angry": [
                "minecraft:behavior.melee_box_attack"
            ]
        },
        components: [
            "minecraft:hurt_on_condition"
        ]
    },
    componentsGroups: {
        "minecraft:silverfish_angry": {
            "minecraft:angry": new BPEntityComponents.SetAngry({
                broadcastAnger: true,
                broadcastAngerWhenDying: true,
                broadcastAngerOnAttack: true,
                broadcastAngerOnBeingAttacked: true,
                broadcastTargets: ["silverfish", "endermite"],
                broadcastRange: 20,
                duration: 40,
                filters: EntityFilters.noneOf(
                    EntityFilters.isFamily('silverfish', 'other'),
                    EntityFilters.isFamily('endermite', 'other'),
                ),
                calmEvent: {
                    event: "minecraft:on_calm",
                    target: "self"
                }
            })
        }
    },
    components: {
        "minecraft:attack": new BPEntityComponents.SetAttack({
            damage: 20
        }),
        "minecraft:behavior.nearest_attackable_target": new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            reselectTargets: true,
            mustSee: false,
            entityTypes: [
                {
                    filters: EntityFilters.anyOf(
                        EntityFilters.isFamily('player', 'other'),
                        EntityFilters.isFamily('snowgolem', 'other'),
                        EntityFilters.isFamily('irongolem', 'other'),
                    ),
                    maxDist: 64
                }
            ]
        }),
        "minecraft:health": new BPEntityComponents.SetHealth({
            value: 120,
            max: 120
        }),
        "minecraft:behavior.hurt_by_target": new BPEntityComponents.SetBehaviorHurtByTarget({
            priority: 1
        })
    },
    add: {
        components: [
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                cooldownTime: 0.75,
                horizontalReach: 2,
                meleeFov: 360,
                speedMultiplier: 1.15,
                trackTarget: true,
                requireCompletePath: true
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetGroupSize({
                radius: 100,
                filters: EntityFilters.anyOf(
                    EntityFilters.isFamily('silverfish', 'other'),
                    EntityFilters.isFamily('endermite', 'other')
                )
            })
        ]
    }
});