import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, EntityFilters, MoLang } from "simplified-mojang-jsons";
import { createBPEntity, SpawnCategoryEntities } from "simplified-mojang-jsons";

export const SoulGhastEntity = createBPEntity({
    id: "ha:soul_ghast",
    description: {
        runtimeIdentifier: MinecraftEntityTypes.Ghast,
        spawnCategory: SpawnCategoryEntities.Monster,
        isExperimental: false,
        isSpawneable: true,
        isSummonable: true,
    },
    componentsGroups: {},
    components: [
        new BPEntityComponents.SetShooter({
            projectiles: [
                {
                    def: "ha:soul_fireball"
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorFloat({
            priority: 3
        }),
        new BPEntityComponents.SetBehaviorFloatWander({
            priority: 4,
            floatDuration: {
                min: 2,
                max: 7
            },
            floatWanderHasMoveControl: false,
            randomReselect: true,
            mustReach: true
        }),
        new BPEntityComponents.SetBehaviorHurtByTarget({
            priority: 1
        }),
        new BPEntityComponents.SetBehaviorNearestAttackableTarget({
            priority: 2,
            mustSee: true,
            reselectTargets: true,
            entityTypes: [
                {
                    filters: EntityFilters.isFamily('player', 'other'),
                    maxDist: 40
                }
            ]
        }),
        new BPEntityComponents.SetBehaviorRangedAttack({
            priority: 0,
            attackRange: {
                min: 0,
                max: 64
            },
            attackInterval: {
                min: 2.95,
                max: 2.95
            },
            chargeChargedTrigger: 2.8,
            chargeShootTrigger: 2.95,
            rangedFov: 360,
            inRangeMovementMode: "follow_target"
        }),
        new BPEntityComponents.SetBreathable({
            suffocateTime: 0,
            totalSupply: 15
        }),
        new BPEntityComponents.SetCanFly(),
        new BPEntityComponents.SetCannotBeAttacked(),
        new BPEntityComponents.SetCollisionBox({
            height: 3.65,
            width: 4.8
        }),
        new BPEntityComponents.SetConditionalBandwidthOptimization(),
        new BPEntityComponents.SetDamageSensor({
            triggers: [
                {
                    cause: "fall",
                    dealsDamage: "no"
                }
            ]
        }),
        new BPEntityComponents.SetDespawn({
            despawnFromDistance: {}
        }),
        new BPEntityComponents.SetExperienceReward({
            onDeath: `${MoLang.lastHitByPlayer()} ? Math.random(10, 30) : 0`
        }),
        new BPEntityComponents.SetFireImmune(),
        new BPEntityComponents.SetFollowRange({
            value: 64
        }),
        new BPEntityComponents.SetHealth({
            value: 100,
            max: 100
        }),
        new BPEntityComponents.SetIsHiddenWhenInvisible(),
        new BPEntityComponents.SetJumpStatic(),
        new BPEntityComponents.SetLoot({
            table: "loot_tables/entities/custom/soul_ghast.json"
        }),
        new BPEntityComponents.SetMovement({
            value: 0.045
        }),
        new BPEntityComponents.SetNavigationFloat({
            canPathOverWater: true,
            usingDoorAnnotation: true,
            canPathFromAir: true
        }),
        new BPEntityComponents.SetPushableByEntity(),
        new BPEntityComponents.SetPushableByBlock(),
        new BPEntityComponents.SetTypeFamily({
            family: [
                "soul_ghast",
                "ghast",
                "monster",
                "mob"
            ]
        }),
    ],
    events: {
        "minecraft:entity_spawned": {}
    }
});