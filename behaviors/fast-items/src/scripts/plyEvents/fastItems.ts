import * as mc from "@minecraft/server";

import { afterEventsSimplified, customEventsManager } from "simplified-mojang-api";
import { CustomCmdsManager } from "./customCmds";

/**
 * Clase principal encargado de iniciarlizar la mecanica del fast items y actualizar la lista de items.
 * @class PlyFastItemsManager
 * @extends {CustomCmdsManager}
 * @author HaJuegos - 25-12-2026
 */
class PlyFastItemsManager extends CustomCmdsManager {
    /**
     * Eventos principales de la clase cuando es llamada o inicialiazada.
     * @author HaJuegos - 25-12-2026
     * @constructor
     */
    constructor () {
        super();

        this.checkListOfFasItems();
        this.totemSystem();
    }

    /**
    * Metodo principal que calcula dinamicamente la lista de items rapidos en el mundo.
    * @returns {void}
    * @author HaJuegos - 08-07-2026
    * @private
    */
    private checkListOfFasItems(): void {
        afterEventsSimplified.onWorldReady(() => {
            const listOfItemsLocal = mc.world.getDynamicProperty('ha:fastitems_list') as string | undefined;

            if (listOfItemsLocal) {
                try {
                    CustomCmdsManager.listOfFastItems = JSON.parse(listOfItemsLocal);
                } catch (e) { }
            }

            customEventsManager.fastItemsSystem(() => CustomCmdsManager.listOfFastItems);
        });

        afterEventsSimplified.onPlayerSpawns(() => {
            const listOfItemsLocal = mc.world.getDynamicProperty('ha:fastitems_list') as string | undefined;

            if (listOfItemsLocal) {
                try {
                    CustomCmdsManager.listOfFastItems = JSON.parse(listOfItemsLocal);
                } catch (e) { }
            }

            customEventsManager.fastItemsSystem(() => CustomCmdsManager.listOfFastItems);
        });
    }

    /**
    * Metodo que maneja el sistema del uso de totems y el fast items.
    * @returns {void}
    * @author HaJuegos - 19-03-2026
    * @private
    */
    private totemSystem(): void {
        customEventsManager.fastItemsSystem(() => CustomCmdsManager.listOfFastItems);
    }
}

new PlyFastItemsManager();