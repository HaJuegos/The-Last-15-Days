import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";
import * as vanilla from "@minecraft/vanilla-data";

/**
 * Niveles base de los eventos debuffs a aplicar.
 * @type {{name: string, movement: number, scale: number, multi: number, walk: number}[]}
 * @author HaJuegos - 19-12-2026
 */
const debuffsLvls: { name: string, movement: number, scale: number, multi: number, walk: number; }[] = [
    { name: "normal", movement: 0.1, scale: 1, multi: 1, walk: 0 },
    { name: "one", movement: 0.095, scale: 1.25, multi: 1.5, walk: 0 },
    { name: "two", movement: 0.09, scale: 1.5, multi: 2, walk: 0.005 },
    { name: "three", movement: 0.085, scale: 1.75, multi: 3, walk: 0.01 },
    { name: "four", movement: 0.08, scale: 2.0, multi: 4.5, walk: 0.015 },
    { name: "five", movement: 0.075, scale: 2.25, multi: 6, walk: 0.02 },
    { name: "six", movement: 0.07, scale: 2.5, multi: 8, walk: 0.03 },
];

/**
 * Lista de grupos de componentes de debuffs a aplicar.
 * @type {Record<string, any[]>}
 * @author HaJuegos - 19-12-2026
 */
const debuffsGroups: Record<string, any[]> = {};

/**
 * Lista de eventos de componentes de debuffs a aplicar y eliminar.
 * @type {Record<string, any>}
 * @author HaJuegos - 19-12-2026
 */
const debuffsEvents: Record<string, any> = {};

debuffsLvls.forEach(lvl => {
    const multi = (v: number) => +(v * lvl.multi).toFixed(6);

    debuffsGroups[`ha:colossus_${lvl.name}`] = [
        new BPEntityComponents.SetMovement({ value: lvl.movement }),
        new BPEntityComponents.SetScale({ value: lvl.scale })
    ];

    debuffsGroups[`ha:soul_${lvl.name}`] = [
        new BPEntityComponents.SetExhaustionValues({
            heal: multi(6.0),
            jump: multi(0.05),
            sprintJump: multi(0.2),
            mine: multi(0.005),
            attack: multi(0.1),
            damage: multi(0.1),
            walk: lvl.walk,
            sprint: multi(0.1),
            swim: multi(0.01),
            lunge: multi(4.0)
        })
    ];

    for (const type of ["colossus", "soul"]) {
        debuffsEvents[`ha:set_${type}_${lvl.name}`] = {
            remove: {
                componentGroups: debuffsLvls.filter(o => o.name != lvl.name).map(o => `ha:${type}_${o.name}`)
            },
            add: {
                componentGroups: [`ha:${type}_${lvl.name}`]
            }
        };
    }
});

/**
 * Lista de variantes a considerar de la armadura sneaky.
 * @type {{ id: string, domain: Parameters<typeof EntityFilters.hasEquipment>[1], onEquip?: string, onOffEquip?: string; }[]}
 * @author HaJuegos - 23-12-2026
 */
const cautiousArmor: { id: string, domain: Parameters<typeof EntityFilters.hasEquipment>[1], onEquip?: string, onOffEquip?: string; }[] = [
    { id: "helmet", domain: "head" },
    { id: "chestplate", domain: "torso", onEquip: "resistance 12 3", onOffEquip: "weakness 12 1" },
    { id: "leggings", domain: "leg", onEquip: "haste 12 2", onOffEquip: "mining_fatigue 12 0" },
    { id: "boots", domain: "feet", onEquip: "speed 12 1", onOffEquip: "slowness 12 1" }
] as const;

/**
 * Trigger finales a ejecutar en el envioriment.
 * @type {any[]}
 * @author HaJuegos - 23-12-2026
 */
const armorTriggers: any[] = [];

/**
 * Eventos finales a ejecutar en la entidad.
 * @type {Record<string, any>}
 * @author HaJuegos - 23-12-2026
 */
const armorEvents: Record<string, any> = {};

const hasAll: ReturnType<typeof EntityFilters.hasEquipment>[] = [];
const missingAny: ReturnType<typeof EntityFilters.hasEquipment>[] = [];

cautiousArmor.forEach((piece) => {
    const item = `ha:cautious_${piece.id}`;
    const has = EntityFilters.hasEquipment(item, piece.domain);
    const not = EntityFilters.hasEquipment(item, piece.domain, "self", "not");

    hasAll.push(has);
    missingAny.push(not);

    if (!piece.onEquip) return;

    armorTriggers.push(
        { filters: has, target: "self", event: `ha:has_cautious_${piece.id}` },
        { filters: not, target: "self", event: `ha:remove_cautious_${piece.id}` }
    );

    armorEvents[`ha:has_cautious_${piece.id}`] = {
        queueCommand: { command: [`effect @s ${piece.onEquip} true`] }
    };
    armorEvents[`ha:remove_cautious_${piece.id}`] = {
        queueCommand: { command: [`effect @s ${piece.onOffEquip} true`] }
    };
});

Object.assign(armorEvents["ha:has_cautious_chestplate"], {
    remove: { componentGroups: ["ha:remove_armor_knockback"] },
    add: { componentGroups: ["ha:armor_knockback"] }
});

Object.assign(armorEvents["ha:remove_cautious_chestplate"], {
    remove: { componentGroups: ["ha:armor_knockback"] },
    add: { componentGroups: ["ha:remove_armor_knockback"] }
});

armorTriggers.push(
    { filters: EntityFilters.allOf(...hasAll), target: "self", event: "ha:has_full_cautious_armor" },
    { filters: EntityFilters.anyOf(...missingAny), target: "self", event: "ha:remove_full_cautious_armor" }
);

armorEvents["ha:has_full_cautious_armor"] = {
    queueCommand: {
        command: ["effect @s health_boost 12 9 true"]
    }
};

armorEvents["ha:remove_full_cautious_armor"] = {
    sequence: [
        {
            filters: EntityFilters.hasBiomeTag('the_end'),
            queueCommand: {
                command: ["effect @s fatal_poison 12 1 true"]
            }
        }
    ]
};


export const MainPlyEntity = BPEntityTemplates.PlayerTemplate({
    properties: {
        "ha:damage_biome": {
            type: "enum",
            clientSync: true,
            default: "none",
            values: [
                "cold",
                "warm",
                "none",
            ]
        },
        "ha:start_damage_biome": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    animations: {
        "spawn_system": {
            idAnimation: "controller.animation.player.spawned_day"
        }
    },
    components: {
        "minecraft:environment_sensor": new BPEntityComponents.SetEnvironmentSensor({
            triggers: [
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasMobEffect('bad_omen'),
                        EntityFilters.isInVillage()
                    ),
                    event: "minecraft:gain_raid_omen"
                },

                // Para el sensor de dormir
                {
                    filters: EntityFilters.isSleeping(),
                    event: "ha:player_in_bed",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.isSleeping(false),
                        EntityFilters.hasTag('inBed')
                    ),
                    event: "ha:player_off_bed",
                    target: "self"
                },

                // Sensor de temperatura
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasTag('hasDamageBiome', 'self', 'not'),
                        EntityFilters.enumProperty('ha:damage_biome', 'none'),
                        EntityFilters.anyOf(
                            EntityFilters.isTemperatureType('cold'),
                            EntityFilters.isTemperatureType('ocean')
                        ),
                    ),
                    event: "ha:start_cooldown_biome_damage_cold",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.hasTag('hasDamageBiome', 'self', 'not'),
                        EntityFilters.enumProperty('ha:damage_biome', 'none'),
                        EntityFilters.anyOf(
                            EntityFilters.isTemperatureType('warm'),
                        ),
                    ),
                    event: "ha:start_cooldown_biome_damage_fire",
                    target: "self"
                },
                {
                    filters: EntityFilters.allOf(
                        EntityFilters.enumProperty('ha:damage_biome', 'none', 'self', '!='),
                        EntityFilters.anyOf(
                            EntityFilters.hasTag('crownInInv', 'self'),
                            EntityFilters.noneOf(
                                EntityFilters.isTemperatureType('cold'),
                                EntityFilters.isTemperatureType('ocean'),
                                EntityFilters.isTemperatureType('warm'),
                            )
                        )
                    ),
                    event: "ha:remove_biome_damage",
                    target: "self"
                },

                // Sensor armadura
                ...armorTriggers,
            ]
        }),
        "minecraft:insomnia": new BPEntityComponents.SetInsomnia({
            daysUntilInsomnia: 1
        })
    },
    add: {
        componentsGroups: {
            "ha:normal_mode": [
                new BPEntityComponents.SetVariant({
                    value: 0
                })
            ],
            "ha:in_trap_bear": [
                new BPEntityComponents.SetVariant({
                    value: 1
                })
            ],

            "ha:start_biome_damage_cooldown": [
                new BPEntityComponents.SetTimer({
                    time: {
                        min: 120,
                        max: 120,
                    },
                    looping: false,
                    timeDownEvent: {
                        event: "ha:start_damage_biome",
                        target: "self"
                    }
                })
            ],

            "ha:normal_breath": [
                new BPEntityComponents.SetBreathable({
                    totalSupply: 15,
                    suffocateTime: -1,
                    inhaleTime: 3.75,
                    generatesBubbles: false
                })
            ],
            "ha:remove_breath": [
                new BPEntityComponents.SetBreathable({
                    totalSupply: 0,
                    suffocateTime: -1,
                    inhaleTime: 3.75,
                    generatesBubbles: false
                })
            ],

            "ha:armor_knockback": [
                new BPEntityComponents.SetKnockbackResistance({
                    value: 0.35
                })
            ],
            "ha:remove_armor_knockback": [
                new BPEntityComponents.SetKnockbackResistance({
                    value: 0
                })
            ],

            ...debuffsGroups,
        },
        components: [
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "void",
                        dealsDamage: "yes",
                        damageMultiplier: 20
                    },
                    {
                        cause: "block_explosion",
                        dealsDamage: "yes",
                        damageMultiplier: 2.0
                    },
                    {
                        cause: "entity_explosion",
                        dealsDamage: "yes",
                        damageMultiplier: 2.0
                    },
                    {
                        cause: "fire",
                        dealsDamage: "yes",
                        damageModifier: 6
                    },
                    {
                        cause: "fire_tick",
                        dealsDamage: "yes",
                        damageMultiplier: 6
                    },
                    {
                        cause: "lava",
                        dealsDamage: "yes",
                        damageMultiplier: 10
                    },
                    {
                        onDamage: {
                            filters: EntityFilters.allOf(
                                EntityFilters.anyOf(
                                    EntityFilters.isFamily('dragon', 'other'),
                                    EntityFilters.isFamily('dragon', 'damager'),
                                ),
                                EntityFilters.hasDamage('magic')
                            )
                        },
                        cause: "all",
                        damageModifier: 10,
                        dealsDamage: "yes"
                    },
                    {
                        onDamage: {
                            filters: EntityFilters.allOf(
                                EntityFilters.anyOf(
                                    EntityFilters.isFamily('dragon', 'other'),
                                    EntityFilters.isFamily('dragon', 'damager'),
                                ),
                                EntityFilters.hasDamage('attack')
                            )
                        },
                        cause: "all",
                        damageModifier: 2.5,
                        dealsDamage: "yes"
                    },
                    {
                        cause: "all",
                        onDamage: {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isBlock(vanilla.MinecraftBlockTypes.Cactus, 'block'),
                                EntityFilters.isBlock(vanilla.MinecraftBlockTypes.SweetBerryBush, 'block'),
                            ),
                            event: "ha:add_effects_blocks",
                            target: "self"
                        },
                        dealsDamage: "yes"
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        trigger: "ha:set_normal_breath"
                    },
                    {
                        trigger: "ha:set_colossus_normal"
                    },
                    {
                        trigger: "ha:set_soul_normal"
                    }
                ]
            },

            "ha:set_in_trap_mode": {
                queueCommand: {
                    command: [
                        "playsound mob.bear_trap.start_attack @s"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:normal_mode"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:in_trap_bear"
                    ]
                }
            },
            "ha:remove_in_trap_mode": {
                remove: {
                    componentGroups: [
                        "ha:in_trap_bear"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_mode"
                    ]
                }
            },

            "ha:trade_correct": {
                queueCommand: {
                    command: [
                        "scriptevent ha:nurse_effect"
                    ]
                }
            },
            "ha:trade_incorrect": {
                queueCommand: {
                    command: [
                        "scriptevent ha:nurse_effect_incorrect"
                    ]
                }
            },

            ...armorEvents,
            ...debuffsEvents,

            "ha:set_normal_breath": {
                remove: {
                    componentGroups: [
                        "ha:remove_breath"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:normal_breath"
                    ]
                }
            },
            "ha:set_remove_breath": {
                remove: {
                    componentGroups: [
                        "ha:normal_breath"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:remove_breath"
                    ]
                }
            },

            "ha:give_blind": {
                queueCommand: {
                    command: [
                        "effect @s blindness 20 100 false"
                    ]
                }
            },

            "ha:add_effects_blocks": {
                queueCommand: {
                    command: [
                        "effect @s fatal_poison 10",
                        "effect @s slowness 10"
                    ]
                }
            },

            "ha:start_cooldown_biome_damage_cold": {
                setProperty: {
                    "ha:damage_biome": "cold"
                },
                add: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },
            "ha:start_cooldown_biome_damage_fire": {
                setProperty: {
                    "ha:damage_biome": "warm"
                },
                add: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },

            "ha:start_damage_biome": {
                setProperty: {
                    "ha:start_damage_biome": true
                },
                queueCommand: {
                    command: [
                        "function damage_biome"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },
            "ha:remove_biome_damage": {
                setProperty: {
                    "ha:start_damage_biome": false,
                    "ha:damage_biome": "none"
                },
                remove: {
                    componentGroups: [
                        "ha:start_biome_damage_cooldown"
                    ]
                }
            },

            "ha:player_in_bed": {
                sequence: [
                    {
                        filters: EntityFilters.hasTag('inBed', 'self', '!='),
                        randomize: [
                            {
                                weight: 70,
                                queueCommand: {
                                    command: [
                                        "scriptevent ha:chance_phantoms",
                                    ]
                                }
                            },
                            {
                                weight: 30
                            }
                        ]
                    },
                    {
                        queueCommand: {
                            command: [
                                "function system/sleeping_events"
                            ]
                        }
                    }
                ]
            },
            "ha:player_off_bed": {
                queueCommand: {
                    command: [
                        "tag @s remove inBed"
                    ]
                }
            }
        }
    }
});