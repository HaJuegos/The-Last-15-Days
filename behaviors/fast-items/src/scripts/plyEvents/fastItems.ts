import * as mc from "@minecraft/server";

import { customEventsManager } from "simplified-mojang-api";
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

        this.totemSystem();
    }

    /**
    * Metodo que maneja el sistema del uso de totems y el fast items.
    * @returns {void}
    * @author HaJuegos - 19-03-2026
    * @private
    */
    private totemSystem(): void {
        customEventsManager.fastItemsSystem(() => CustomCmdsManager.getFastItems().map(typeId => ({ typeId }) as mc.ItemStack));
    }
}

new PlyFastItemsManager();