import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { afterEventsSimplified, beforeEventsSimplified, customEventsManager, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase hijo que controla los eventos relacionados con los jugadores.
 * @author HaJuegos - 11-03-2026
 */
class PlyEventsManager {
    /**
     * Eventos iniciales de la clase cuando es llamada o inicializada.
     * @constructor
     */
    constructor () {
        this.blockPortals();
        this.breakBlocks();
        this.crownEffctsEvn();
        this.itemsSystem();
        this.parrySystem();
        this.staticEvents();
    }

    /**
     * Sistema de parrys curioso para los proyectiles que se pueden devolver.
     * @returns {void}
     * @author HaJuegos - 29-07-2026
     * @private
     */
    private parrySystem(): void {
        afterEventsSimplified.onHitEntity((args) => {
            const hitEntity = args.hitEntity;
            const sourceEntity = args.damagingEntity;

            if (!hitEntity.isValid) return;

            if (hitEntity.typeId == 'ha:dynamite' && (sourceEntity instanceof mc.Player)) {
                const variant = hitEntity.getComponent(mc.EntityComponentTypes.SkinId)?.value as number;
                const dime = hitEntity.dimension;

                if (variant != 1) return;
                if (hitEntity.isOnGround) return;

                const viewDirection = sourceEntity.getViewDirection();
                const parryPower = 2.5;

                const impulseVector = {
                    x: viewDirection.x * parryPower,
                    y: viewDirection.y * parryPower,
                    z: viewDirection.z * parryPower
                };

                hitEntity.clearVelocity();
                hitEntity.applyImpulse(impulseVector);
                hitEntity.applyImpulse(impulseVector);
                hitEntity.triggerEvent('ha:convert_to_player');

                dime.playSound("mob.dynamite.parried", sourceEntity.location);
                dime.spawnParticle("minecraft:critical_hit_emitter", hitEntity.location);
            }
        });
    }

    /**
     * Metodo auxiliar que controla el bloqueo de los portales, de forma temporal. 
     * @author HaJuegos - 15-03-2026
     * @private
     */
    private blockPortals(): void {
        beforeEventsSimplified.onInteractBlock((args) => {
            const ply = args.player;
            const block = args.block;
            const item = args.itemStack;

            if (!item) return;

            const isEndAttempt = block.typeId == vanilla.MinecraftBlockTypes.EndPortalFrame && item.typeId == vanilla.MinecraftItemTypes.EnderEye;

            if (isEndAttempt) {
                args.cancel = true;

                worldToolsSimplified.setRun(() => {
                    ply.playSound('ui.error_sound');
                    ply.sendMessage({ translate: 'chat.system.error_no_perms' });
                });
            }
        });
    }

    /**
     * Metodo principal que contiene la logicas de cuando un jugador rompe un bloque en concreto y pasan cosas.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private breakBlocks(): void {
        beforeEventsSimplified.onBreakBlock((args) => {
            const block = args.block;
            const ply = args.player;

            if (block.typeId == vanilla.MinecraftBlockTypes.DiamondOre || block.typeId == vanilla.MinecraftBlockTypes.DeepslateDiamondOre) {
                worldToolsSimplified.setRun(() => {
                    ply.applyDamage(4, { cause: mc.EntityDamageCause.sonicBoom });
                });
            }
        });

        afterEventsSimplified.onPlyStartBreakBlock((args) => {
            const { block, dimension: dime } = args;
            const bannedBlocks: string[] = [
                vanilla.MinecraftBlockTypes.NetheriteBlock,
                vanilla.MinecraftBlockTypes.AncientDebris,
            ];

            if (bannedBlocks.includes(block.typeId)) {
                const coords = block.location;

                dime.setBlockType(coords, vanilla.MinecraftBlockTypes.Netherrack);
                dime.spawnParticle('minecraft:trial_spawner_detection', coords);
                dime.playSound('trial_spawner.spawn_mob', coords);
            }
        });
    }

    /**
     * Metodo auxiliar que contiene los eventos relacionados cuando un jugador exclusivamente usa un totem.
     * @returns {void}
     * @author HaJuegos - 03-12-2026
     * @private
     */
    private crownEffctsEvn(): void {
        const setEffecs = ((entity: mc.Player, dime: mc.Dimension) => {
            if (entity.hasTag('crownInInv')) {
                worldToolsSimplified.setRun(() => {
                    if (dime.id == 'minecraft:nether') {
                        entity.runCommand(`effect @s resistance infinite 1 true`);
                        entity.runCommand(`effect @s strength infinite 1 true`);
                    } else {
                        entity.runCommand(`effect @s clear resistance`);
                        entity.runCommand(`effect @s clear strength`);
                    }

                    entity.runCommand(`effect @s fire_resistance infinite 0 true`);
                });
            }
        });

        customEventsManager.onEntityUseTotem((entity) => {
            if (!(entity instanceof mc.Player)) return;

            const dime = entity.dimension;

            setEffecs(entity, dime);
        });

        afterEventsSimplified.onChangeDimension((args) => {
            const { toDimension: dime, player: ply } = args;

            setEffecs(ply, dime);
        });

        afterEventsSimplified.onUseItem((args) => {
            const { itemStack: item, source: ply } = args;

            if (!(ply instanceof mc.Player)) return;

            const dime = ply.dimension;

            if (item.typeId == vanilla.MinecraftItemTypes.MilkBucket) {
                setEffecs(ply, dime);
            }
        });
    }

    /**
     * Metodo principal que controla los eventos principales de los items vanilla en caso de usarse en un jugador.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private itemsSystem(): void {
        const infernalItems: Record<string, string> = {
            'ha:infernal_gem_blaze': 'hasBlaze',
            'ha:infernal_gem_piglin': 'hasPiglin',
            'ha:infernal_gem_magma': 'hasMagma',
            'ha:soul_fire': 'hasGhast',
            'ha:infernal_crown_empty': 'hasWither'
        };

        beforeEventsSimplified.onUseItem((args) => {
            const item = args.itemStack;
            const ply = args.source;

            switch (item.typeId) {
                case vanilla.MinecraftItemTypes.EnderPearl: {
                    const health = ply.getComponent(mc.EntityComponentTypes.Health);

                    if (!health) return;

                    const actualH = health.currentValue;

                    worldToolsSimplified.setRun(() => {
                        const cooldownCompo = item.getComponent('cooldown') as mc.ItemCooldownComponent;
                        const remainsColdown = cooldownCompo.getCooldownTicksRemaining(ply);

                        if (remainsColdown < 18) return;

                        ply.applyDamage(actualH / 2, { cause: mc.EntityDamageCause.sonicBoom });
                    });
                } break;
                case 'ha:invocation_skull': {
                    const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)?.container as mc.Container;
                    const actualSlot = ply.selectedSlotIndex;

                    worldToolsSimplified.setRun(() => {
                        inv.setItem(actualSlot, undefined);

                        ply.spawnParticle('minecraft:totem_particle', ply.location);
                        ply.dimension.playSound('random.totem', ply.location);
                        ply.applyDamage(2, { cause: mc.EntityDamageCause.fall });
                        ply.triggerEvent('minecraft:gain_raid_omen');
                        ply.addEffect('trial_omen', worldToolsSimplified.convertSecondsToTicks(900));
                    });
                } break;
            }
        });

        afterEventsSimplified.onPlyInvChange((args) => {
            const { player: ply, itemStack: item } = args;
            const dime = ply.dimension;
            const hasInfernalItem = Object.entries(infernalItems).find(([id]) => id == item?.typeId);

            if (hasInfernalItem && !ply.hasTag(hasInfernalItem[1])) {
                const score = worldToolsSimplified.changeScoreInObj(ply, 'infernalCount', 'add', 1);

                ply.addTag(hasInfernalItem[1]);

                worldToolsSimplified.sendMessageGlobal({
                    rawtext: [{
                        translate: 'chat.system.get_infernal_item', with: {
                            rawtext: [
                                { text: `${ply.name}` },
                                { translate: `item.${item?.typeId}.name` },
                                { text: `${score}` }
                            ]
                        }
                    }]
                });

                ply.runCommand(`execute as @a at @s run playsound random.orb @s ~~~ 1 0.85`);
            }

            if (customEventsManager.plyHasItems(ply, 'ha:infernal_crown', true)) {
                if (!ply.hasTag('hasCrown')) {
                    ply.addTag('hasCrown');
                    worldToolsSimplified.sendMessageGlobal({ rawtext: [{ translate: 'chat.system.get_infernal_crown', with: { rawtext: [{ text: `${ply.name}` }, { translate: `item.ha:infernal_crown.name` }] } }] });
                    ply.runCommand(`execute as @a at @s run playsound mob.guardian.death`);
                }

                if (dime.id == 'minecraft:nether') {
                    ply.runCommand(`effect @s resistance infinite 1 true`);
                    ply.runCommand(`effect @s strength infinite 1 true`);
                }

                ply.addTag('crownInInv');
                ply.runCommand(`effect @s fire_resistance infinite 0 true`);
            } else {
                ply.runCommand(`effect @s clear resistance`);
                ply.runCommand(`effect @s clear strength`);
                ply.runCommand(`effect @s clear fire_resistance`);
                ply.removeTag('crownInInv');
            }
        });
    }

    /**
     * Metodo auxiliar que contiene los eventos estaticos por medio de scriptevents de jugadores.
     * @returns {void}
     * @author HaJuegos - 11-11-2026
     * @private
     */
    private staticEvents(): void {
        worldToolsSimplified.listenerScriptEvents((args) => {
            const id = args.id;
            const ply = args.sourceEntity as mc.Player;

            if (id == "ha:start_damage_biome") {
                const getActualProperty = ((prop: string) => {
                    return ply.getProperty(prop) as string | boolean;
                });

                const loopID = worldToolsSimplified.setLoop(() => {
                    const damageType = getActualProperty('ha:damage_biome') as string;
                    const isRunning = getActualProperty('ha:start_damage_biome') as boolean;

                    if (damageType == "cold") {
                        if (ply.isValid) {
                            ply.applyDamage(1, { cause: mc.EntityDamageCause.freezing });
                        }
                    } else if (damageType == "warm") {
                        if (ply.isValid) {
                            const applyDamage = ply.setOnFire(3, true);

                            if (!applyDamage) {
                                ply.applyDamage(1, { cause: mc.EntityDamageCause.override });
                            }
                        }
                    }

                    if (!isRunning) {
                        worldToolsSimplified.stopLoop(loopID);
                    }
                }, worldToolsSimplified.convertSecondsToTicks(1));
            }
        });
    }
}

new PlyEventsManager();