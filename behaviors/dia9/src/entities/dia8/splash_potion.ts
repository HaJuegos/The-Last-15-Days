import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

/**
 * Lista de variantes de pociones de la bruja a considerar.
 * @author HaJuegos - 13-12-2026
 */
const witchVars: string[] = [
    "damage",
    "health",
    "regeneration",
    "slowness",
    "poison",
    "weakness"
];

/**
 * Tipado general para la asignacion de variantes de las pociones de brujas.
 * @author HaJuegos - 13-12-2026
 */
type WitchVariant = (typeof witchVars)[number];

/**
 * Funcion auxiliar que genera los eventos de las variantes correspondientes a crear.
 * @author HaJuegos - 13-12-2026
 */
const witchEvents: Record<`ha:witch_${WitchVariant}_potion`, { setProperty: { "ha:type_potion": WitchVariant; }; add: { componentGroups: string[]; }; }> = Object.fromEntries(
    witchVars.map((variant) => [
        `ha:witch_${variant}_potion`,
        {
            setProperty: {
                "ha:type_potion": variant
            },
            add: {
                componentGroups: [
                    "ha:witch_potion"
                ]
            }
        }
    ])
);

export const SplashPotionEntity = BPEntityTemplates.SplashPotionTemplate({
    properties: {
        "ha:type_potion": {
            type: "enum",
            values: [
                "normal",
                "damage",
                "health",
                "regeneration",
                "slowness",
                "poison",
                "weakness"
            ],
            clientSync: true,
            default: "normal"
        }
    },
    add: {
        componentsGroups: {
            "ha:witch_potion": [
                new BPEntityComponents.SetProjectile({
                    onHit: {
                        definitionEvent: {
                            affectProjectile: true,
                            eventTrigger: {
                                event: "ha:witch_events_potion",
                                target: "self"
                            }
                        },
                        douseFire: {},
                        thrownPotionEffect: {}
                    },
                    angleOffset: -20,
                    gravity: 0.05,
                    hitSound: "land",
                    power: 0.5,
                    isolatedPhysics: false
                })
            ]
        },
        events: {
            "minecraft:entity_spawned": {},

            "ha:witch_events_potion": {
                queueCommand: {
                    command: [
                        "scriptevent ha:witch_potion_x"
                    ]
                }
            },

            ...witchEvents
        }
    }
});