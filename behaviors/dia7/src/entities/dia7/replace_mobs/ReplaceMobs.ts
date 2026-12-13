import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";
import { EntityComponentData, EntityExtraData, EntityTemplateParams, MobConfigTypes } from "../../../../../utils/types/ExplosiveMobsGenerator";
import { MinecraftEntityTypes } from "@minecraft/vanilla-data";
import { listEndpoints } from "node:quic";

/**
 * Clase principal que transforma un grupo de mobs con una estructura de componentes fijos a añadir.
 * @class TransformMobsManager
 * @author HaJuegos - 13-12-2026
 */
class TransformMobsManager {
    /**
     * Parametros principales de la clase cuando se va a añadir los datos fijos a una plantilla.
     * @param {EntityTemplateParams} template Plantilla a considerar en cuestion.
     * @param {EntityExtraData} [extra] (Opcional) Datos adiccionales a tomar en cuenta.
     * @author HaJuegos - 13-12-2026
     * @constructor
     * @public
     */
    public constructor (
        private readonly template: EntityTemplateParams,
        private readonly extra: EntityExtraData = {},
    ) { }

    /**
     * Metodo principal final que construye la entidad final con los datos nuevos insertados para su exportacion final.
     * @returns {string} Devuelve la entida ya construida.
     * @author HaJuegos - 13-12-2026
     * @public
     */
    public finalBuild(): string {
        const extraAdd = this.extra.add ?? {};
        const finalCG: Record<string, EntityComponentData[]> = {
            ...(extraAdd.componentsGroups ?? {}),
            "ha:transform_to_zombie_horse": TransformMobsManager.groupsComps(MinecraftEntityTypes.ZombieHorse),
            "ha:transform_to_skeleton_horse": TransformMobsManager.groupsComps(MinecraftEntityTypes.SkeletonHorse),
        };

        const finalComps = [
            ...TransformMobsManager.staticComps(),
            ...(extraAdd.components ?? [])
        ];

        return this.template({
            ...this.extra,
            add: {
                ...extraAdd,
                componentsGroups: finalCG,
                components: finalComps,
                events: {
                    ...TransformMobsManager.staticEvents(),
                    ...(extraAdd.events ?? {})
                }
            }
        }).finalBuild();
    }

    /**
     * Metodo auxiliar que contiene los grupos de componentes estaticos a insetar a las entidades.
     * @param {(string | MinecraftEntityTypes)} variant Variante a considerar en cuestion. 
     * @returns {EntityComponentData[]} Devuelve los datos preparados.
     * @author HaJuegos - 13-12-2026
     * @private
     * @static
     */
    private static groupsComps(variant: string | MinecraftEntityTypes): EntityComponentData[] {
        return [
            new BPEntityComponents.SetTransformation({
                into: `${variant}<minecraft:entity_spawned>`,
                delay: {
                    value: 0.1
                }
            })
        ];
    }

    /**
     * Metodo auxiliar que contiene los componentes estaticos a insertar.
     * @returns {EntityComponentData[]} Devuelve los componentes listos.
     * @author HaJuegos - 13-12-2026
     * @private
     * @static
     */
    private static staticComps(): EntityComponentData[] {
        return [
            new BPEntityComponents.SetTimer({
                time: {
                    min: 0.1,
                    max: 0.1
                },
                looping: true,
                timeDownEvent: {
                    event: "minecraft:entity_spawned",
                    target: "self"
                }
            })
        ];
    }

    /**
     * Metodo auxiliar que contiene los eventos estaticos a insertar.
     * @returns {Record<string, any>} Devuelve los eventos estaticos a insertar.
     * @author HaJuegos - 13-12-2026
     * @private
     * @static
     */
    private static staticEvents(): Record<string, any> {
        return {
            "minecraft:entity_spawned": {
                randomize: [
                    {
                        weight: 1,
                        add: {
                            componentGroups: [
                                "ha:transform_to_zombie_horse"
                            ]
                        }
                    },
                    {
                        weight: 1,
                        add: {
                            componentGroups: [
                                "ha:transform_to_skeleton_horse"
                            ]
                        }
                    }
                ]
            }
        };
    }
}

/**
 * Lista de entidades que se veran afectadas por el cambio de las entidades. Junto con o sin datos adiccionales a añadir o eliminar.
 * @author HaJuegos - 13-12-2026
 */
const listOfMobs: Record<string, MobConfigTypes> = {
    Horse: { templateEntity: BPEntityTemplates.HorseTemplate },
    Donkey: { templateEntity: BPEntityTemplates.DonkeyTemplate },
    Mule: { templateEntity: BPEntityTemplates.MuleTemplate },
};

/**
 * Exportacion final de todas las entidades preparadas para el formato JSON adaptado a su exportacion final.
 * @author HaJuegos - 13-12-2026
 */
export const FinalTransMobs: Record<keyof typeof listOfMobs, TransformMobsManager> = Object.fromEntries(
    Object.entries(listOfMobs).map(([name, c]) => [
        name,
        new TransformMobsManager(c.templateEntity, { ...c.extraData, remove: { ...c.extraData?.remove } })
    ])
);