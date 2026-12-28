import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

/**
 * Tipado general que da a conocer los componentes autogenerados para TS.
 * @author HaJuegos - 13-12-2026
 */
type ExplodeComps = (
    ReturnType<typeof explodeComp> |
    InstanceType<typeof BPEntityComponents.SetOnTargetEscape> |
    InstanceType<typeof BPEntityComponents.SetTargetNearbySensor>
)[];

/**
 * Clase principal que contiene la estructura fija para todas las variantes de creepers a crear.
 * @class CreepersTiersManager
 * @template {string} ID ID generico a dar a conocer.
 * @template {readonly [normal: string, charged: string, forced: string, forcedCharged: string]} Groups Grupos de variantes a considerar genericamente.
 * @author HaJuegos - 13-12-2026
 */
class CreepersTiersManager<ID extends string, Groups extends readonly [normal: string, charged: string, forced: string, forcedCharged: string]> {
    /**
     * Parametros principales para poder crear una nueva variante y sus datos relacionados.
     * @param {ID} id ID de la variante a crear.
     * @param {Groups} groups Lista de grupos a considerar.
     * @param {object[]} [preStartSec] (Opcional) Secuencia de eventos a ejecutar antes de spawnear.
     * @author HaJuegos - 13-12-2026 
     * @constructor
     * @public
     */
    public constructor (
        private readonly id: ID,
        private readonly groups: Groups,
        private readonly preStartSec: object[] = [],
    ) { }

    /**
     * Metodo principal que asigna el ID personalizado a los componentes por defecto a separar de un creeper.
     * @param {ID} id ID a asignar por variante.
     * @template {string} ID ID generico a tomar en cuenta.
     * @returns {CreepersTiersManager<ID, [`${ID}explodes`, `${ID}explodes_charged`, `${ID}forced_explodes`, `${ID}forced_explodes_charged`]>} Devuelve las variantes preparadas para la exportacion final.
     * @author HaJuegos - 13-12-2026
     * @public
     * @static
     */
    public static customPrefix<ID extends string>(id: ID) {
        return new CreepersTiersManager(id, [
            `${id}explodes`,
            `${id}explodes_charged`,
            `${id}forced_explodes`,
            `${id}forced_explodes_charged`
        ] as const);
    }

    /**
     * Metodo principal que crea y construye los grupos de componentes requeridos en una variante de creeper.
     * @param {number} power Poder de destruccion a considerar en concreto en esta variante.
     * @param {number} powerCharged Poder de destruccion a considerar en concreto en esta variante, cuando esta cargada.
     * @returns {Record<Groups[number], ExplodeComps>} Devuelve la estructura preparada para la generacion de esta variante.
     * @author HaJuegos - 13-12-2026
     * @public
     */
    public dataCGroupsExplode(power: number, powerCharged: number) {
        const extraCharged = [
            new BPEntityComponents.SetOnTargetEscape(),
            new BPEntityComponents.SetTargetNearbySensor(),
        ];

        return {
            [this.groups[0]]: [explodeComp(power)],
            [this.groups[1]]: [explodeComp(powerCharged)],
            [this.groups[2]]: [explodeComp(power), ...extraCharged],
            [this.groups[3]]: [explodeComp(powerCharged), ...extraCharged],
        } as Record<Groups[number], ExplodeComps>;
    }

    /**
     * Metodo principal auxiliar que asigna los componentes fijos de un creeper con sus interacciones normales.
     * @returns {{idComp: string}[]} Lista de componentes a asignar en concreto. 
     * @author HaJuegos - 13-12-2026
     * @public
     */
    public dataSensorComps() {
        return [
            new BPEntityComponents.SetTargetNearbySensor({
                insideRange: 2.5,
                outsideRange: 6,
                onInsideRange: { event: `${this.id}start_exploding`, target: "self" },
                onVisionLostInsideRange: { event: `${this.id}stop_exploding`, target: "self" },
                onOutsideRange: { event: `${this.id}stop_exploding`, target: "self" },
            }),
            new BPEntityComponents.SetInteract({
                interactions: [{
                    hurtItem: 1,
                    interactText: "action.interact.creeper",
                    onInteract: {
                        event: `${this.id}start_exploding_forced`,
                        filters: EntityFilters.allOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.hasEquipment('flint_and_steel', 'hand', 'other'),
                            EntityFilters.hasComponent('minecraft:explode', 'self', '!='),
                        ),
                        target: "self"
                    },
                    playSounds: ["ignite"],
                    swing: true
                }]
            }),
        ];
    }

    /**
     * Metodo principal auxiliar que asignar los eventos por variante preparados segun la secuencia predeterminada.
     * @returns {({ [x: string]: { sequence: {}; } | { remove: { componentGroups: {}; }; }; })} 
     * @author HaJuegos - 13-12-2026
     * @public
     */
    public dataExplodeEvns() {
        return {
            [`${this.id}start_exploding`]: this.getStartExplodeEvns(this.groups[0], this.groups[1]),
            [`${this.id}start_exploding_forced`]: this.getStartExplodeEvns(this.groups[2], this.groups[3]),
            [`${this.id}stop_exploding`]: { remove: { componentGroups: [this.groups[0], this.groups[1]] } },
        };
    }

    /**
     * Metodo auxiliar que construye una secuencia principal de eventos a considerar.
     * @param {string} normal Componentes a eliminar en una explosion normal.
     * @param {string} charged Componentes a eliminar en una explosion cargada.
     * @returns {{ sequence: {}; }} Devuelve la secuencia principal de eventos construida.
     * @author HaJuegos - 13-12-2026
     * @private
     */
    private getStartExplodeEvns(normal: string, charged: string) {
        return {
            sequence: [
                ...this.preStartSec,
                {
                    filters: EntityFilters.hasComponent('minecraft:is_charged', 'self', '!='),
                    add: {
                        componentGroups: [
                            normal
                        ]
                    }
                },
                {
                    filters: EntityFilters.hasComponent('minecraft:is_charged'),
                    add: {
                        componentGroups: [
                            charged
                        ]
                    }
                }
            ]
        };
    }
}

/**
 * Lista de eventos vanilla que pasan con un creeper normal.
 * @author HaJuegos - 13-12-2026
 */
const vanillaSet = new CreepersTiersManager(
    "minecraft:",
    [
        "minecraft:exploding",
        "minecraft:charged_exploding",
        "minecraft:forced_exploding",
        "minecraft:forced_charged_exploding"
    ],
    [
        {
            filters: EntityFilters.isVariant(5),
            trigger: "ha:ninja_shows"
        }
    ]
);

/**
 * Lista de eventos secuenciales que pasan con el creeper mommy.
 * @author HaJuegos - 13-12-2026
 */
const mommySet = CreepersTiersManager.customPrefix("ha:mommy_");

/**
 * Lista de eventos secuenciales que pasan con el creeper baby mommy.
 * @author HaJuegos - 13-12-2026
 */
const babyMommySet = CreepersTiersManager.customPrefix("ha:baby_mommy_");

/**
 * Funcion auxiliar que crea un grupo de componentes de variantes de creepers.
 * @param {number} variant Numero de variantes a considerar.
 * @returns {{idComp: string}} Devuelve el componente listo a usar. 
 * @author HaJuegos - 13-12-2026
 */
const createVariantComps = (variant: number) => [
    new BPEntityComponents.SetVariant({ value: variant })
];

/**
 * Funcion auxiliar que crea una secuencia de eventos para una nueva variante de creeper.
 * @template {string} T ID en concreto generico a considerar.
 * @param {T} variantCreeper Variante del creeper a crear.
 * @param {T} CGName Nombres de Grupos de componentes a listar. 
 * @param {T[]} [extraCGNames] (Opcional) Lista de Grupos de componentes adiccionales a listar. 
 * @returns {{ weight: number; add: { componentGroups: {}; }; }} Devuelve la estructura del evento preparada.
 * @author HaJuegos - 13-12-2026 
 */
const createSpawnCreeperOption = <T extends string>(variantCreeper: T, CGName: T, extraCGNames: T[] = []) => ({
    weight: 1,
    add: {
        componentGroups: [
            variantCreeper,
            CGName,
            ...extraCGNames
        ]
    }
});

/**
 * Funcion auxiliar generico que crea el componente de explosion por variante de creeper.
 * @author HaJuegos - 13-12-2026
 */
const explodeComp = ((power: number) => {
    return new BPEntityComponents.SetExplode({
        power,
        fuseLit: true,
        fuseLength: 1.5,
        causesFire: false,
        destroyAffectedByGriefing: true,
        allowUnderwater: true
    });
});

export const CreeperEntity = BPEntityTemplates.CreeperTemplate({
    properties: {
        "ha:creeper_variant": {
            type: "enum",
            values: [
                "missing_variant",
                "has_variant",
                "is_baby",
                "is_ninja",
                "is_rad",
            ],
            default: "missing_variant",
            clientSync: true
        }
    },
    componentsGroups: {
        "minecraft:charged_exploding": {
            "minecraft:explode": explodeComp(6)
        },
        "minecraft:exploding": {
            "minecraft:explode": explodeComp(3)
        },
        "minecraft:forced_charged_exploding": {
            "minecraft:explode": explodeComp(6)
        },
        "minecraft:forced_exploding": {
            "minecraft:explode": explodeComp(3)
        },
    },
    remove: {
        components: [
            "minecraft:target_nearby_sensor",
            "minecraft:interact",
        ],
        events: {
            "minecraft:become_charged": true,
            "minecraft:start_exploding": true,
            "minecraft:start_exploding_forced": true,
            "minecraft:stop_exploding": true,
        }
    },
    add: {
        componentsGroups: {
            "ha:radioactive_creeper": createVariantComps(1),
            "ha:obsidian_creeper": createVariantComps(2),
            "ha:debuff_creeper": createVariantComps(3),

            "ha:mommy_creeper": createVariantComps(4),
            "ha:baby_mommy_creeper": [
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "speed",
                            duration: "infinite",
                            amplifier: 4,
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
                new BPEntityComponents.SetDamageSensor({
                    triggers: [
                        {
                            onDamage: {
                                filters: EntityFilters.anyOf(
                                    EntityFilters.isFamily('creeper', 'other'),
                                    EntityFilters.isFamily('creeper', 'damager'),
                                )
                            },
                            cause: "all",
                            dealsDamage: "no"
                        },
                        {
                            dealsDamage: "no",
                            onDamage: {
                                event: "minecraft:become_charged",
                                filters: EntityFilters.anyOf(
                                    EntityFilters.isFamily('lightning', 'other'),
                                    EntityFilters.isFamily('lightning', 'damager'),
                                )
                            }
                        }
                    ]
                }),
                new BPEntityComponents.SetScale({
                    value: 0.5
                }),
                new BPEntityComponents.SetIsBaby(),
                new BPEntityComponents.SetVariant({
                    value: 4
                }),
                new BPEntityComponents.SetMovement({
                    value: 0.17
                }),
            ],

            "ha:ninja_creeper": [
                new BPEntityComponents.SetVariant({
                    value: 5
                }),
                new BPEntityComponents.SetBehaviorMeleeAttack({
                    priority: 0,
                    reachMultiplier: 0,
                    canSpreadOnFire: true,
                    meleeFov: 360,
                    requireCompletePath: true,
                    trackTarget: true
                }),
                new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                    priority: 1,
                    mustSee: false,
                    reselectTargets: true,
                    entityTypes: [
                        {
                            filters: EntityFilters.anyOf(
                                EntityFilters.isFamily('player', 'other'),
                                EntityFilters.isFamily('irongolem', 'other'),
                                EntityFilters.isFamily('snowgolem', 'other')
                            ),
                            maxDist: 50
                        }
                    ]
                }),
                new BPEntityComponents.SetOnTargetAcquired({
                    event: "ha:ninja_hides",
                    target: "self"
                }),
                new BPEntityComponents.SetFollowRange({
                    value: 99999
                })
            ],

            ...mommySet.dataCGroupsExplode(6, 20),
            ...babyMommySet.dataCGroupsExplode(3, 10),

            "ha:normal_behavior_creeper": vanillaSet.dataSensorComps(),
            "ha:mommy_behavior_creeper": mommySet.dataSensorComps(),
            "ha:baby_mommy_behavior_creeper": babyMommySet.dataSensorComps(),

            "ha:ninja_hide": [
                new BPEntityComponents.SetSpellEffects({
                    addEffects: [
                        {
                            effect: "invisibility",
                            duration: "infinite",
                            amplifier: 0,
                            visible: false,
                            ambient: false
                        },
                        {
                            effect: "speed",
                            duration: "infinite",
                            amplifier: 0,
                            visible: false,
                            ambient: false
                        }
                    ]
                })
            ],
            "ha:ninja_normal": [
                new BPEntityComponents.SetIsCharged(),
                new BPEntityComponents.SetSpellEffects({
                    removeEffects: [
                        "invisibility"
                    ],
                    addEffects: [
                        {
                            effect: "speed",
                            duration: "infinite",
                            amplifier: 0,
                            visible: false,
                            ambient: false
                        }
                    ]
                })
            ],

            "ha:remove_avoid": [
                new BPEntityComponents.SetBehaviorAvoidMobType({})
            ],

            "ha:spawned_from_end": [
                new BPEntityComponents.SetSpawnEntity({
                    entities: [
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            spawnEntity: MinecraftEntityTypes.Chicken,
                            spawnEvent: "ha:spawned_from_end",
                            shouldLeash: true,
                            singleUse: true
                        },
                        {
                            minWaitTime: 0,
                            maxWaitTime: 0.1,
                            numToSpawn: 1,
                            spawnEntity: MinecraftEntityTypes.Fox,
                            spawnEvent: "ha:spawned_from_end",
                            shouldLeash: true,
                            singleUse: true
                        }
                    ]
                }),
                new BPEntityComponents.SetBehaviorHurtByTarget({
                    priority: 1,
                    hurtOwner: true,
                    entityTypes: {
                        filters: EntityFilters.noneOf(
                            EntityFilters.isFamily('dragon', 'other')
                        )
                    }
                })
            ]
        },
        components: [
            new BPEntityComponents.SetEnvironmentSensor({
                triggers: [
                    {
                        filters: EntityFilters.enumProperty('ha:creeper_variant', 'missing_variant'),
                        target: "self",
                        event: "minecraft:entity_spawned"
                    }
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                sequence: [
                    {
                        setProperty: {
                            "ha:creeper_variant": "has_variant"
                        }
                    },
                    {
                        randomize: [
                            {
                                setProperty: {
                                    "ha:creeper_variant": "is_rad"
                                },
                                ...createSpawnCreeperOption("ha:radioactive_creeper", "ha:normal_behavior_creeper"),
                            },
                            createSpawnCreeperOption("ha:obsidian_creeper", "ha:normal_behavior_creeper"),
                            createSpawnCreeperOption("ha:debuff_creeper", "ha:normal_behavior_creeper"),
                            createSpawnCreeperOption("ha:mommy_creeper", "ha:mommy_behavior_creeper"),
                            {
                                setProperty: {
                                    "ha:creeper_variant": "is_ninja"
                                },
                                ...createSpawnCreeperOption("ha:ninja_creeper", "ha:normal_behavior_creeper", ["ha:ninja_normal"]),
                            }
                        ]
                    }
                ]
            },
            "ha:spawned_from_cat": {
                sequence: [
                    {
                        queueCommand: {
                            command: [
                                "playsound mob.cat.start_summon @a ~~~"
                            ]
                        },
                        add: {
                            componentGroups: [
                                "ha:remove_avoid"
                            ]
                        }
                    },
                    {
                        trigger: "minecraft:entity_spawned"
                    }
                ]
            },
            "ha:spawn_mommy_baby": {
                setProperty: {
                    "ha:creeper_variant": "is_baby"
                },
                add: {
                    componentGroups: [
                        "ha:baby_mommy_creeper",
                        "ha:baby_mommy_behavior_creeper"
                    ]
                }
            },
            "ha:spawned_from_end": {
                sequence: [
                    {
                        setProperty: {
                            "ha:creeper_variant": "has_variant"
                        },
                        add: {
                            componentGroups: [
                                "ha:spawned_from_end"
                            ]
                        }
                    },
                    {
                        randomize: [
                            {
                                setProperty: {
                                    "ha:creeper_variant": "is_rad"
                                },
                                ...createSpawnCreeperOption("ha:radioactive_creeper", "ha:normal_behavior_creeper"),
                            },
                            createSpawnCreeperOption("ha:debuff_creeper", "ha:normal_behavior_creeper"),
                            createSpawnCreeperOption("ha:mommy_creeper", "ha:mommy_behavior_creeper"),
                            {
                                setProperty: {
                                    "ha:creeper_variant": "is_ninja"
                                },
                                ...createSpawnCreeperOption("ha:ninja_creeper", "ha:normal_behavior_creeper", ["ha:ninja_normal"]),
                            }
                        ]
                    }
                ]
            },


            "minecraft:become_charged": {
                add: {
                    componentGroups: [
                        "minecraft:charged_creeper"
                    ]
                },
                remove: {
                    componentGroups: [
                        "minecraft:exploding",
                        "minecraft:forced_exploding",
                        "ha:mommy_explodes",
                        "ha:mommy_forced_explodes",
                        "ha:baby_mommy_explodes",
                        "ha:baby_mommy_forced_explodes"
                    ]
                }
            },

            ...vanillaSet.dataExplodeEvns(),

            "ha:ninja_hides": {
                queueCommand: {
                    command: [
                        "playsound armor.equip_generic @a ~~~",
                        "particle ha:get_armor_particle ~~1.5~"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:ninja_normal"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:ninja_hide"
                    ]
                }
            },
            "ha:ninja_shows": {
                queueCommand: {
                    command: [
                        "playsound armor.equip_generic @a ~~~",
                        "particle ha:get_armor_particle ~~1.5~"
                    ]
                },
                remove: {
                    componentGroups: [
                        "ha:ninja_hide"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:ninja_normal"
                    ]
                }
            },

            "minecraft:stop_exploding": {
                sequence: [
                    {
                        filters: EntityFilters.isVariant(5),
                        trigger: "ha:ninja_hides"
                    },
                    {
                        remove: {
                            componentGroups: [
                                "minecraft:exploding",
                                "minecraft:charged_exploding"
                            ]
                        }
                    }
                ]
            },

            ...mommySet.dataExplodeEvns(),
            ...babyMommySet.dataExplodeEvns(),
        }
    }
});