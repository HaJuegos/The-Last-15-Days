import * as mc from "@minecraft/server";
import * as vanilla from "@minecraft/vanilla-data";
import { beforeEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase principal que controla los comandos principales para poder cambiar la lista de items del fastitems en concreto.
 * @class CustomCmdsManager
 * @author HaJuegos - 25-12-2026
 * @export
 */
export class CustomCmdsManager {
    /**
     * Todos los items permitidos para el fast items, tanto por defecto, como dinamicamente.
     * @type {(string[] | vanilla.MinecraftItemTypes[])}
     * @author HaJuegos - 08-07-2026
     * @protected
     */
    protected static defaultFastItems: string[] | vanilla.MinecraftItemTypes[] = [
        vanilla.MinecraftItemTypes.TotemOfUndying,
        vanilla.MinecraftItemTypes.Shield,
        vanilla.MinecraftItemTypes.Arrow,
        vanilla.MinecraftItemTypes.FireworkRocket
    ];

    /**
    * Todos los comandos custom creados a base de una plantilla fija para ser registradas en el mundo.
    * @type {CustomCmdTemplate[]}
    * @author HaJuegos - 08-07-2026
    * @private
    * @readonly
    */
    private readonly customCmds: CustomCmdTemplate[] = [
        // Comando de fastitems
        {
            prefixCmd: 'ha:fastitems',
            description: 'ui.custom_command.desc.change_fastitems',
            permsLevel: mc.CommandPermissionLevel.GameDirectors,
            cheatsEnabled: true,
            customEnums: {
                'ha:enum_fastitems': ['add', 'replace']
            },
            paramsCmd: [
                { name: 'method', enumName: 'ha:enum_fastitems', type: mc.CustomCommandParamType.Enum },
                { name: 'item1', type: mc.CustomCommandParamType.ItemType }
            ],
            optionalParamsCmd: [
                { name: 'item2', type: mc.CustomCommandParamType.ItemType },
                { name: 'item3', type: mc.CustomCommandParamType.ItemType },
                { name: 'item4', type: mc.CustomCommandParamType.ItemType },
                { name: 'item5', type: mc.CustomCommandParamType.ItemType },
                { name: 'item6', type: mc.CustomCommandParamType.ItemType },
                { name: 'item7', type: mc.CustomCommandParamType.ItemType }
            ],
            onRunCmd: (sourcePly, method: 'add' | 'replace', ...items: (mc.ItemType | undefined)[]) => {
                worldToolsSimplified.setRun(() => {
                    const mapItems = items.filter(i => i != undefined).map(i => i!.id);
                    const baseList = method == 'add' ? CustomCmdsManager.getFastItems() : [];
                    const newList = [...new Set([...baseList, ...mapItems])];

                    mc.world.setDynamicProperty('ha:fastitems_list', JSON.stringify(newList));

                    sourcePly.sendMessage({ rawtext: [{ translate: 'chat.system.fastitems_system.items_changed' }] });
                    sourcePly.playSound('random.levelup');
                });
            }
        },
    ];

    /**
     * Eventos principales de la clase cuando es inicializada.
     * @constructor
     */
    constructor () {
        this.registerCmds();
    }

    /**
     * Metodo auxiliar publico que obtiene la lista por defecto de los fastitems.
     * @returns {string[]} Devuelve la lista formateada completa.
     * @author HaJuegos - 25-12-2026
     * @protected
     * @static
     */
    protected static getFastItems(): string[] {
        try {
            const saved = mc.world.getDynamicProperty('ha:fastitems_list') as string | undefined;

            if (saved) {
                return JSON.parse(saved);
            };
        } catch { }

        return CustomCmdsManager.defaultFastItems;
    }

    /**
     * Metodo principal que registra todos los comandos customs creados a base de una plantilla fija.
     * @returns {void}
     * @author HaJuegos - 07-07-2026
     * @private
     */
    private registerCmds(): void {
        for (const cmd of this.customCmds) {
            beforeEventsSimplified.createCustomCommand({
                name: cmd.prefixCmd,
                description: cmd.description,
                cheatsRequired: cmd.cheatsEnabled,
                mandatoryParameters: cmd.paramsCmd,
                optionalParameters: cmd.optionalParamsCmd,
                permissionLevel: cmd.permsLevel
            }, (origin, ...args) => {
                const ply = origin.sourceEntity;

                if (ply instanceof mc.Player) {
                    return cmd.onRunCmd(ply, ...args);
                }
            }, cmd.customEnums);
        }
    }
}