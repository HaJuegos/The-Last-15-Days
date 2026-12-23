import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const ShulkerEntity = BPEntityTemplates.ShulkerTemplate({
    components: {
        "minecraft:behavior.ranged_attack": new BPEntityComponents.SetBehaviorRangedAttack({
            priority: 0,
            attackInterval: {
                min: 2,
                max: 4,
            },
            attackRange: {
                min: 0,
                max: 100
            },
            inRangeMovementMode: "hold_position",
            rangedFov: 360,
            targetInSightTime: 0.1
        })
    },
    add: {
        components: [
            new BPEntityComponents.SetSpawnEntity({
                entities: [
                    {
                        filters: EntityFilters.hasBiomeTag('the_end'),
                        minWaitTime: 300,
                        maxWaitTime: 300,
                        numToSpawn: 1,
                        shouldLeash: false,
                        singleUse: false,
                        spawnEntity: "minecraft:phantom",
                        spawnEvent: "minecraft:entity_spawned"
                    },
                    {
                        filters: EntityFilters.hasBiomeTag('the_end'),
                        minWaitTime: 300,
                        maxWaitTime: 300,
                        numToSpawn: 1,
                        shouldLeash: false,
                        singleUse: false,
                        spawnEntity: "minecraft:vex",
                        spawnEvent: "ha:spawned_from_shulker"
                    },
                    {
                        filters: EntityFilters.hasBiomeTag('the_end'),
                        minWaitTime: 300,
                        maxWaitTime: 300,
                        numToSpawn: 1,
                        shouldLeash: false,
                        singleUse: false,
                        spawnEntity: "minecraft:allay",
                        spawnEvent: "ha:spawned_from_shulker"
                    }
                ]
            })
        ]
    }
});