import { BPEntityComponents, createBPEntity, EntityFilters, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const NurseNPCEntity = createBPEntity({
    id: "ha:nurse_npc",
    description: {
        spawnCategory: SpawnCategoryEntities.Ambient,
        isSpawneable: true,
        isSummonable: true,
        isExperimental: false
    },
    componentsGroups: {
        "ha:spawned_in_end": [
            new BPEntityComponents.SetHome({ restrictionRadius: 16, restrictionType: "random_movement" }),
            new BPEntityComponents.SetBehaviorGoHome({
                priority: 1,
                goalRadius: 1,
                speedMultiplier: 1.05,
                interval: 2400
            })
        ]
    },
    components: [
        new BPEntityComponents.SetInteract({
            interactions: [
                {
                    onInteract: {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily("player", "other"),
                            EntityFilters.hasEquipment("minecraft:diamond", "hand", "other", "!=")
                        ),
                        event: "ha:trade_incorrect",
                        target: "other"
                    }
                },
                {
                    onInteract: {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily("player", "other"),
                            EntityFilters.hasEquipment("minecraft:diamond", "hand", "other")
                        ),
                        event: "ha:trade_correct",
                        target: "other"
                    },
                    cooldown: 5,
                    interactText: "interact.btn.nurse",
                    useItem: true,
                    hurtItem: 1
                }
            ]
        }),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    onDamage: { filters: EntityFilters.isFamily("player", "other") },
                    cause: "all",
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorAvoidMobType({
            priority: 0,
            entityTypes: { filters: EntityFilters.isFamily("player", "other", "!=") },
            maxDist: 10,
            sprintDistance: 1,
            sprintSpeedMultiplier: 1.15,
            walkSpeedMultiplier: 1.15
        }),
        new BPEntityComponents.SetDweller({
            canFindPoi: true,
            dwellingType: "village",
            canMigrate: true,
            dwellerRole: "inhabitant",
            firstFoundingReward: 5,
            updateIntervalBase: 60,
            updateIntervalVariant: 40
        }),
        new BPEntityComponents.SetBehaviorOpenDoor({
            priority: 8,
            closeDoorAfter: true
        }),
        new BPEntityComponents.SetAnnotationOpenDoor(),
        new BPEntityComponents.SetEquipment({
            table: "loot_tables/entities/custom/nurse_house/nurse_gear.json",
            slotDropChance: [
                { slot: "slot.armor.head", dropChance: 1 },
                { slot: "slot.armor.chest", dropChance: 1 },
                { slot: "slot.weapon.mainhand", dropChance: 1 }
            ]
        }),
        new BPEntityComponents.SetBehaviorHarvestFarmBlock({
            priority: 2,
            speedMultiplier: 0.8,
            searchRange: 16,
            goalRadius: 1.5
        }),
        new BPEntityComponents.SetExperienceReward({
            onDeath: "100"
        }),
        new BPEntityComponents.SetBehaviorMoveTowardsHomeRestriction({
            priority: 3,
            speedMultiplier: 0.6
        }),
        new BPEntityComponents.SetBehaviorFloat({
            priority: 4
        }),
        new BPEntityComponents.SetBehaviorLookAtPlayer({
            priority: 5,
            lookTime: {
                min: 1,
                max: 2
            }
        }),
        new BPEntityComponents.SetBehaviorRandomLookAround({
            priority: 6
        }),
        new BPEntityComponents.SetBehaviorRandomStroll({
            priority: 7,
            speedMultiplier: 0.55
        }),
        new BPEntityComponents.SetBreathable({
            suffocateTime: 0,
            totalSupply: 15
        }),
        new BPEntityComponents.SetCanClimb(),
        new BPEntityComponents.SetCollisionBox({
            height: 1.9,
            width: 0.6
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetHealth({
            max: 200,
            value: 200
        }),
        new BPEntityComponents.SetHurtOnCondition({
            damageConditions: [
                {
                    cause: "lava",
                    damagePerTick: 4,
                    filters: EntityFilters.inLava(true, "self", "==")
                }
            ]
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetMovement({
            value: 0.35
        }),
        new BPEntityComponents.SetMovementBasic(),
        new BPEntityComponents.SetNameable({
            allowNameTagRenaming: false,
            alwaysShow: true
        }),
        new BPEntityComponents.SetNavigationWalk({
            avoidWater: true,
            usingDoorAnnotation: true,
            canOpenDoors: true,
            canPassDoors: true,
            canPathOverWater: true
        }),
        new BPEntityComponents.SetPhysics(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPersistent(),
        new BPEntityComponents.SetTypeFamily({
            family: ["nurse", "player", "mob"]
        })
    ],
    events: {
        "minecraft:entity_spawned": {
            sequence: [
                {
                    filters: EntityFilters.hasBiomeTag("the_end"),
                    add: {
                        componentGroups: ["ha:spawned_in_end"]
                    }
                }
            ]
        }
    },
});
