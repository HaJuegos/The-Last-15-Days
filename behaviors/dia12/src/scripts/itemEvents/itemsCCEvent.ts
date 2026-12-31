import * as mc from "@minecraft/server";

import { afterEventsSimplified, beforeEventsSimplified, ButtonFormBase, customEventsManager, worldToolsSimplified } from "simplified-mojang-api";
import { TL15DBaseManager } from "../base";

/**
 * Clase hijo que se encarga de los eventos principales de los componentes custom de los items custom.
 * @extends {TL15DBaseManager}
 * @author HaJuegos - 23-03-2026
 */
class ItemCustomComponentsManager extends TL15DBaseManager {
    /**
     * Lista de todos los componentes custom a añadir respecto a items.
     * @type {ItemCustomCTemplate[]}
     * @author HaJuegos - 09-07-2026
     * @private
     * @readonly
     */
    private readonly listOfComponents: ItemCustomCTemplate[] = [
        // Iron Apple Events
        {
            idComponent: 'ha:iron_apple_events',
            events: {
                onConsume(args) {
                    const entity = args.source;
                    const name = (entity instanceof mc.Player) ? entity.name : entity.typeId.split(':').pop()!.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
                    const effects: { id: string; seconds: number; lvl: number; }[] = [
                        { id: 'health_boost', seconds: worldToolsSimplified.convertSecondsToTicks(30), lvl: 3 },
                        { id: 'instant_health', seconds: worldToolsSimplified.convertSecondsToTicks(1), lvl: 0 },
                        { id: 'resistance', seconds: worldToolsSimplified.convertSecondsToTicks(30), lvl: 2 },
                        { id: 'regeneration', seconds: worldToolsSimplified.convertSecondsToTicks(5), lvl: 2 }
                    ];

                    for (const effect of effects) {
                        entity.addEffect(effect.id, effect.seconds, { amplifier: effect.lvl, showParticles: true });
                    }

                    worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.eat_iron_apple', with: { rawtext: [{ text: `${name}` }, { translate: 'item.ha:iron_apple' }] } }] });
                }
            }
        },
        // Lasagna Events
        {
            idComponent: 'ha:lasagna_events',
            events: {
                onConsume: (args) => {
                    const source = args.source;
                    const effects: Record<string, number> = {
                        'absorption': 4,
                        'haste': 4,
                        'speed': 2,
                        'health_boost': 2,
                        'resistance': 1
                    };

                    for (const [effect, level] of Object.entries(effects)) {
                        source.addEffect(effect, worldToolsSimplified.convertSecondsToTicks(60), { amplifier: level });
                    }
                }
            }
        },
        // Allay Dust Events
        {
            idComponent: 'ha:allay_dust_events',
            events: {
                onConsume: (args) => {
                    const sourceEntity = args.source;

                    worldToolsSimplified.setRun(() => {
                        sourceEntity.addEffect('levitation', worldToolsSimplified.convertSecondsToTicks(20), { amplifier: 0 });
                    });
                }
            }
        },
        // Allay Essence Events
        {
            idComponent: 'ha:allay_essence_events',
            events: {
                onConsume: (args) => {
                    const sourceEntity = args.source;

                    worldToolsSimplified.setRun(() => {
                        sourceEntity.addEffect('levitation', worldToolsSimplified.convertSecondsToTicks(20), { amplifier: 2 });
                        sourceEntity.addEffect('resistance', worldToolsSimplified.convertSecondsToTicks(10), { amplifier: 4 });
                    });
                }
            }
        },
        // Soul Link Events
        {
            idComponent: 'ha:soul_link_events',
            events: {
                onUse: async (args) => {
                    const sourceEntity = args.source;
                    const entityWorldData = await this.getEntityDataWorld();
                    const totalDeaths = worldToolsSimplified.getScoreInObj(entityWorldData, 'ha:death_counter');
                    const objDeaths = worldToolsSimplified.getOrCreateScoreboardObj('ha:list_deaths') as mc.ScoreboardObjective;

                    if (sourceEntity.hasTag('isLinked')) {
                        worldToolsSimplified.setRun(() => {
                            sourceEntity.sendMessage({ rawtext: [{ translate: 'chat.system.soul_link.alr_used' }] });
                            sourceEntity.playSound('ui.error_item');
                        });

                        return;
                    }

                    if (!totalDeaths || totalDeaths <= 0) {
                        worldToolsSimplified.setRun(() => {
                            sourceEntity.sendMessage({ rawtext: [{ translate: 'chat.system.soul_link.no_plys_deaths' }] });
                            sourceEntity.playSound('ui.error_item');
                        });

                        return;
                    }

                    const deathDataPre = objDeaths.getParticipants().map(data => data.displayName);
                    const uniquePlys = new Map<string, string>();

                    for (const data of deathDataPre) {
                        const [name, id, linked] = data.split(':');

                        if ((name && id && linked == 'false') || (name && id && !linked)) {
                            uniquePlys.set(id, name);
                        }
                    }

                    if (uniquePlys.size <= 0) {
                        worldToolsSimplified.setRun(() => {
                            sourceEntity.sendMessage({ rawtext: [{ translate: 'chat.system.soul_link.no_plys_deaths' }] });
                            sourceEntity.playSound('ui.error_item');
                        });

                        return;
                    }

                    const buttons: ButtonFormBase[] = [];
                    const btnInds: string[] = [];

                    uniquePlys.forEach((name, id) => {
                        buttons.push({ buttomText: name, iconButtomUI: 'textures/ui/custom/default_headsteve' });
                        btnInds.push(id);
                    });

                    customEventsManager.createCustomClassicFormUI({
                        titleForm: { rawtext: [{ translate: 'ui.list_players_death.title' }] },
                        bodyText: { rawtext: [{ translate: 'ui.list_players_death.body' }] },
                        buttonsForm: buttons,
                        showPly: {
                            targetPly: sourceEntity,
                            onCreate: (ply) => {
                                worldToolsSimplified.setRun(() => {
                                    ply.playSound('random.enderchestopen');
                                    ply.playSound('ambient.soul_link');
                                    ply.addEffect('slowness', worldToolsSimplified.convertSecondsToTicks(99999), { amplifier: 7, showParticles: false });
                                    ply.runCommand(`fog @s push ha:fog_soul_linked_start soullink`);
                                });
                            },
                            onClickBtn: (ply, btn) => {
                                const targetPlayerId = btnInds[btn];

                                worldToolsSimplified.setRun(async () => {
                                    try {
                                        if (!ply.isValid || !targetPlayerId) return;

                                        const entityWorldData = await this.getEntityDataWorld();

                                        if (!ply.isValid) return;

                                        const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container;
                                        const health = ply.getComponent(mc.EntityComponentTypes.Health);

                                        if (!inv || !health) return;

                                        const slot = ply.selectedSlotIndex;
                                        const item = inv.getItem(slot);

                                        if (item?.typeId != 'ha:soul_link') {
                                            ply.playSound('ui.error_item');
                                            return;
                                        }

                                        if (ply.hasTag('isLinked')) {
                                            ply.sendMessage({ rawtext: [{ translate: 'chat.system.soul_link.alr_used' }] });
                                            ply.playSound('ui.error_item');
                                            return;
                                        }

                                        const deathEntry = objDeaths.getParticipants().find(entry => {
                                            const [, id, linked] = entry.displayName.split(':');

                                            return id === targetPlayerId && (linked === 'false' || linked === undefined);
                                        });

                                        if (!deathEntry) {
                                            ply.sendMessage({ rawtext: [{ translate: 'chat.system.soul_link.no_plys_deaths' }] });
                                            ply.playSound('ui.error_item');
                                            return;
                                        }

                                        const [targetName, targetID] = deathEntry.displayName.split(':');

                                        if (!targetName || !targetID || targetID === ply.id) return;

                                        const pending = worldToolsSimplified.getOrCreateScoreboardObj('ha:pending_revive') as mc.ScoreboardObjective;
                                        const alreadyPending = pending.getParticipants().some(entry => entry.displayName.split(':')[1] === targetID);

                                        if (alreadyPending) {
                                            ply.playSound('ui.error_item');
                                            return;
                                        }

                                        const objTotal = worldToolsSimplified.getOrCreateScoreboardObj('totalLives', 'ui.scoreboard.obj.title') as mc.ScoreboardObjective;
                                        const currentLinkeds = worldToolsSimplified.getScoreInObj(entityWorldData, 'ha:linkeds_counter');
                                        const newLinkeds = Math.max(0, currentLinkeds) + 1;
                                        const currentDeaths = worldToolsSimplified.getScoreInObj(entityWorldData, 'ha:death_counter');
                                        const linkEntry = `${targetName}:${targetID}:false:${ply.name}:${ply.id}:false`;
                                        const links = worldToolsSimplified.getOrCreateScoreboardObj('ha:plys_linkeds') as mc.ScoreboardObjective;
                                        const previousDeathScore = objDeaths.getScore(deathEntry);

                                        if (!objDeaths.removeParticipant(deathEntry)) return;

                                        try {
                                            links.setScore(linkEntry, newLinkeds);
                                            pending.setScore(`${targetName}:${targetID}`, newLinkeds);
                                        } catch (e) {
                                            links.removeParticipant(linkEntry);
                                            objDeaths.setScore(deathEntry.displayName, previousDeathScore ?? 1);

                                            throw e;
                                        }

                                        ply.addTag('isLinked');
                                        inv.setItem(slot, undefined);
                                        worldToolsSimplified.changeScoreInObj(entityWorldData, 'ha:linkeds_counter', 'set', newLinkeds);
                                        worldToolsSimplified.changeScoreInObj(entityWorldData, 'ha:death_counter', 'set', Math.max(0, currentDeaths - 1));
                                        objTotal.addScore('ui.scoreboard.scores.deaths', -1);
                                        entityWorldData.runCommand('scriptevent ha:backup_worlddata');

                                        const coords = ply.location;
                                        const dime = ply.dimension;

                                        const newHealth = Math.max(1, Math.floor(health.currentValue / 2));

                                        health.setCurrentValue(newHealth);

                                        ply.spawnParticle('ha:totem_link_particle', coords);
                                        ply.spawnParticle('minecraft:totem_particle', coords);

                                        ply.playSound('ui.soul_linked_used');
                                        ply.playSound('random.totem', { volume: 0.35 });

                                        worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.soul_link.select_player', with: { rawtext: [{ text: targetName }, { text: ply.name }] } }] });
                                        dime.runCommand(`playsound ui.soul_linked_used @a ${coords.x} ${coords.y} ${coords.z}`);
                                        dime.runCommand(`playsound random.totem @a ${coords.x} ${coords.y} ${coords.z} 0.35`);
                                    } catch (e) {
                                        if (ply.isValid) {
                                            ply.playSound('ui.error_item');
                                        }
                                    } finally {
                                        if (ply.isValid) {
                                            ply.stopSound('ambient.soul_link');
                                            ply.removeEffect('slowness');
                                            ply.runCommand('fog @s remove soullink');
                                        }
                                    }
                                });
                            },
                            onClose: (ply) => {
                                worldToolsSimplified.setRun(() => {
                                    ply.playSound('random.enderchestclosed');
                                    ply.stopSound('ambient.soul_link');
                                    ply.removeEffect('slowness');
                                    ply.runCommand(`fog @s remove soullink`);
                                });
                            }
                        },
                    });
                }
            }
        },
        // Knowledge Book Events
        {
            idComponent: 'ha:knowledge_book_events',
            events: {
                onUse: (args) => {
                    const ply = args.source;
                    const debuffMap: Record<string, string> = {
                        'abyssal': 'chat.system.debuff_name.abyssal',
                        'colossus': 'chat.system.debuff_name.colossus',
                        'hunger': 'chat.system.debuff_name.hunger',
                        'shadows': 'chat.system.debuff_name.shadows',
                        'soul': 'chat.system.debuff_name.decay',
                        'fury': 'chat.system.debuff_name.fury',
                        'void': 'chat.system.debuff_name.void'
                    };

                    const debuffIds = Object.keys(debuffMap);

                    let activeDebuffs: { transKey: string, timeTxt: string; }[] = [];

                    for (let i = 0; i < debuffIds.length; i++) {
                        const debuffID = debuffIds[i];

                        if (ply.hasTag(`ha:clear_debuff_${debuffID}`)) continue;

                        const totalS = worldToolsSimplified.getScoreInObj(ply, `ha:${debuffID}_s`);

                        if (totalS <= 0) continue;

                        const minutes = Math.floor(totalS / 60);
                        const seconds = totalS % 60;
                        const mStr = minutes.toString().padStart(2, '0');
                        const sStr = seconds.toString().padStart(2, '0');
                        const timeFormatted = `§7${mStr}:${sStr}§r`;
                        const transKey = debuffMap[debuffID];

                        activeDebuffs.push({ transKey, timeTxt: timeFormatted });
                    }

                    if (activeDebuffs.length == 0) {
                        ply.sendMessage({ rawtext: [{ translate: 'chat.system.ui.no_debuffs_timers' }] });
                        ply.playSound('ui.error_item');
                        return;
                    }

                    let finalText: any[] = [
                        { translate: 'ui.form_timers.main_text' }
                    ];

                    for (let i = 0; i < activeDebuffs.length; i++) {
                        finalText.push({ text: "- " });
                        finalText.push({ translate: activeDebuffs[i].transKey });
                        finalText.push({ text: `: ${activeDebuffs[i].timeTxt} ` });
                        finalText.push({ translate: 'ui.form_timers.time_remain' });

                        if (i < activeDebuffs.length - 1) {
                            finalText.push({ text: "\n\n" });
                        }
                    }

                    finalText.push({ text: "\n\n" });
                    finalText.push({ translate: 'ui.form_timers.final_title_form' });

                    customEventsManager.createCustomClassicFormUI({
                        titleForm: { rawtext: [{ translate: 'ui.form_timers.title_form' }] },
                        bodyText: { rawtext: finalText },
                        showPly: {
                            targetPly: ply,
                            onCreate: (ply) => {
                                ply.playSound('item.book.page_turn');
                                ply.playSound('particle.soul_escape');
                            }
                        }
                    });
                }
            }
        }
    ];

    /**
     * Eventos principales de la clase cuando es inicializada o llamada.
     * @constructor
     */
    constructor () {
        super();

        this.registerComponents();
        this.unbreakingNetheriteStuff();
    }

    /**
     * Metodo auxiliar principal que se encarga de asignar la tag de irrompible a los items de netherite con durabilidad.
     * @returns {void}
     * @author HaJuegos - 07-12-2026 
     * @private
     */
    private unbreakingNetheriteStuff(): void {
        afterEventsSimplified.onPlyInvChange((args => {
            const { player: ply, itemStack: item, slot } = args;

            if (!item) return;
            if (!item.typeId.includes('netherite')) return;

            const newItem = item.clone();
            const duraComp = newItem.getComponent(mc.ItemComponentTypes.Durability);

            if (!duraComp) return;

            const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container;

            if (!inv) return;

            if (!duraComp.unbreakable) {
                duraComp.unbreakable = true;
                inv.setItem(slot, newItem);
            }
        }));
    }

    /**
     * Metodo principal que registra los componentes custom de items especificos guardados en la variable.
     * @returns {void}
     * @author HaJuegos - 08-07-2026
     * @private
     */
    private registerComponents(): void {
        for (const component of this.listOfComponents) {
            beforeEventsSimplified.createItemComponent(component.idComponent, component.events);
        }
    }
}

new ItemCustomComponentsManager();