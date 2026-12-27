import * as mc from "@minecraft/server";
import * as vanilla from "@minecraft/vanilla-data";

export { };

declare global {
    /**
     * Plantilla principal para crear un comando personalizado con una estructura fija.
     * @interface CustomCmdTemplate
     * @author HaJuegos - 07-07-2026
     */
    interface CustomCmdTemplate {
        /**
         * El prefijo del comando en concreto a crear. Por ej: '/ha:ban'
         * @type {string}
         */
        prefixCmd: string;

        /**
         * Descripcion del comando en concreto a crear.
         * @type {string}
         */
        description: string;

        /**
         * Parametros obligatorios del comando a crear.
         * @type {mc.CustomCommandParameter[]}
         */
        paramsCmd: mc.CustomCommandParameter[];

        /**
         * (Opcional) Parametros opcionales del comando a crear.
         * @type {?mc.CustomCommandParameter[]}
         */
        optionalParamsCmd?: mc.CustomCommandParameter[];

        /**
         * Parametro que especifica si el comando a crear requiere cheats o no.
         * @type {boolean}
         */
        cheatsEnabled: boolean;

        /**
         * Parametro que especifica el nivel de permisos para poder usarse, para el comando a crear.
         * @type {mc.CommandPermissionLevel}
         */
        permsLevel: mc.CommandPermissionLevel;


        /**
         * (Opcional) Los parametros personalizados con datos personalizados para el comando a crear.
         * @type {?Record<string, string[]>}
         */
        customEnums?: Record<string, string[]>;

        /**
         * Eventos relacionados a ejecutar cuando el comando sea usado para el comando a crear.
         * @type {(source: mc.Player, ...paramsArgs: any[]) => mc.CustomCommandResult | undefined}
         */
        onRunCmd: (source: mc.Player, ...paramsArgs: any[]) => mc.CustomCommandResult | undefined;
    }

    /**
     * Parametros requeridos para la creacion de un nuevo kit a crear.
     * @interface CustomKitTemplate
     * @author HaJuegos - 25-12-2026
     */
    interface CustomKitTemplate {
        /**
         * ID del kit a considerar.
         * @type {("dia6" | "dia10" | "dia11")}
         */
        idKit: "dia6" | "dia10" | "dia11";

        /**
         * (Opcional) Lista de items que iran en la armadura.
         * @type {?KitItemTemplate[]}
         */
        armorItems?: KitItemTemplate[];

        /**
         * (Opcional) Lista de items que iran para la hotbar.
         * @type {?KitItemTemplate[]}
         */
        hotbarItems?: KitItemTemplate[];

        /**
         * (Opcional) Lista de items que iran en el inventario.
         * @type {?KitItemTemplate[]}
         */
        inventoryItems?: KitItemTemplate[];

        /**
         * (Opcional) Lista de shulkers con items que iran en el inventario.
         * @type {?ShulkerKitItemTemplate[]}
         */
        shulkerItems?: ShulkerKitItemTemplate[];
    }

    /**
     * Parametros requeridos para la creacion de un item dentro del kit a crear.
     * @interface KitItemTemplate
     * @author HaJuegos - 25-12-2026
     */
    interface KitItemTemplate {
        /**
         * ID del item a crear en cuestion.
         * @type {(string | vanilla.MinecraftItemTypes)}
         */
        item?: (string | vanilla.MinecraftItemTypes);

        /**
         * (Opcional) Si se establece, se espera un item personalizado editado por NBT data.
         * @type {?{ item: (string | vanilla.MinecraftItemTypes); IDStructure: string; }}
         */
        customNBTItem?: {
            /**
             * Item original a esperar en cuestion.
             * @type {(string | vanilla.MinecraftItemTypes)}
             */
            item: (string | vanilla.MinecraftItemTypes);

            /**
             * ID de la estructrua a ejecutar en cuestion.
             * @type {string}
             */
            IDStructure: string;
        };

        /**
         * (Opcional) Total de items a crear.
         * @type {?number}
         */
        count?: number;

        /**
         * (Opcional) Si se establece, el item tendra todos los encantamientos permitidos.
         * @type {?boolean}
         */
        setAllValidEnchants?: boolean;

        /**
         * (Opcional) Encantamientos especificos que tendra el item.
         * @type {?{id: (string | vanilla.MinecraftEnchantmentTypes); specificLvl?: number; maxLvl?: boolean;}[]}
         */
        specificEnchants?: {
            /**
             * ID del encantamiento en cuestion.
             * @type {(string | vanilla.MinecraftEnchantmentTypes)}
             */
            id: (string | vanilla.MinecraftEnchantmentTypes);

            /**
             * (Opcional) Nivel especifico del encantamiento en cuestion.
             * @type {?number}
             */
            specificLvl?: number;

            /**
             * (Opcional) Si se establece, pone el nivel maximo del encantamiento en cuestion.
             * @type {?boolean}
             */
            maxLvl?: boolean;
        }[];

        /**
         * (Opcional) Si se establece, los items iran a la segunda mano.
         * @type {?boolean}
         */
        setInOffhand?: boolean;

        /**
         * (Opcional) Si se establece, el shulker tendra todos los slots disponibles, relleno de este item en concreto.
         * @type {?boolean}
         */
        fillShulkerWithThisItem?: boolean;

        /**
         * (Opcional) Si se establece, se añade el tag de que es irrompible y no se rompera jamas el item.
         * @type {?boolean}
         */
        isUnbreaking?: boolean;
    }

    /**
     * Parametros en concreto que tendra el shulker y sus items a crear.
     * @interface ShulkerKitItemTemplate
     * @author HaJuegos - 25-12-2026
     */
    interface ShulkerKitItemTemplate {
        /**
         * Color del shulker a crear en cuestion.
         * @type {number}
         */
        shulkerColor: number;

        /**
         * (Opcional) Nombre del shulker en cuestion.
         * @type {?string}
         */
        shulkerName?: string;

        /**
         * (Opcional) Total de shulkers a crear con el mismo dato.
         * @type {?number}
         */
        countShulkers?: number;

        /**
         * Lista de items que tendra el shulker en cuestion.
         * @type {KitItemTemplate[]}
         */
        items: KitItemTemplate[];
    }
}