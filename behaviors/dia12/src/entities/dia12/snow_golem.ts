import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const SnowGolemEntity = BPEntityTemplates.SnowGolemTemplate({
    remove: {
        components: [
            "minecraft:persistent"
        ]
    },
    add: {
        componentsGroups: {
            "ha:persist": [
                new BPEntityComponents.SetPersistent()
            ],

            "ha:variant_end": [
                new BPEntityComponents.SetVariant(1),
                new BPEntityComponents.SetDespawn({
                    despawnFromDistance: {}
                }),
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "resistance",
                            duration: "infinite",
                            amplifier: 3,
                            visible: true,
                            ambient: false
                        }
                    ]
                }),
                new BPEntityComponents.SetShooter({
                    projectiles: [
                        {
                            def: `${MinecraftEntityTypes.Snowball}<ha:variant_end>`
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorRangedAttack({
                    priority: 0,
                    attackInterval: {
                        min: 3,
                        max: 3,
                    },
                    attackRange: {
                        min: 0,
                        max: 50,
                    },
                    rangedFov: 360,
                    inRangeMovementMode: "hold_position",
                    targetInSightTime: 0.1
                }),
                new BPEntityComponents.SetFollowRange({
                    value: 100
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 1,
                    mustSee: true,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other'),
                            ),
                            maxDist: 50
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 2,
                    hurtOwner: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.noneOf(
                                EntityFilters.isFamily('angry_snowgolem', 'other')
                            )
                        }
                    ]
                }),
                new BPEntityComponents.SetTypeFamily({
                    family: [
                        "angry_snowgolem",
                        "mob",
                    ]
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:persist"
                    ]
                }
            },
            "ha:spawned_from_end": {
                add: {
                    componentGroups: [
                        "ha:variant_end"
                    ]
                }
            },
        }
    }
});