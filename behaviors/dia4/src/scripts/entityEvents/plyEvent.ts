import * as mc from '@minecraft/server';
import * as vanilla from '@minecraft/vanilla-data';

import { afterEventsSimplified, beforeEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase hijo que controla los eventos relacionados con los jugadores.
 * @author HaJuegos - 11-03-2026
 */
class PlyEventsManager {
    /**
     * Lista estatica de los items que se usan para enceder un portal al nether.
     * @type {vanilla.MinecraftItemTypes[]}
     * @author HaJuegos - 18-06-2026
     * @private
     * @readonly
     */
    private readonly portalIgnitionItems: vanilla.MinecraftItemTypes[] = [
        vanilla.MinecraftItemTypes.FlintAndSteel,
        vanilla.MinecraftItemTypes.FireCharge
    ];

    /**
     * Eventos iniciales de la clase cuando es llamada o inicializada.
     * @constructor
     */
    constructor () {
        this.blockPortals();
        this.breakBlocks();
        this.itemsSystem();
        this.parrySystem();
        this.staticEvents();
        this.blockPVPEarly();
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

            const isNetherAttempt = block.typeId == vanilla.MinecraftBlockTypes.Obsidian && this.portalIgnitionItems.includes(item.typeId as vanilla.MinecraftItemTypes);
            const isEndAttempt = block.typeId == vanilla.MinecraftBlockTypes.EndPortalFrame && item.typeId == vanilla.MinecraftItemTypes.EnderEye;

            if (isNetherAttempt || isEndAttempt) {
                args.cancel = true;

                worldToolsSimplified.setRun(() => {
                    ply.playSound('ui.error_sound');
                    ply.sendMessage({ translate: 'chat.system.error_no_perms' });
                });
            }
        });
    }

    /**
     * Metodo auxiliar que controla los eventos relacionados al PVP temprano del add-on.
     * @returns {void}
     * @author HaJuegos - 22-12-2026
     * @private
     */
    private blockPVPEarly(): void {
        beforeEventsSimplified.onEntityHurt((args) => {
            const { hurtEntity, damageSource: source } = args;
            const { damagingEntity: sourceEntity } = source;

            if ((hurtEntity instanceof mc.Player) && (sourceEntity instanceof mc.Player)) {
                args.cancel = true;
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
     * Metodo principal que controla los eventos principales de los items vanilla en caso de usarse en un jugador.
     * @author HaJuegos - 23-03-2026
     * @private
     */
    private itemsSystem(): void {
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

                const isSurvival = (() => {
                    return ply.getGameMode() == (mc.GameMode.Survival || mc.GameMode.Adventure);
                });

                const loopID = worldToolsSimplified.setLoop(() => {
                    const damageType = getActualProperty('ha:damage_biome') as string;
                    const isRunning = getActualProperty('ha:start_damage_biome') as boolean;

                    if (damageType == "cold") {
                        if (ply.isValid) {
                            const damaged = ply.applyDamage(2, { cause: mc.EntityDamageCause.freezing });

                            if (!damaged) {
                                ply.applyDamage(1, { cause: mc.EntityDamageCause.override });
                            }
                        }
                    } else if (damageType == "warm") {
                        if (ply.isValid) {
                            const damaged = ply.applyDamage(2, { cause: mc.EntityDamageCause.fireTick });

                            if (!damaged) {
                                ply.applyDamage(1, { cause: mc.EntityDamageCause.override });
                            }
                        }
                    }

                    if (!isRunning || !ply.isValid || !isSurvival) {
                        worldToolsSimplified.stopLoop(loopID);
                    }
                }, worldToolsSimplified.convertSecondsToTicks(1));
            }
        });
    }
}

new PlyEventsManager();