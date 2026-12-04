import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, createBPEntity, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const SoulFireballEntity = createBPEntity({
    id: "ha:soul_fireball",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        runtimeIdentifier: MinecraftEntityTypes.Fireball,
        isExperimental: false,
        isSummonable: true,
        isSpawneable: false
    },
    componentsGroups: {
        "ha:explode": [
            new BPEntityComponents.SetExplode({
                causesFire: true,
                fireAffectedByGriefing: true,
                fuseLit: true,
                power: 3,
                destroyAffectedByGriefing: true,
                fuseLength: 0,
                maxResistance: 4.0,
                allowUnderwater: true
            })
        ]
    },
    components: [
        new BPEntityComponents.SetProjectile({
            onHit: {
                definitionEvent: {
                    affectProjectile: true,
                    eventTrigger: {
                        event: "minecraft:explode",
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
                }
            },
            anchor: "middle",
            gravity: 0.0,
            catchFire: false,
            spreadFire: false,
            inertia: 1,
            liquidInertia: 1,
            offset: [0, -1.5, 0],
            power: 1.6,
            reflectOnHurt: true,
            uncertaintyBase: 0,
            uncertaintyMultiplier: 0,
            isolatedPhysics: false,
            ignoredEntities: [
                "boat",
                "chest_boat",
                "minecart"
            ]
        }),
        new BPEntityComponents.SetCollisionBox({
            height: 2.25,
            width: 1.5
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 7,
                maxOptimizedDistance: 80.0,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "soul_fireball",
                "fireball",
                "projectile",
            ]
        }),
        new BPEntityComponents.SetDimensionBound(),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetCannotBeAttacked(),
        new BPEntityComponents.SetTransient(),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    cause: "all",
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetHealth({
            value: 1,
            min: 1,
            max: 1
        })
    ],
    events: {
        "minecraft:entity_spawned": {},
        "minecraft:explode": {
            add: {
                componentGroups: [
                    "ha:explode"
                ]
            }
        }
    }
});