import { BPEntityComponents, createBPEntity, EntityFilters, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const CrystalMobsGenerator = createBPEntity({
    id: "ha:crystal_llama_generator",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        isSpawneable: false,
        isSummonable: true,
        isExperimental: false
    },
    properties: {
        "ha:already_spawn_llamas": {
            default: true,
            type: "bool",
            clientSync: true
        }
    },
    componentsGroups: {
        "ha:despawn": [
            new BPEntityComponents.SetInstantDespawn()
        ],
        "ha:spawned_llama": [
            new BPEntityComponents.SetSpawnEntity({
                entities: [
                    {
                        minWaitTime: 90,
                        maxWaitTime: 120,
                        numToSpawn: 1,
                        singleUse: false,
                        shouldLeash: true,
                        spawnEntity: "minecraft:llama",
                        spawnEvent: "ha:spawned_from_end"
                    }
                ]
            })
        ],
        "ha:spawned_trader_llama": [
            new BPEntityComponents.SetSpawnEntity({
                entities: [
                    {
                        minWaitTime: 90,
                        maxWaitTime: 120,
                        numToSpawn: 1,
                        singleUse: false,
                        shouldLeash: true,
                        spawnEntity: "minecraft:trader_llama",
                        spawnEvent: "ha:spawned_from_end"
                    }
                ]
            })
        ]
    },
    components: [
        new BPEntityComponents.SetTypeFamily({
            family: ["crystal_generator", "pacified", "inanimate", "mob"]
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
        new BPEntityComponents.SetPhysics({ hasCollision: true, hasGravity: false }),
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
            sequence: [
                {
                    setProperty: { "ha:already_spawn_llamas": true }
                },
                {
                    queueCommand: {
                        command: ["summon llama ~~~ 0 0 ha:spawned_from_end"]
                    }
                },
                {
                    randomize: [
                        {
                            weight: 1,
                            add: {
                                componentGroups: ["ha:spawned_llama"]
                            }
                        },
                        {
                            weight: 1,
                            add: {
                                componentGroups: ["ha:spawned_trader_llama"]
                            }
                        }
                    ]
                }
            ]
        },
        "ha:start_despawn": {
            setProperty: { "ha:already_spawn_llamas": false },
            remove: {
                componentGroups: ["ha:spawned_llama", "ha:spawned_trader_llama"]
            },
            add: {
                componentGroups: ["ha:despawn"]
            }
        },
        "ha:set_manual_llamas": {
            sequence: [
                {
                    filters: EntityFilters.boolProperty("ha:already_spawn_llamas", false),
                    setProperty: { "ha:already_spawn_llamas": true },
                    add: {
                        componentGroups: ["ha:spawned_llama", "ha:spawned_trader_llama"]
                    }
                }
            ]
        },
        "ha:remove_spawn_llamas": {
            setProperty: { "ha:already_spawn_llamas": false },
            remove: {
                componentGroups: ["ha:spawned_llama", "ha:spawned_trader_llama"]
            }
        }
    },
});
