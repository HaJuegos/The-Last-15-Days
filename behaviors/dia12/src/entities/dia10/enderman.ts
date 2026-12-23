import { MinecraftBlockTypes, MinecraftItemTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

/**
 * Lista de bloques ignorados que no rompe la oveja.
 * @type {Set<MinecraftBlockTypes>}
 */
const excludeBlocks: Set<MinecraftBlockTypes> = new Set([
    MinecraftBlockTypes.Bedrock,
    MinecraftBlockTypes.CommandBlock,
    MinecraftBlockTypes.ChainCommandBlock,
    MinecraftBlockTypes.RepeatingCommandBlock,
    MinecraftBlockTypes.Barrier,
    MinecraftBlockTypes.Air
]);

export const EndermanEntity = BPEntityTemplates.EndermanTemplate({
    remove: {
        componentsGroups: {
            "minecraft:enderman_calm": [
                "minecraft:on_target_acquired"
            ],
            "minecraft:enderman_angry": [
                "minecraft:behavior.melee_box_attack",
            ],
            "minecraft:riding": {},
            "minecraft:not_riding": {},
        },
        components: [
            "minecraft:hurt_on_condition",
            "minecraft:behavior.hurt_by_target",
            "minecraft:behavior.nearest_attackable_target",
            "minecraft:navigation.walk",
            "minecraft:behavior.place_block",
            "minecraft:behavior.take_block",
            "minecraft:teleport",
            "minecraft:looked_at",
        ]
    },
    components: {
        "minecraft:loot": new BPEntityComponents.SetLoot({
            table: "loot_tables/entities/custom/cautious_drops/enderman.json"
        })
    },
    add: {
        components: [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 4,
                        visible: true,
                        ambient: false,
                    },
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 1,
                        visible: true,
                        ambient: false,
                    },
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 1,
                        visible: true,
                        ambient: false,
                    }
                ]
            }),
            new BPEntityComponents.SetFloatsInLiquid(),
            new BPEntityComponents.SetBehaviorFloat({
                priority: 14
            }),
            new BPEntityComponents.SetBehaviorRiseToLiquidLevel({
                priority: 14,
                liquidYOffset: 0.01,
                riseDelta: 0.1,
                sinkDelta: 0.1
            }),
            new BPEntityComponents.SetOnTargetAcquired({
                event: "minecraft:become_angry",
                target: "self"
            }),
            new BPEntityComponents.SetOnTargetEscape({
                event: "minecraft:on_calm",
                target: "self"
            }),
            new BPEntityComponents.SetGroupSize({
                radius: 20,
                filters: EntityFilters.isFamily('enderman', 'other')
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                meleeFov: 360,
                cooldownTime: 2,
                horizontalReach: 2,
                trackTarget: true
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true,
                entityTypes: [
                    {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('enderman', 'other'),
                            EntityFilters.allOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.hasEquipment('ha:cautious_helmet', 'head', 'other'),
                            ),
                        )
                    }
                ]
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: false,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.hasEquipment('ha:cautious_helmet', 'head', 'other', 'not'),
                        ),
                        maxDist: 40,
                        reevaluateDescription: true
                    },
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                            EntityFilters.isFamily('endermite', 'other')
                        ),
                        maxDist: 40
                    }
                ]
            }),
            new BPEntityComponents.SetLookedAt({
                searchRadius: 64,
                setTarget: "once_and_stop_scanning",
                findPlayersOnly: true,
                minLookedAtDuration: 0.25,
                filters: EntityFilters.noneOf(
                    EntityFilters.hasEquipment(MinecraftItemTypes.CarvedPumpkin, 'head', 'other'),
                    EntityFilters.hasEquipment("ha:cautious_helmet", 'head', 'other'),
                )
            }),
            new BPEntityComponents.SetUnderwaterMovement({
                value: 0.15
            }),
            new BPEntityComponents.SetLavaMovement({
                value: 0.2
            }),
            new BPEntityComponents.SetNavigationWalk({
                avoidDamageBlocks: false,
                avoidPortals: true,
                canSwim: true,
                canFloat: true,
                canJump: true,
                canSink: true,
                canWalk: true,
                canPathOverWater: true,
                canWalkInLava: true,
                canPathOverLava: true
            }),
            new BPEntityComponents.SetFireImmune(),
            new BPEntityComponents.SetTeleport({
                canTeleportIntoLiquid: true,
                randomTeleports: true,
                maxRandomTeleportTime: 30,
                randomTeleportCube: [
                    32,
                    32,
                    32
                ],
                targetDistance: 16,
                targetTeleportChance: 0.05,
                lightTeleportChance: 0.05,
                teleportsOnProjectileHit: true
            }),
            new BPEntityComponents.SetBehaviorPlaceBlock({
                priority: 10,
                xzRange: { min: -1, max: 1 },
                yRange: { min: 0, max: 1 },
                chance: 0.2
            }),
            new BPEntityComponents.SetBehaviorTakeBlock({
                priority: 11,
                xzRange: { min: -1, max: 1 },
                yRange: { min: 0, max: 1 },
                chance: 0.3,
                blocks: Object.values(MinecraftBlockTypes).filter((b) => {
                    return !excludeBlocks.has(b);
                })
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "drowning",
                        dealsDamage: "no"
                    }
                ]
            })
        ]
    }
});