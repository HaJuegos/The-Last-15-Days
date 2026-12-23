import { BPEntityComponents, createBPEntity, EntityFilters, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const BearTrapEntity = createBPEntity({
    id: "ha:bear_trap",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        isSpawneable: false,
        isSummonable: true,
        isExperimental: false
    },
    componentsGroups: {
        "ha:despawn": [
            new BPEntityComponents.SetInstantDespawn()
        ]
    },
    components: [
        new BPEntityComponents.SetPersistent(),
        new BPEntityComponents.SetAttack({ damage: 2 }),
        new BPEntityComponents.SetAreaAttack({
            cause: "entity_attack",
            damageCooldown: 3,
            damagePerTick: 1,
            damageRange: 1.25,
            entityFilter: {
                test: "is_family",
                subject: "other",
                value: "player"
            }
        }),
        new BPEntityComponents.SetTypeFamily({
            family: ["bear_trap", "pacified", "inanimate", "mob"]
        }),
        new BPEntityComponents.SetHealth({
            value: 1,
            max: 1,
            min: 1
        }),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    cause: "all",
                    onDamage: {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily("player", "other"),
                            EntityFilters.isFamily("player", "damager")
                        ),
                        event: "ha:death_players",
                        target: "self"
                    },
                    dealsDamage: "no"
                },
                {
                    cause: "all",
                    onDamage: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily("player", "other"),
                            EntityFilters.isFamily("player", "damager")
                        )
                    },
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetCollisionBox({ height: 0.5, width: 1 }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetTransient(),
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
        "minecraft:entity_spawned": {},
        "ha:death_players": {
            queueCommand: {
                command: ["playsound mob.bear_trap.start_attack @a ~~~"]
            },
            add: {
                componentGroups: ["ha:despawn"]
            }
        },
        "ha:start_despawn": {
            add: {
                componentGroups: ["ha:despawn"]
            }
        }
    },
});