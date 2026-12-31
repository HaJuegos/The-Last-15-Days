import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

/**
 * Clase padre de todos los eventos principales del add-on a base de scripts.
 * @author HaJuegos - 11-03-2026
 */
export class TL15DBaseManager {
    /**
     * Metodo auxiliar principal que obtiene la entidad encargada de los datos del mundo guardados en el mundo.
     * @returns {mc.Entity} La entidad obtenida de los datos del mundo.
     * @author HaJuegos - 12-07-2026
     * @protected
     */
    protected async getEntityDataWorld(): Promise<mc.Entity> {
        await mc.system.waitTicks(1);

        const over = mc.world.getDimension(vanilla.MinecraftDimensionTypes.Overworld);

        for (let i = 0; i < 40; i++) {
            const entity = over.getEntities({ type: 'ha:data_world' }).find(entity => entity.isValid);

            if (entity) return entity;

            await mc.system.waitTicks(5);
        }

        throw new Error('[CATLOG] Error: No se pudo obtener worlddata después de 10 segundos.');
    }
}