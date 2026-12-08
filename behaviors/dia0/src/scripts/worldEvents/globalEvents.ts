import * as mc from "@minecraft/server";
import { MinecraftBlockTypes } from "@minecraft/vanilla-data";

import { beforeEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase hijo que se encarga de los eventos globales del mundo.
 * @author HaJuegos - 14-03-2026
 */
class GlobalWorldEventsManager {
    /**
     * Eventos principales de la clase cuando es inicialiada o llamada.
     * @constructor
     */
    constructor () {
        this.blockSpawners();
    }

    /**
     * Metodo auxiliar que bloquea los spawners manuales creados por el jugador.
     * @returns {void}
     * @private
     * @author HaJuegos - 23-06-2026
     */
    private blockSpawners(): void {
        beforeEventsSimplified.onPlaceBlock((args) => {
            const ply = args.player;
            const beforeBlock = args.block;
            const armorInv = ply.getComponent(mc.EntityComponentTypes.Equippable);

            if (!armorInv) return;

            const mainItem = armorInv.getEquipment(mc.EquipmentSlot.Mainhand);

            if (mainItem?.typeId == MinecraftBlockTypes.WitherSkeletonSkull) {
                const adjacentBlocks = [
                    beforeBlock.below(), beforeBlock.above(),
                    beforeBlock.north(), beforeBlock.south(),
                    beforeBlock.east(), beforeBlock.west()
                ];

                const isNearSoulBlock = adjacentBlocks.some(b => b && (b.typeId == MinecraftBlockTypes.SoulSand || b.typeId == MinecraftBlockTypes.SoulSoil));

                if (isNearSoulBlock) {
                    args.cancel = true;

                    worldToolsSimplified.setRun(() => {
                        ply.playSound('ui.error_sound');
                        ply.sendMessage({ rawtext: [{ translate: 'chat.system.nowitheryet' }] });
                    });
                }
            }
        });
    }
}

new GlobalWorldEventsManager();