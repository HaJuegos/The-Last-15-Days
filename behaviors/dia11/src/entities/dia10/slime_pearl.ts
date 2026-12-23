import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, createBPEntity, EntityFilters, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const SlimePearlEntity = createBPEntity({
    id: "ha:slime_pearl",
    description: {
        runtimeIdentifier: MinecraftEntityTypes.EnderPearl,
        spawnCategory: SpawnCategoryEntities.Ambient,
        isExperimental: false,
        isSummonable: true,
        isSpawneable: false,
    },
    componentsGroups: {
        "ha:no_slimes": [
            new BPEntityComponents.SetProjectile({
                onHit: {
                    stickInGround: {}
                },
                angleOffset: 0,
                anchor: "eye_height",
                offset: [0, 0, 0],
                power: 3.15,
                gravity: 0.035,
                inertia: 1,
                liquidInertia: 1,
                uncertaintyBase: 0,
                uncertaintyMultiplier: 0,
                isolatedPhysics: false,
                ignoredEntities: [
                    MinecraftEntityTypes.Boat,
                    MinecraftEntityTypes.ChestBoat,
                    MinecraftEntityTypes.Minecart,
                    MinecraftEntityTypes.Tnt,
                ]
            }),
        ],
        "ha:brute_slime": [
            new BPEntityComponents.SetProjectile({
                onHit: {
                    stickInGround: {}
                },
                angleOffset: 0,
                anchor: "eye_height",
                offset: [0, 0, 0],
                power: 3.15,
                gravity: 0.022,
                inertia: 1,
                liquidInertia: 1,
                uncertaintyBase: 0,
                uncertaintyMultiplier: 0,
                isolatedPhysics: false,
                ignoredEntities: [
                    MinecraftEntityTypes.Boat,
                    MinecraftEntityTypes.ChestBoat,
                    MinecraftEntityTypes.Minecart,
                    MinecraftEntityTypes.Tnt,
                ]
            })
        ]
    },
    components: [
        new BPEntityComponents.SetProjectile({
            onHit: {
                spawnChance: {
                    firstSpawnCount: 1,
                    firstSpawnChance: 0.35,
                    spawnDefinition: MinecraftEntityTypes.Slime
                },
                removeOnHit: {},
                stickInGround: {}
            },
            angleOffset: 0,
            anchor: "eye_height",
            offset: [0, 0, 0],
            power: 3.15,
            gravity: 0.035,
            inertia: 1,
            liquidInertia: 1,
            uncertaintyBase: 0,
            uncertaintyMultiplier: 0,
            isolatedPhysics: false,
            ignoredEntities: [
                MinecraftEntityTypes.Boat,
                MinecraftEntityTypes.ChestBoat,
                MinecraftEntityTypes.Minecart,
                MinecraftEntityTypes.Tnt,
            ]
        }),
        new BPEntityComponents.SetCollisionBox({
            height: 0.25,
            width: 0.25
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization({
            defaultValues: {
                maxDroppedTicks: 7,
                maxOptimizedDistance: 80.0,
                useMotionPredictionHints: true
            }
        }),
        new BPEntityComponents.SetCannotBeAttacked(),
        new BPEntityComponents.SetFloatsInLiquid(),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPersistent(),
        new BPEntityComponents.SetTickWorld({
            neverDespawn: true,
            radius: 4
        }),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
    ],
    events: {
        "minecraft:entity_spawned": {
            sequence: [
                {
                    filters: EntityFilters.isGameRule('domobspawning', false),
                    add: {
                        componentGroups: [
                            "ha:no_slimes"
                        ]
                    }
                }
            ]
        },
        "ha:spawned_by_brute": {
            add: {
                componentGroups: [
                    "ha:brute_slime"
                ]
            }
        }
    }
});