import * as mc from "@minecraft/server";

import { afterEventsSimplified, customEventsManager, debugToolsSimplified, worldToolsSimplified } from "simplified-mojang-api";

import { TL15DBaseManager } from "../base";

/**
 * Clase hijo que se encarga de los eventos globales del mundo.
 * @extends {TL15DBaseManager}
 * @author HaJuegos - 14-03-2026
 */
class GlobalWorldEventsManager extends TL15DBaseManager {
    /**
     * Eventos principales de la clase cuando es inicialiada o llamada.
     * @constructor
     */
    constructor () {
        super();

        this.keepWorldDataAlive();
        this.checkBanState();
        this.checkHitboxesState();
        this.staticEvents();
    }

    /**
     * Metodo auxiliar que mantiene un check constante para mantener los datos del mundo activos y vivos.
     * @returns {void}
     * @author HaJuegos - 30-12-2026
     * @private
     */
    private keepWorldDataAlive(): void {
        const check = async () => {
            try {
                const entity = await this.getEntityDataWorld();

                if (entity.isValid) {
                    this.backupWorldData(entity);
                }
            } catch (e) {
                console.warn('[CATLOG] Error: No se pudo recuperar worlddata. Reintentando...', e);
            }
        };

        worldToolsSimplified.setRun(() => {
            void check();
        });

        worldToolsSimplified.setLoop(() => {
            void check();
        }, worldToolsSimplified.convertSecondsToTicks(5));

        mc.world.afterEvents.entityRemove.subscribe(({ typeId }) => {
            if (typeId !== 'ha:data_world') return;

            worldToolsSimplified.setDelay(() => {
                void check();
            }, 5);
        });

        worldToolsSimplified.listenerScriptEvents(({ id, sourceEntity }) => {
            if (id !== 'ha:backup_worlddata') return;
            if (!sourceEntity?.isValid) return;
            if (sourceEntity.typeId !== 'ha:data_world') return;

            this.backupWorldData(sourceEntity);
        });
    }

    /**
     * Metodo principal que revisa si hay un estado de baneo guardado en el mundo previamente.
     * @returns {void}
     * @author HaJuegos - 07-07-2026
     * @private
     */
    private checkBanState(): void {
        afterEventsSimplified.onPlayerSpawns(() => {
            const actualBanState = mc.world.getDynamicProperty('ha:ban_state') as boolean | undefined;

            if (actualBanState == undefined) return;

            TL15DBaseManager.banState = actualBanState;
        });
    }

    /**
     * Metodo principal que analiza si el jugador tenia activado previamente las hitboxes para ponerselas denuevo dependiendo el estado.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @private
     */
    private checkHitboxesState(): void {
        afterEventsSimplified.onPlayerSpawns((args) => {
            const ply = args.player;
            const stateHitboxes = ply.getDynamicProperty('ha:hitboxes_state') as boolean | undefined;

            if (stateHitboxes == undefined) return;

            if (stateHitboxes) {
                debugToolsSimplified.showHitboxes(ply);
            } else {
                debugToolsSimplified.stopHitboxes(ply);
            }
        });
    }

    /**
     * Eventos globales estaticos del mundo en general.
     * @returns {void}
     * @private
     * @author HaJuegos - 15-07-2026
     */
    private staticEvents(): void {
        worldToolsSimplified.listenerScriptEvents(async (args) => {
            const id = args.id;
            const sourceEntity = args.sourceEntity;
            const msg = args.message;

            if (!sourceEntity) return;
            if (!sourceEntity.isValid) return;

            switch (id) {
                case 'ha:final_addon': {
                    if (!(sourceEntity instanceof mc.Player)) return;
                    if (sourceEntity.hasTag('finalMsg')) return;

                    customEventsManager.createCustomClassicFormUI({
                        titleForm: { rawtext: [{ translate: 'ui.system.end_addon.thanks' }] },
                        headerText: { rawtext: [{ translate: 'ui.system.end_addon.header_thanks' }] },
                        bodyText: { rawtext: [{ translate: 'ui.system.end_addon.body_thanks' }] },
                        labelText: { rawtext: [{ translate: 'ui.system.end_addon.label_team' }] },
                        buttonsForm: [
                            { buttomText: { rawtext: [{ translate: 'ui.system.end_addon.button_ok' }] }, }
                        ],
                        showPly: {
                            targetPly: sourceEntity,
                            onCreate: (ply) => {
                                ply.playSound('random.levelup');
                                ply.playSound('ui.advancements.rare');
                                ply.playSound('music.final_music');
                            },
                            onClickBtn: (ply) => {
                                ply.addTag('finalMsg');
                            },
                            onErrForm: (ply) => {
                                if (!ply.hasTag('finalMsg')) {
                                    ply.runCommand(`scriptevent ha:final_addon`);
                                }
                            },
                            onClose: (ply) => {
                                ply.addTag('finalMsg');
                            }
                        }
                    });
                } break;
                case 'ha:no_sleeping_system': {
                    const ply = sourceEntity as mc.Player;

                    if (ply.getGameMode() == mc.GameMode.Spectator) return;

                    ply.removeTag('noSleepingYet');

                    if (msg == 'dia5') {
                        ply.sendMessage({ rawtext: [{ translate: 'chat.system.no_sleeping_alert' }] });
                        ply.playSound('mob.player_ghost.death_sound');

                        ply.addTag('alertSleep');
                    } else {
                        const newScore = worldToolsSimplified.changeScoreInObj(ply, 'ha:sleep_count', 'add', 1);

                        if (newScore && newScore >= 5) {
                            ply.sendMessage({ rawtext: [{ translate: 'chat.system.no_sleeping_alert' }] });
                            ply.playSound('mob.player_ghost.death_sound');

                            ply.addTag('alertSleep');
                        }
                    }
                } break;
                case 'ha:pickup_change': {
                    const chance = 0.01;

                    if (Math.random() > chance) return;

                    const ply = sourceEntity as mc.Player;

                    if (ply.hasTag('random1Picked')) return;

                    worldToolsSimplified.setDelay(() => {
                        if (!ply.isValid) return;

                        ply.addTag('random1Picked');
                        ply.playSound('ui.pickupthephone');
                        ply.onScreenDisplay.setTitle('random1');
                    }, worldToolsSimplified.convertSecondsToTicks(2));
                } break;
            }
        });
    }
}

new GlobalWorldEventsManager();