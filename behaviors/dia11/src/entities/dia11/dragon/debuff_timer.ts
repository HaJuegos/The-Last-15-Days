import { BPEntityComponents, createBPEntity, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const DebuffTimerEntity = createBPEntity({
    id: "ha:debuff_timer",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        isSpawneable: false,
        isSummonable: true,
        isExperimental: false
    },
    componentsGroups: {
        "ha:despawn": [
            new BPEntityComponents.SetInstantDespawn()
        ],
        "ha:nausea_variant": [
            new BPEntityComponents.SetVariant({ value: 0 })
        ],
        "ha:conduit_variant": [
            new BPEntityComponents.SetVariant({ value: 1 })
        ],
        "ha:totem_variant": [
            new BPEntityComponents.SetVariant({ value: 2 })
        ],
        "ha:items_variant": [
            new BPEntityComponents.SetVariant({ value: 3 })
        ]
    },
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["debuff_mob", "pacified", "inanimate", "mob"]
        }),
        new BPEntityComponents.SetHealth({
            value: 1,
            max: 1,
            min: 1
        }),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                { cause: "all", dealsDamage: "no" }
            ]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.5, width: 0.5 }),
        new BPEntityComponents.SetPhysics({ hasCollision: false, hasGravity: false }),
        new BPEntityComponents.SetPersistent(),
        new BPEntityComponents.SetTickWorld({ neverDespawn: true, radius: 4 }),
        new BPEntityComponents.SetKnockbackResistance({ value: 99999 }),
        new BPEntityComponents.SetCannotBeAttacked(),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 7,
                maxOptimizedDistance: 80,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetDimensionBound()
    ],
    events: {
        "minecraft:entity_spawned": {
            randomize: [
                { weight: 1, trigger: "ha:spawn_nauseas_debuff" },
                { weight: 1, trigger: "ha:spawn_conduit_debuff" },
                { weight: 1, trigger: "ha:spawn_totem_debuff" },
                { weight: 1, trigger: "ha:spawn_items_debuff" }
            ]
        },
        "ha:start_despawn": {
            add: {
                componentGroups: ["ha:despawn"]
            }
        },
        "ha:spawn_nauseas_debuff": {
            add: {
                componentGroups: ["ha:nausea_variant"]
            }
        },
        "ha:spawn_conduit_debuff": {
            add: {
                componentGroups: ["ha:conduit_variant"]
            }
        },
        "ha:spawn_totem_debuff": {
            add: {
                componentGroups: ["ha:totem_variant"]
            }
        },
        "ha:spawn_items_debuff": {
            add: {
                componentGroups: ["ha:items_variant"]
            }
        }
    },
});