import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

/**
 * Parametros generales para la definicion de una nueva pocion custom en la bruja.
 * @interface WitchVarsParams
 * @author HaJuegos - 14-12-2026
 */
interface WitchVarsParams {
    /**
     * ID de la pocion en cuestion.
     * @type {string}
     */
    id: string;

    /**
     * ID auxiliar de la pocion vanilla en cuestion.
     * @type {number}
     */
    idAux: number;

    /**
     * (Opcional) Si se define, sera una pocion custom definido en la splash potion.
     * @type {?boolean}
     */
    isCustomPotion?: boolean;

    /**
     * (Opcional) Si se define, tendras las condiciones de una pocion de vida.
     * @type {?boolean}
     */
    isHealPotion?: boolean;

    /**
     * (Opcional) Si se define, tendra las condiciones de una pocion vanilla normal.
     * @type {?boolean}
     */
    isVanillaPotion?: boolean;

    /**
     * (Opcional) Si se define, no tendra ninguna condicion en concreto.
     * @type {?boolean}
     */
    noConditions?: boolean;
}

/**
 * Lista de variantes de pociones de la bruja a considerar.
 * @author HaJuegos - 13-12-2026
 */
const witchVars: WitchVarsParams[] = [
    { id: "invisibility", idAux: 7, isVanillaPotion: true },
    { id: "regeneration", idAux: 28, isVanillaPotion: true, isCustomPotion: true },
    { id: "health", idAux: 21, isHealPotion: true, isCustomPotion: true },
    { id: "slowness", idAux: 17, isCustomPotion: true },
    { id: "weakness", idAux: 34, isCustomPotion: true },
    { id: "poison", idAux: 25, isCustomPotion: true },
    { id: "damage", idAux: 23, noConditions: true, isCustomPotion: true },
];

/**
 * Lista generativa definitiva de las pociones custom a añadir.
 * @type {WitchVarsParams}
 * @author HaJuegos - 13-12-2026
 */
const shootersVars = witchVars.map((variant) => {
    const def = variant.isCustomPotion ? `minecraft:splash_potion<ha:witch_${variant.id}_potion>` : "minecraft:splash_potion";

    if (variant.noConditions) {
        return { auxVal: variant.idAux, def };
    }

    if (variant.isHealPotion) {
        return {
            auxVal: variant.idAux,
            def,
            filters: EntityFilters.allOf(
                EntityFilters.isRaider(true, "other"),
                EntityFilters.actorHealth(4, "other", "<=")
            ),
            loseTarget: true
        };
    }

    if (variant.isVanillaPotion) {
        return {
            auxVal: variant.idAux,
            def,
            filters: EntityFilters.allOf(
                EntityFilters.isRaider(true, "other"),
                EntityFilters.noneOf(
                    EntityFilters.hasMobEffect(variant.id, "other")
                )
            ),
            loseTarget: true
        };
    }

    const isCloseWeakness = variant.id === "weakness";
    const distance = isCloseWeakness ? 3 : 8;
    const operator = isCloseWeakness ? "<=" : ">=";

    return {
        auxVal: variant.idAux,
        def,
        filters: EntityFilters.allOf(
            EntityFilters.targetDistance(distance, "self", operator),
            EntityFilters.noneOf(
                EntityFilters.hasMobEffect(variant.id, "other")
            )
        )
    };
});

export const WitchEntity = BPEntityTemplates.WitchTemplate({
    properties: {
        "ha:is_glow": {
            type: "bool",
            clientSync: true,
            default: false
        }
    },
    components: {
        "minecraft:shooter": new BPEntityComponents.SetShooter({
            magic: true,
            sound: "throw",
            power: 0.75,
            projectiles: [
                ...shootersVars
            ]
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

            "ha:teleport": [
                new BPEntityComponents.SetTeleport({
                    randomTeleports: true,
                    minRandomTeleportTime: 30,
                    maxRandomTeleportTime: 130,
                    randomTeleportCube: [10, 30, 10],
                    targetDistance: 5,
                    targetTeleportChance: 0.75,
                    lightTeleportChance: 0.05,
                    teleportsOnProjectileHit: false
                })
            ]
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
                        effect: "invisibility",
                        duration: "infinite",
                        amplifier: 0,
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetMobEffectImmunity({
                mobEffects: [
                    "slowness",
                    "weakness",
                    "poison",
                    "instant_damage",
                ]
            })
        ],
        events: {
            "minecraft:entity_spawned": {
                add: {
                    componentGroups: [
                        "ha:teleport"
                    ]
                }
            },
            "minecraft:spawn_for_raid": {
                remove: {
                    componentGroups: [
                        "ha:teleport"
                    ]
                }
            },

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