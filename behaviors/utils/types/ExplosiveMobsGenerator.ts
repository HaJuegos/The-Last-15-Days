export type {
    EntityTemplateParams,
    EntityComponentData,
    EntityExtraData,
    MobConfigTypes
};

/**
 * Tipado general para cuando se crea una plantilla de entidad en su estado override.
 * @author HaJuegos - 11-12-2026
 */
type EntityTemplateParams = (over?: any) => { finalBuild(): string; };

/**
 * Tipado general para la creacion de un componente nuevo y su ID a considerar.
 * @author HaJuegos - 11-12-2026
 */
type EntityComponentData = { idComp: string; };

/**
 * Tipados generales para la adicciones e implementaciones de datos nuevos para nuevas plantillas.
 * @author HaJuegos - 11-12-2026
 */
type EntityExtraData = {
    /**
     * (Opcional) Grupos de componentes a editar en concreto en la entidad.
     * @type {?Record<string, any>}
     */
    componentsGroups?: Record<string, any>;

    /**
     * (Opcional) Lista de componentes fijos a editar.
     * @type {?Record<string, any>}
     */
    components?: Record<string, any>;

    /**
     * (Opcional) Parametros adiccionales a eliminar de la entidad.
     * @type {?{ componentsGroups?: Record<string, EntityComponentData[]>; components?: string[]; events?: Record<string, any>; }}
     */
    remove?: {
        componentsGroups?: Record<string, string[]>;
        components?: string[];
        events?: Record<string, any>;
    };

    /**
     * (Opcional) Parametros adiccionales a añadir en la entidad.
     * @type {?{ componentsGroups?: Record<string, EntityComponentData[]>; components?: EntityComponentData[]; events?: Record<string, any>; }}
     */
    add?: {
        componentsGroups?: Record<string, EntityComponentData[]>;
        components?: EntityComponentData[];
        events?: Record<string, any>;
    };
};

/**
 * Tipado general para la configuracion general de las ediciones de entidades en las plantillas de entidades explosivas.
 * @author HaJuegos - 11-12-2026
 */
type MobConfigTypes = {
    /**
     * Plantilla de entidad a editar.
     * @type {EntityTemplateParams}
     */
    templateEntity: EntityTemplateParams;

    /**
     * (Opcional) Si se establece, ahora la entidad no va a explotar.
     * @type {?boolean}
     */
    excludeExplosive?: boolean;

    /**
     * (Opcional) Si se establece, ahora la entidad no va a atacar.
     * @type {?boolean}
     */
    excludeMelee?: boolean;

    /**
     * (Opcional) Datos adiccionales a implementar en la entidad.
     * @type {?EntityExtraData}
     */
    extraData?: EntityExtraData;

    /**
     * (Opcional) Data que no se quiere agregar en la entidad.
     * @type {?string[]}
     */
    skipData?: string[];

    /**
     * (Opcional) Valor de velocidad de melee attack en concreto a poner por entidad.
     * @type {?number}
     */
    speedAttack?: number;
};