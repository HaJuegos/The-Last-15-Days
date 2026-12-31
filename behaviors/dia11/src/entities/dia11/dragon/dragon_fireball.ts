import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

/**
 * Tipado general de los eventos al momento de golpear algo el proyectil.
 * @typedef {OnHitEvnTypes}
 * @author HaJuegos - 22-12-2026
 */
type OnHitEvnTypes = NonNullable<ConstructorParameters<typeof BPEntityComponents.SetProjectile>[0]>["onHit"];

/**
 * Tipado general para la estructura de un evento aleatorio.
 * @typedef {RandomAddTypes}
 * @author HaJuegos - 22-12-2026
 */
type RandomAddTypes = { weight: number, add: { componentGroups: string[]; }; };

/**
 * Lista de variantes custom de la bola normal del dragon y sus generadores a poner. Junto tambien con la cantidad a generar.
 * @type {{ id: string, spawn?: string, count?: number; }[]}
 */
const normalFireballs: { id: string, spawn?: string, count?: number; }[] = [
    { id: "normal" },
    { id: "nausea", spawn: "ha:debuff_timer<ha:spawn_nauseas_debuff>" },
    { id: "warden", spawn: "minecraft:warden<ha:spawn_from_dragon>" },
    { id: "spider", spawn: "minecraft:cave_spider<ha:from_end>", count: 4 },
    { id: "bear", spawn: "ha:bear_trap<minecraft:entity_spawned>" },
    { id: "totem", spawn: "ha:debuff_timer<ha:spawn_totem_debuff>" }
];

/**
 * Lista de variantes custom de la bola enojada del dragon. Y todo lo implicable.
 * @type {typeof normalFireballs}
 */
const enragedFireballs: typeof normalFireballs = [
    { id: "conduit", spawn: "ha:debuff_timer<ha:spawn_conduit_debuff>" },
    { id: "items", spawn: "ha:debuff_timer<ha:spawn_items_debuff>" },
    { id: "brute", spawn: "minecraft:piglin_brute<minecraft:entity_spawned>" },
    { id: "polly", spawn: "minecraft:sheep<ha:spawned_from_end>", count: 3 }
];

/**
 * Funcion auxiliar que construye los grupos y eventos finales dependiendo la cantida de variantes estructurados.
 * @param {?string} [spawn] (Opcional) Entidad a generar cuando golpee algo el proyectil.
 * @param {number} [count] (Opcional) Numero de entidades a generar en cuestion. Por defecto es 1. 
 * @returns {Object} Devuelve los eventos y grupos construidos finalmente.
 * @author HaJuegos - 22-12-2026 
 */
const createBallDragon = (spawn?: string, count: number = 1) => {
    const effect: OnHitEvnTypes = spawn ? {
        spawnChance: {
            spawnDefinition: spawn,
            spawnBaby: false,
            firstSpawnCount: count,
            firstSpawnChance: 1
        }
    } : {
        spawnAoeCloud: {
            affectOwner: false,
            duration: 30,
            particle: "dragonbreath",
            potion: 24,
            reapplicationDelay: 20,
            radius: 6,
            radiusOnUse: 0
        }
    };

    return new BPEntityComponents.SetProjectile({
        onHit: {
            ...effect,
            impactDamage: {},
            removeOnHit: {}
        },
        anchor: "middle",
        gravity: 0.25,
        hitSound: "explode",
        power: 2.4,
        inertia: 1,
        reflectOnHurt: true,
        isDangerous: true,
        offset: [0, 0.5, 0],
        uncertaintyBase: 10,
        shouldBounce: "no",
        isolatedPhysics: false
    });
};

/**
 * Lista de grupos de componentes a generar personalizados.
 * @type {Record<string, ReturnType<typeof createBallDragon>[]>}
 * @author HaJuegos - 22-12-2026
 */
const customBallsGroups: Record<string, ReturnType<typeof createBallDragon>[]> = {};

/**
 * Lista de eventos normales a generar custom.
 * @type {RandomAddTypes[]}
 * @author HaJuegos - 22-12-2026
 */
const normalEvnsRad: RandomAddTypes[] = [];

/**
 * Lista de eventos enraged a generar custom.
 * @type {RandomAddTypes[]}
 * @author HaJuegos - 22-12-2026
 */
const enragedEvnsRad: RandomAddTypes[] = [];

[{ list: normalFireballs, random: normalEvnsRad }, { list: enragedFireballs, random: enragedEvnsRad }].forEach(({ list, random }) => {
    list.forEach(({ id, spawn, count }) => {
        const group = `ha:${id}_fireball`;

        customBallsGroups[group] = [createBallDragon(spawn, count)];
        random.push({
            weight: 1,
            add: {
                componentGroups: [group]
            }
        });
    });
});

export const DragonFireballEntity = BPEntityTemplates.DragonFireballTemplate({
    remove: {
        components: [
            "minecraft:projectile"
        ]
    },
    add: {
        componentsGroups: customBallsGroups,
        events: {
            "minecraft:entity_spawned": {
                randomize: [
                    { weight: 1, trigger: "ha:normal_balls" },
                    { weight: 1, trigger: "ha:enraged_balls" }
                ]
            },
            "ha:normal_balls": {
                randomize: normalEvnsRad
            },
            "ha:enraged_balls": {
                randomize: [
                    {
                        weight: 1,
                        trigger: "ha:normal_balls"
                    },
                    {
                        weight: 1,
                        randomize: enragedEvnsRad
                    }
                ]
            }
        },
    }
});