import * as mc from "@minecraft/server";
import * as vanilla from "@minecraft/vanilla-data";

import { afterEventsSimplified, beforeEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase global que controla los eventos principales del add-on respecto a entidades.
 * @typedef {EntityEventsManager}
 * @author HaJuegos - 26-07-2026
 */
class EntityEventsManager {
    /**
     * Lista de items que da RoyerBot a lo largo de los dias del add-on.
     * @type {Record<number, { items: Record<string | vanilla.MinecraftItemTypes, number>; }>}
     * @readonly
     * @private
     */
    private readonly RoyerNPCRecos: Record<number, { items: Record<string | vanilla.MinecraftItemTypes, number>; events?: string[]; }> = {
        0: {
            items: {
                [vanilla.MinecraftItemTypes.EnchantedGoldenApple]: 1
            }
        },
        1: {
            items: {
                [vanilla.MinecraftItemTypes.Cookie]: 10
            }
        },
        2: {
            items: {
                [vanilla.MinecraftItemTypes.GoldenApple]: 10
            }
        },
        3: {
            items: {
                ['ha:iron_apple']: 2
            }
        },
        4: {
            items: {
                ['ha:dynamite_item']: 5,
                [vanilla.MinecraftItemTypes.EmeraldBlock]: 10,
            }
        },
        5: {
            items: {
                [vanilla.MinecraftItemTypes.Slime]: 2,
                [vanilla.MinecraftItemTypes.BlazeRod]: 2,
            }
        },
        6: {
            items: {
                [vanilla.MinecraftItemTypes.TurtleScute]: 5
            }
        },
        7: {
            items: {
                [vanilla.MinecraftItemTypes.TotemOfUndying]: 2
            }
        },
        8: {
            items: {
                ["ha:allay_dust"]: 16
            }
        },
        9: {
            items: {
                ["ha:soul_fire"]: 2
            }
        },
        10: {
            items: {
                ["ha:invocation_skull"]: 2
            }
        },
        11: {
            items: {},
            events: [
                "ha:explode"
            ]
        }
    };

    /**
     * Eventos principales de la clase cuando es llamada o inicializada.
     * @constructor
     */
    constructor () {
        this.bellRaidGlowing();
        this.staticEvents();
        this.inmunePlyGhost();
        this.royerBotEvents();
    }

    /**
     * Metodo auxiliar que establece la inmunidad del fantasma de un jugador cuando reciba daño de un no jugador.
     * @returns {void}
     * @author HaJuegos - 17-09-2026
     * @private
     */
    private inmunePlyGhost(): void {
        beforeEventsSimplified.onEntityHurt((args) => {
            const { hurtEntity: hitEntity, damageSource: source } = args;
            const sourceEntity = source.damagingEntity;

            if (hitEntity.typeId == 'ha:player_ghost') {
                const isPlayer = sourceEntity instanceof mc.Player;
                const isBrute = sourceEntity?.typeId == vanilla.MinecraftEntityTypes.PiglinBrute;

                if (!isPlayer && !isBrute) {
                    args.cancel = true;
                }
            }
        });
    }

    /**
     * Metodo auxiliar que calcula si un jugador puede interactuar y activar el efecto de glowing en una campana.
     * @returns {void}
     * @author HaJuegos - 01-09-2026
     * @private
     */
    private bellRaidGlowing(): void {
        const raidMobs: vanilla.MinecraftEntityTypes[] | string[] = [
            vanilla.MinecraftEntityTypes.Pillager,
            vanilla.MinecraftEntityTypes.Vindicator,
            vanilla.MinecraftEntityTypes.EvocationIllager,
            vanilla.MinecraftEntityTypes.Vex,
            vanilla.MinecraftEntityTypes.Ravager,
            vanilla.MinecraftEntityTypes.Witch,
            'ha:bomber_pillager',
        ];

        beforeEventsSimplified.onInteractBlock(async (args) => {
            const { block, isFirstEvent: firstAttp, player: ply } = args;

            if (block.isValid && block.typeId == vanilla.MinecraftBlockTypes.Bell && firstAttp) {
                await null;

                const canInteract = block.permutation.getState('toggle_bit');

                if (!canInteract) return;

                const cooldownBell = 10;
                const lastUse = ply.getDynamicProperty('ha:cooldown_bell') as number ?? 0;
                const elapsed = (Date.now() - lastUse) / 1000;

                if (elapsed < cooldownBell) return;

                block.setPermutation(block.permutation.withState('toggle_bit', false));

                const coords = block.location;
                const dime = block.dimension;
                const center = {
                    x: coords.x + 0.5,
                    y: coords.y + 0.5,
                    z: coords.z + 0.5
                };

                const entitiesNear = dime.getEntities({
                    location: center,
                    maxDistance: 75
                }).filter(e => raidMobs.includes(e.typeId));

                if (entitiesNear.length == 0) return;

                ply.setDynamicProperty('ha:cooldown_bell', Date.now());
                dime.playSound('ambient.reveal_raid', coords);

                worldToolsSimplified.setDelay(() => {
                    for (const entity of entitiesNear) {
                        if (!entity.isValid) continue;

                        try {
                            entity.triggerEvent('ha:set_glow');
                        } catch { }
                    }
                }, worldToolsSimplified.convertSecondsToTicks(2));
            }
        });
    }

    /**
     * Metodo auxiliar que ejecuta los eventos relacionados al NPC de RoyerBot.
     * @returns {void}
     * @author HaJuegos - 14-11-2026
     * @private
     */
    private royerBotEvents(): void {
        worldToolsSimplified.listenerScriptEvents((args) => {
            const { id, initiator: initPly, sourceEntity: npcEntity, message: msg } = args;

            if (id == 'ha:royernpc_dialog' && npcEntity && (initPly instanceof mc.Player)) {
                const dayI = parseInt(msg, 10);
                const data = this.RoyerNPCRecos[dayI];

                if (!data) return;

                const keyProp = `ha:royerbot_claimed_${dayI}`;
                const alreadyClaimed = initPly.getDynamicProperty(keyProp) as boolean ?? false;

                if (alreadyClaimed) {
                    npcEntity.runCommand(`dialogue open @s "${initPly.name}" "royerbot_dialogue.dia0.btn1.dialogue.alr"`);
                } else {
                    initPly.setDynamicProperty(keyProp, true);

                    const inv = initPly.getComponent(mc.EntityComponentTypes.Inventory)?.container as mc.Container;

                    if (inv) {
                        for (const [item, val] of Object.entries(data.items)) {
                            inv.addItem(new mc.ItemStack(item, val));
                        }
                    }

                    const totalDialogs = initPly.getDynamicProperty('ha:total_dialogs_royerbot') as number ?? 0;

                    initPly.setDynamicProperty('ha:total_dialogs_royerbot', totalDialogs + 1);

                    if (data.events) {
                        for (const cmd of data.events) {
                            npcEntity.triggerEvent(cmd);
                        }

                        return;
                    }

                    npcEntity.runCommand(`dialogue open @s "${initPly.name}" "royerbot_dialogue.dia0.btn1.dialogue"`);
                }
            }
        });
    }

    /**
     * Metodo principal que controla los eventos estaticos que pasen en los add-ons en general.
     * @returns {void}
     * @author HaJuegos - 26-07-2026
     * @private
     */
    private staticEvents(): void {
        worldToolsSimplified.listenerScriptEvents((args) => {
            const entity = args.sourceEntity;

            if (!entity) return;
            if (!entity.isValid) return;

            const dime = entity.dimension;
            const nearPlys = (() => {
                return dime.getPlayers({ location: entity.location, maxDistance: 100 });
            });

            const id = args.id;
            const msg = Number(args.message);

            if (id == 'ha:garfield_pre-dialog') {
                const dialogs = [
                    'dialogue.garfield.pre-dialog1',
                    'dialogue.garfield.pre-dialog2',
                    'dialogue.garfield.pre-dialog3',
                    'dialogue.garfield.pre-dialog4',
                    'dialogue.garfield.pre-dialog5',
                    'dialogue.garfield.pre-dialogfinal',
                ];

                for (const ply of nearPlys()) {
                    ply.sendMessage({ rawtext: [{ translate: `${dialogs[msg - 1]}` }] });
                }
            } else if (id == 'ha:garfield_start_fight') {
                let musicPlys: string[] = [];

                /**
                 * Lista de mobs que genera garfield en concreto.
                 * @type {({ type: vanilla.MinecraftEntityTypes | string; amount: number; }[])}
                 * @author HaJuegos - 29-07-2026
                 */
                const summonChoices: { type: vanilla.MinecraftEntityTypes | string; amount: number; }[] = [
                    { type: vanilla.MinecraftEntityTypes.Tnt, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Fox, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Bee, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Bogged, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.WitherSkeleton, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Witch, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Pillager, amount: 4 },
                    { type: "ha:bomber_pillager", amount: 2 },
                    { type: vanilla.MinecraftEntityTypes.Ravager, amount: 2 },
                    { type: vanilla.MinecraftEntityTypes.Creeper, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Vindicator, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.Zombie, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.CaveSpider, amount: 4 },
                    { type: vanilla.MinecraftEntityTypes.ElderGuardian, amount: 4 }
                ];

                const loopId = worldToolsSimplified.setLoop(() => {
                    if (!entity.isValid) return;

                    const currentPlts = nearPlys();
                    const idsPlys = currentPlts.map(p => p.id);

                    for (let i = musicPlys.length - 1; i >= 0; i--) {
                        if (!idsPlys.includes(musicPlys[i])) {
                            const ply = dime.getPlayers().find(p => p.id == musicPlys[i]);

                            if (ply) {
                                ply.stopMusic();
                            }

                            musicPlys.splice(i, 1);
                        }
                    }

                    for (const ply of currentPlts) {
                        if (!musicPlys.includes(ply.id)) {
                            ply.playMusic('music.garfield_boss', { loop: true });
                            musicPlys.push(ply.id);
                        }
                    }
                }, worldToolsSimplified.convertSecondsToTicks(1));

                const loopExplodes = worldToolsSimplified.setLoop(() => {
                    if (!entity.isValid) return;

                    dime.createExplosion(entity.location, 4, { allowUnderwater: true, breaksBlocks: true, source: entity });
                }, worldToolsSimplified.convertSecondsToTicks(10));

                const loopEntities = worldToolsSimplified.setLoop(() => {
                    if (!entity.isValid) return;

                    const target = entity.target;
                    const centerLoc = (target && target.isValid && Math.random() < 0.5) ? target.location : entity.location;
                    const choice = summonChoices[Math.floor(Math.random() * summonChoices.length)];

                    for (let i = 0; i < choice.amount; i++) {
                        const angle = (i / choice.amount) * Math.PI * 2;
                        const offsetX = Math.cos(angle) * 3;
                        const offsetZ = Math.sin(angle) * 3;
                        const spawnLoc = {
                            x: centerLoc.x + offsetX,
                            y: centerLoc.y,
                            z: centerLoc.z + offsetZ
                        };
                        dime.spawnEntity(choice.type as mc.VanillaEntityIdentifier, spawnLoc, { spawnEvent: 'minecraft:entity_spawned' });
                    }
                }, worldToolsSimplified.convertSecondsToTicks(10));

                afterEventsSimplified.onEntityDie((args) => {
                    const entity = args.deadEntity;

                    if (!entity.isValid) return;

                    const dime = entity.dimension;
                    const plys = dime.getPlayers();

                    if (entity.typeId == 'ha:garfield') {
                        worldToolsSimplified.stopLoop(loopExplodes);
                        worldToolsSimplified.stopLoop(loopId);
                        worldToolsSimplified.stopLoop(loopEntities);

                        for (const ply of plys) {
                            ply.stopMusic();
                        }
                    }
                });
            }
        });
    }
}

new EntityEventsManager();