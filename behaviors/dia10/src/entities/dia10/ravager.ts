import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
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

export const RavagerEntity = BPEntityTemplates.RavagerTemplate({
    properties: {
        "ha:is_glow": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    components: {
        "minecraft:loot": new BPEntityComponents.SetLoot({
            table: "loot_tables/entities/custom/cautious_drops/ravager.json"
        })
    },
    add: {
        componentsGroups: {
            "ha:timer_glowing": [
                new BPEntityComponents.SetBehaviorTimerFlagOne({
                    priority: 0,
                    cooldownRange: {
                        min: 0,
                        max: 0
                    },
                    durationRange: {
                        min: 10,
                        max: 10
                    },
                    onEnd: {
                        event: "ha:remove_glow",
                        target: "self"
                    }
                })
            ],
        },
        components: [
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.isFamily('bomber_pillager', 'other')
                        },
                        cause: "all",
                        dealsDamage: "no"
                    }
                ]
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                entityTypes: [
                    {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('illager', 'other'),
                            EntityFilters.isFamily('witch', 'other')
                        )
                    }
                ]
            }),
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 1,
                        visible: true,
                        ambient: false
                    },
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 8,
                        visible: true,
                        ambient: false
                    },
                    {
                        effect: "jump_boost",
                        duration: "infinite",
                        amplifier: 0,
                        visible: true,
                        ambient: false
                    },
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 2,
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetBreakBlocks({
                breakableBlocks: Object.values(MinecraftBlockTypes).filter((b) => {
                    return !excludeBlocks.has(b);
                })
            }),
            new BPEntityComponents.SetReflectProjectiles({
                reflectedProjectiles: [
                    "xp_bottle",
                    "thrown_trident",
                    "shulker_bullet",
                    "dragon_fireball",
                    "arrow",
                    "snowball",
                    "egg",
                    "fireball",
                    "splash_potion",
                    "ender_pearl",
                    "wither_skull",
                    "wither_skull_dangerous",
                    "small_fireball",
                    "lingering_potion",
                    "llama_spit",
                    "fireworks_rocket",
                    "fishing_hook",
                    "wind_charge_projectile",
                    "breeze_wind_charge_projectile",

                    "ha:dynamite",
                    "ha:slime_pearl",
                    "ha:soul_fireball"
                ],
                azimuthAngle: "180.0 + Math.random(-20.0, 20.0)",
                reflectionScale: "0.5"
            }),
        ],
        events: {
            "ha:set_glow": {
                setProperty: {
                    "ha:is_glow": true
                },
                add: {
                    componentGroups: [
                        "ha:timer_glowing"
                    ]
                }
            },
            "ha:remove_glow": {
                setProperty: {
                    "ha:is_glow": false
                },
                remove: {
                    componentGroups: [
                        "ha:timer_glowing"
                    ]
                }
            },
        }
    }
});