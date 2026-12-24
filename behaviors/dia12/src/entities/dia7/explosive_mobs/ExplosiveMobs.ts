import { BPEntityComponents, BPEntityTemplates, createBPEntity, EntityFilters } from "simplified-mojang-jsons";
import { EntityComponentData, EntityExtraData, EntityTemplateParams, MobConfigTypes } from "../../../../../utils/types/ExplosiveMobsGenerator";
import { oldAllayData } from "./old_data/allay";
import { oldMooshroomData } from "./old_data/mooshroom";
import { oldOcelotData } from "./old_data/ocelot";
import { oldWanderingData } from "./old_data/wandering_trader";
import { SocratesData } from "./old_data/socrates";

/**
 * Clase mutable auxiliar que asigna eventos, componentes y parametros estaticos para los mobs que van a explotar al minimo contacto.
 * @class ExplosiveMobsManager
 * @author HaJuegos - 11-12-2026
 */
class ExplosiveMobsManager {
    /**
     * Parametros iniciales de la clase cuando es llamada o inicializada.
     * @param {EntityTemplateParams} template Plantilla en cuestion a insertar los datos.
     * @param {EntityExtraData} [extra] (Opcional) Datos adiccionales que se insertan junto a los datos modificables. 
     * @param {string[]} [skipShared] (Opcional) Lista de componentes que se van a skipear en la insercion de datos.
     * @author HaJuegos - 11-12-2026
     * @constructor
     * @public
     */
    public constructor (
        private readonly template: EntityTemplateParams,
        private readonly extra: EntityExtraData = {},
        private readonly skipShared: string[] = [],
        private readonly speedAttack: number = 1.45,
        private readonly excludeExplode: boolean = false,
        private readonly excludeMelee: boolean = false,
    ) { }

    /**
     * Metodo principal final que construye la entidad final con los datos nuevos insertados para su exportacion final.
     * @returns {string} Devuelve la entida ya construida.
     * @author HaJuegos - 11-12-2026 
     * @public
     */
    public finalBuild(): string {
        const extraAdd = this.extra.add ?? {};
        const finalCG: Record<string, EntityComponentData[]> = {
            ...(extraAdd.componentsGroups ?? {})
        };

        if (!this.excludeExplode) {
            finalCG["ha:explode"] = [...ExplosiveMobsManager.explodeComps()];
        }

        const excludedIds = new Set<string>(this.skipShared);

        if (this.excludeMelee) {
            excludedIds.add("minecraft:behavior.melee_box_attack");
        }

        const finalComps = [
            ...ExplosiveMobsManager.staticComps(this.speedAttack).filter(c => !excludedIds.has(c.idComp)),
            ...(extraAdd.components ?? [])
        ];

        const finalEvents = {
            ...(this.excludeExplode ? {} : ExplosiveMobsManager.staticEvents()),
            ...(extraAdd.events ?? {})
        };

        return this.template({
            ...this.extra,
            add: {
                ...extraAdd,
                componentsGroups: finalCG,
                components: finalComps,
                events: finalEvents
            }
        }).finalBuild();
    }

    /**
     * Metodo auxiliar que contiene los grupos de componentes estaticos a insertar.
     * @returns {EntityComponentData[]} Devuelve la lista preparada.
     * @author HaJuegos - 11-12-2026
     * @static
     */
    private static explodeComps(): EntityComponentData[] {
        return [
            new BPEntityComponents.SetDamageSensor(),
            new BPEntityComponents.SetExplode({
                power: 4,
                fuseLength: [0.7, 0.7],
                fuseLit: true,
                allowUnderwater: true,
                breaksBlocks: true,
                causesFire: false,
                destroyAffectedByGriefing: true,
                fireAffectedByGriefing: true,
                togglesBlocks: true,
                knockbackScaling: 3
            })
        ];
    }

    /**
     * Metodo auxiliar que contiene los componentes estaticos a insertar.
     * @returns {EntityComponentData[]} Devuelve los componentes listos.
     * @author HaJuegos - 11-12-2026
     * @static
     */
    private static staticComps(speedAttackCustom: number = 1.45): EntityComponentData[] {
        return [
            new BPEntityComponents.SetAttack({
                damage: 6
            }),
            new BPEntityComponents.SetBehaviorMeleeBoxAttack({
                priority: 0,
                canSpreadOnFire: true,
                horizontalReach: 1.15,
                meleeFov: 360,
                trackTarget: true,
                speedMultiplier: speedAttackCustom,
                onAttack: {
                    filters: EntityFilters.hasComponent('minecraft:explode', 'self', '!='),
                    target: "self",
                    event: "ha:start_explode"
                }
            }),
            new BPEntityComponents.SetBehaviorHurtByTarget({
                priority: 1,
                hurtOwner: true
            }),
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 2,
                mustSee: true,
                reselectTargets: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 30
                    }
                ]
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        onDamage: {
                            filters: EntityFilters.hasComponent('minecraft:explode', 'self', '!='),
                            target: "self",
                            event: "ha:start_explode"
                        },
                        cause: "all",
                        dealsDamage: "yes"
                    }
                ]
            })
        ];
    }

    /**
     * Metodo auxiliar que contiene los eventos estaticos a insertar.
     * @returns {Record<string, any>} Devuelve los eventos estaticos a insertar.
     * @author HaJuegos - 11-12-2026 
     * @static
     */
    private static staticEvents(): Record<string, any> {
        return {
            "ha:start_explode": {
                queueCommand: {
                    command: [
                        "playsound mob.start_exploding.sound @a ~~~"
                    ]
                },
                add: {
                    componentGroups: [
                        "ha:explode"
                    ]
                }
            }
        };
    }
}

/**
 * Lista de entidades que se veran afectadas por el cambio de las entidades explotan. Junto con o sin sus datos a eliminar y/o añadir.
 * @type {Record<string, MobConfigTypes>}
 * @author HaJuegos - 11-12-2026
 */
const listOfMobs: Record<string, MobConfigTypes> = {
    Allay: {
        templateEntity: BPEntityTemplates.AllayTemplate,
        speedAttack: 2,
        extraData: {
            ...oldAllayData,
            remove: {
                components: ["minecraft:behavior.panic"]
            },
            add: {
                componentsGroups: {
                    "ha:from_shulker": [
                        new BPEntityComponents.SetSpellEffects({
                            addEffects: [
                                {
                                    effect: "invisibility",
                                    duration: "infinite",
                                    amplifier: 0,
                                    visible: true,
                                    ambient: true,
                                }
                            ]
                        }),
                        new BPEntityComponents.SetBehaviorPickupItems({
                            priority: 0,
                            canPickupAnyItem: true,
                            pickupBasedOnChance: false,
                            trackTarget: true,
                            goalRadius: 2,
                            maxDist: 100,
                            speedMultiplier: 3
                        }),
                        new BPEntityComponents.SetInventory({
                            containerType: "inventory",
                            inventorySize: 70,
                            private: false,
                            restrictToOwner: true,
                            canBeSiphonedFrom: false
                        }),
                        new BPEntityComponents.SetBehaviorFollowMob({
                            priority: 1,
                            searchRange: 100,
                            speedMultiplier: 1.23
                        }),
                        new BPEntityComponents.SetShareables({
                            allItems: true
                        })
                    ]
                },
                components: [
                    new BPEntityComponents.SetFlyingSpeed({
                        value: 0.15
                    }),
                ],
                events: {
                    "ha:spawned_from_shulker": {
                        add: {
                            componentGroups: [
                                "ha:from_shulker"
                            ]
                        }
                    }
                }
            }
        }
    },
    Armadillo: {
        templateEntity: BPEntityTemplates.ArmadilloTemplate,
        speedAttack: 2.35,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Axolotl: {
        templateEntity: BPEntityTemplates.AxolotlTemplate,
        speedAttack: 2,
    },
    Bat: {
        templateEntity: BPEntityTemplates.BatTemplate,
        speedAttack: 2,
        extraData: {
            remove: {
                components: [
                    "minecraft:movement.basic",
                    "minecraft:navigation.float",
                    "minecraft:behavior.float_wander",
                    "minecraft:physics"
                ]
            },
            add: {
                components: [
                    new BPEntityComponents.SetFlyingSpeed({
                        value: 0.15
                    }),
                    new BPEntityComponents.SetMovementHover(),
                    new BPEntityComponents.SetNavigationHover({
                        avoidDamageBlocks: true,
                        canPassDoors: false,
                        canPathFromAir: true,
                        avoidSun: false,
                        avoidWater: false,
                        canPathOverWater: true,
                        canSink: false
                    }),
                    new BPEntityComponents.SetBehaviorRandomHover({
                        priority: 4,
                        xzDist: 8,
                        yDist: 8,
                        yOffset: -1,
                        interval: 1,
                        hoverHeight: {
                            min: 1,
                            max: 4
                        }
                    }),
                    new BPEntityComponents.SetPhysics({
                        hasGravity: false
                    })
                ]
            }
        }
    },
    Camel: {
        templateEntity: BPEntityTemplates.CamelTemplate,
        speedAttack: 3,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Cod: {
        templateEntity: BPEntityTemplates.CodTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.avoid_mob_type"]
            }
        }
    },
    CopperGolem: {
        templateEntity: BPEntityTemplates.CopperGolemTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Frog: {
        templateEntity: BPEntityTemplates.FrogTemplate,
        speedAttack: 2,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Squid: {
        templateEntity: BPEntityTemplates.SquidTemplate
    },
    GlowSquid: {
        templateEntity: BPEntityTemplates.GlowSquidTemplate
    },
    Parrot: {
        templateEntity: BPEntityTemplates.ParrotTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Salmon: {
        templateEntity: BPEntityTemplates.SalmonTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.avoid_mob_type"]
            }
        }
    },
    Sniffer: {
        templateEntity: BPEntityTemplates.SnifferTemplate,
        speedAttack: 2.5,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Strider: {
        templateEntity: BPEntityTemplates.StriderTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Tadpole: {
        templateEntity: BPEntityTemplates.TadpoleTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    TropicalFish: {
        templateEntity: BPEntityTemplates.TropicalfishTemplate,
        extraData: {
            remove: {
                components: ["minecraft:behavior.avoid_mob_type"]
            }
        }
    },
    Turtle: {
        templateEntity: BPEntityTemplates.TurtleTemplate,
        speedAttack: 2,
        extraData: {
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    CamelHusk: {
        templateEntity: BPEntityTemplates.CamelHuskTemplate,
        speedAttack: 3
    },
    Mooshroom: {
        templateEntity: BPEntityTemplates.MooshroomTemplate,
        extraData: oldMooshroomData,
    },
    Ocelot: {
        templateEntity: BPEntityTemplates.OcelotTemplate,
        extraData: oldOcelotData
    },
    WanderingTrader: {
        templateEntity: BPEntityTemplates.WanderingTraderTemplate,
        extraData: {
            ...oldWanderingData,
            remove: {
                components: ["minecraft:behavior.panic"]
            }
        }
    },
    Socrates: {
        templateEntity: createBPEntity({ ...SocratesData, id: "ha:socrates_npc" }),
    },
    Chicken: {
        templateEntity: BPEntityTemplates.ChickenTemplate,
        extraData: {
            remove: {
                components: [
                    "minecraft:behavior.panic"
                ]
            },
            add: {
                componentsGroups: {
                    "ha:spawned_from_end": [
                        new BPEntityComponents.SetLeashable({
                            presets: [
                                {
                                    maxDistance: 150,
                                    hardDistance: 100,
                                    softDistance: 50
                                }
                            ]
                        }),
                    ],
                },
                components: [
                    new BPEntityComponents.SetSkinId({
                        value: 1
                    })
                ],
                events: {
                    "ha:spawned_from_end": {
                        sequence: [
                            {
                                add: {
                                    componentGroups: [
                                        "ha:spawned_from_end"
                                    ]
                                }
                            },
                            {
                                trigger: "minecraft:entity_spawned"
                            }
                        ]
                    }
                }
            }
        }
    },
    ZombieHorse: {
        templateEntity: BPEntityTemplates.ZombieHorseTemplate,
        excludeExplosive: true,
        extraData: {
            remove: {
                components: [
                    "minecraft:burns_in_daylight"
                ]
            }
        }
    },
    SkeletonHorse: {
        templateEntity: BPEntityTemplates.SkeletonHorseTemplate,
        excludeExplosive: true
    },
};

/**
 * Exportacion final de todas las entidades preparadas en formato JSON adaptado para su exportacion final.
 * @type {Record<keyof typeof listOfMobs, ExplosiveMobsManager>}
 * @author HaJuegos - 11-12-2026
 */
export const FinalExplodeMobs: Record<keyof typeof listOfMobs, ExplosiveMobsManager> = Object.fromEntries(
    Object.entries(listOfMobs).map(([name, c]) => [
        name,
        new ExplosiveMobsManager(c.templateEntity,
            { ...c.extraData, remove: { ...c.extraData?.remove } },
            c.skipData,
            c.speedAttack,
            c.excludeExplosive,
            c.excludeMelee,
        )
    ])
);