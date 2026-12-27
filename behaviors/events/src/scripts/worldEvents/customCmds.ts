import * as mc from "@minecraft/server";
import * as vanilla from "@minecraft/vanilla-data";

import { beforeEventsSimplified, worldToolsSimplified } from "simplified-mojang-api";

/**
 * Clase principal encargada de registrar los comandos custom.
 * @class CustomCommandsManager
 * @author HaJuegos - 25-15-2026
 */
class CustomCommandsManager {
    /**
     * Lista de items NBT personalizados cacheados para tener en cuenta.
     * @type {Map<string, mc.ItemStack>}
     * @readonly
     * @private
     */
    private readonly nbtCache = new Map<string, mc.ItemStack>();

    /**
     * Lista de kits prediseñados en concreto a crear.
     * @type {CustomKitTemplate[]}
     * @author HaJuegos - 25-12-2026
     * @readonly
     * @private
     */
    private readonly listOfKits: CustomKitTemplate[] = [
        {
            idKit: "dia6",
            armorItems: [
                {
                    item: vanilla.MinecraftItemTypes.NetheriteHelmet,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteChestplate,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteLeggings,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteBoots,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.TotemOfUndying,
                    setInOffhand: true
                }
            ],
            hotbarItems: [
                {
                    item: vanilla.MinecraftItemTypes.NetheriteSword,
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.Bow,
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Fortune, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.SilkTouch, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.Shield,
                    setAllValidEnchants: true,
                    count: 2,
                },
                {
                    item: vanilla.MinecraftItemTypes.Trident,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Riptide, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                }
            ],
            shulkerItems: [
                {
                    shulkerColor: 2,
                    shulkerName: "§c§4Items Importantes§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.Arrow, count: 64 },
                        { item: "ha:soul_link", count: 1 },
                        { item: "ha:allay_dust", count: 64 },
                        { item: "ha:allay_essence", count: 1 },
                        { item: "ha:iron_apple", count: 64 },
                        { item: vanilla.MinecraftItemTypes.EnchantedGoldenApple, count: 64 },
                        { item: vanilla.MinecraftItemTypes.FlintAndSteel, count: 2 },
                        { item: vanilla.MinecraftItemTypes.WindCharge, count: 64 },
                        { item: vanilla.MinecraftItemTypes.WaterBucket },
                        { item: vanilla.MinecraftItemTypes.EnderChest, count: 64 },
                        { item: "ha:banana", count: 1 },
                        { item: "ha:lasagna", count: 16 },
                        { item: vanilla.MinecraftItemTypes.WitherSkeletonSkull, count: 64 },
                    ]
                },
                {
                    shulkerColor: 4,
                    shulkerName: "§eTotems§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.TotemOfUndying, fillShulkerWithThisItem: true }
                    ]
                },
                {
                    shulkerColor: 9,
                    shulkerName: "§sManzanas§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.GoldenApple, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 5,
                    shulkerName: "§aPerlas§r",
                    countShulkers: 2,
                    items: [
                        { item: "ha:slime_pearl", fillShulkerWithThisItem: true, count: 16 }
                    ]
                },
                {
                    shulkerColor: 0,
                    shulkerName: "§aBloques§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.OakLeaves, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 0,
                    shulkerName: "§aBloques 2§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.Obsidian, fillShulkerWithThisItem: true, count: 64 }
                    ]
                }
            ]
        },
        {
            idKit: "dia10",
            armorItems: [
                {
                    item: vanilla.MinecraftItemTypes.NetheriteHelmet,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteChestplate,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteLeggings,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheriteBoots,
                    setAllValidEnchants: true,
                    isUnbreaking: true
                },
                {
                    item: vanilla.MinecraftItemTypes.TotemOfUndying,
                    setInOffhand: true
                }
            ],
            hotbarItems: [
                {
                    customNBTItem: {
                        item: "ha:hoglin_fang",
                        IDStructure: "ha:hoglin_sword",
                    },
                    setAllValidEnchants: true
                },
                {
                    customNBTItem: {
                        item: vanilla.MinecraftItemTypes.Bow,
                        IDStructure: "ha:super_bow",
                    },
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Fortune, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.SilkTouch, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.Shield,
                    setAllValidEnchants: true,
                    count: 2,
                },
                {
                    item: vanilla.MinecraftItemTypes.Trident,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Riptide, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                { item: "ha:infernal_crown" }
            ],
            shulkerItems: [
                {
                    shulkerColor: 2,
                    shulkerName: "§c§4Items Importantes§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.Arrow, count: 64 },
                        { item: "ha:soul_link", count: 1 },
                        { item: "ha:allay_dust", count: 64 },
                        { item: "ha:allay_essence", count: 1 },
                        { item: "ha:iron_apple", count: 20 },
                        { item: vanilla.MinecraftItemTypes.EnchantedGoldenApple, count: 20 },
                        { item: vanilla.MinecraftItemTypes.FlintAndSteel, count: 2 },
                        { item: vanilla.MinecraftItemTypes.WindCharge, count: 64 },
                        { item: vanilla.MinecraftItemTypes.WaterBucket },
                        { item: vanilla.MinecraftItemTypes.EnderChest, count: 64 },
                        { item: "ha:banana", count: 1 },
                        { item: "ha:lasagna", count: 16 },
                        { item: "ha:knowledge_book" },
                    ]
                },
                {
                    shulkerColor: 4,
                    shulkerName: "§eTotems§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.TotemOfUndying, fillShulkerWithThisItem: true }
                    ]
                },
                {
                    shulkerColor: 9,
                    shulkerName: "§sManzanas§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.GoldenApple, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 5,
                    shulkerName: "§aPerlas§r",
                    countShulkers: 2,
                    items: [
                        { item: "ha:slime_pearl", fillShulkerWithThisItem: true, count: 16 }
                    ]
                },
                {
                    shulkerColor: 0,
                    shulkerName: "§aBloques 1§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.OakLeaves, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 15,
                    shulkerName: "§aBloques 2§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.Obsidian, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 1,
                    shulkerName: "§6Cristales§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.EndCrystal, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 14,
                    shulkerName: "§4Raids§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.VillagerSpawnEgg, count: 64 },
                        { item: vanilla.MinecraftItemTypes.VillagerSpawnEgg, count: 64 },
                        { item: vanilla.MinecraftItemTypes.Bell, count: 64 },
                        { item: vanilla.MinecraftItemTypes.Bed, count: 10 },
                        { item: "ha:invocation_skull", fillShulkerWithThisItem: true },
                    ]
                }
            ]
        },
        {
            idKit: "dia11",
            armorItems: [
                {
                    item: "ha:cautious_helmet",
                    setAllValidEnchants: true
                },
                {
                    item: "ha:cautious_chestplate",
                    setAllValidEnchants: true
                },
                {
                    item: "ha:cautious_leggings",
                    setAllValidEnchants: true
                },
                {
                    item: "ha:cautious_boots",
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.TotemOfUndying,
                    setInOffhand: true
                }
            ],
            hotbarItems: [
                {
                    customNBTItem: {
                        item: "ha:hoglin_fang",
                        IDStructure: "ha:hoglin_sword",
                    },
                    setAllValidEnchants: true
                },
                {
                    customNBTItem: {
                        item: vanilla.MinecraftItemTypes.Bow,
                        IDStructure: "ha:super_bow",
                    },
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Fortune, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.NetheritePickaxe,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.SilkTouch, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                {
                    item: vanilla.MinecraftItemTypes.Shield,
                    setAllValidEnchants: true,
                    count: 2,
                },
                {
                    item: vanilla.MinecraftItemTypes.Trident,
                    specificEnchants: [
                        { id: vanilla.MinecraftEnchantmentTypes.Riptide, maxLvl: true }
                    ],
                    setAllValidEnchants: true
                },
                { item: "ha:infernal_crown" }
            ],
            shulkerItems: [
                {
                    shulkerColor: 2,
                    shulkerName: "§c§4Items Importantes§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.Arrow, count: 64 },
                        { item: "ha:soul_link", count: 1 },
                        { item: "ha:allay_dust", count: 64 },
                        { item: "ha:allay_essence", count: 1 },
                        { item: "ha:iron_apple", count: 20 },
                        { item: vanilla.MinecraftItemTypes.EnchantedGoldenApple, count: 20 },
                        { item: vanilla.MinecraftItemTypes.WindCharge, count: 64 },
                        { item: vanilla.MinecraftItemTypes.WaterBucket },
                        { item: vanilla.MinecraftItemTypes.EnderChest, count: 64 },
                        { item: "ha:banana", count: 3 },
                        { item: "ha:lasagna", count: 16 },
                        { item: "ha:knowledge_book" },
                        { item: vanilla.MinecraftItemTypes.Diamond, count: 64 },
                    ]
                },
                {
                    shulkerColor: 4,
                    shulkerName: "§eTotems§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.TotemOfUndying, fillShulkerWithThisItem: true }
                    ]
                },
                {
                    shulkerColor: 9,
                    shulkerName: "§sManzanas§r",
                    countShulkers: 2,
                    items: [
                        { item: vanilla.MinecraftItemTypes.GoldenApple, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 5,
                    shulkerName: "§aPerlas§r",
                    countShulkers: 2,
                    items: [
                        { item: "ha:slime_pearl", fillShulkerWithThisItem: true, count: 16 }
                    ]
                },
                {
                    shulkerColor: 15,
                    shulkerName: "§aBloques§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.Obsidian, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 3,
                    shulkerName: "§wHielo§r",
                    items: [
                        { item: vanilla.MinecraftBlockTypes.Ice, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 1,
                    shulkerName: "§6Cristales§r",
                    items: [
                        { item: vanilla.MinecraftItemTypes.EndCrystal, fillShulkerWithThisItem: true, count: 64 }
                    ]
                },
                {
                    shulkerColor: 14,
                    shulkerName: "§4Armaduras Respaldo§r",
                    items: [
                        {
                            item: "ha:cautious_helmet",
                            setAllValidEnchants: true,
                            count: 7
                        },
                        {
                            item: "ha:cautious_chestplate",
                            setAllValidEnchants: true,
                            count: 7
                        },
                        {
                            item: "ha:cautious_leggings",
                            setAllValidEnchants: true,
                            count: 7
                        },
                        {
                            item: "ha:cautious_boots",
                            setAllValidEnchants: true,
                            count: 7
                        },
                    ]
                }
            ]
        }
    ];

    /**
     * Lista de comandos personalizados a crear.
     * @type {CustomCmdTemplate[]}
     * @author HaJuegos - 25-15-2026
     * @readonly
     * @private
     */
    private readonly listOfCmds: CustomCmdTemplate[] = [
        // Comando para cargar el kit a los jugadores seleccionados.
        {
            prefixCmd: "ha:givekit",
            description: "ui.custom_command.desc.givekits",
            cheatsEnabled: true,
            permsLevel: mc.CommandPermissionLevel.GameDirectors,
            customEnums: {
                "ha:kits_enums": [
                    "dia6",
                    "dia10",
                    "dia11"
                ]
            },
            paramsCmd: [
                {
                    type: mc.CustomCommandParamType.PlayerSelector,
                    name: "targetPlys"
                },
                {
                    type: mc.CustomCommandParamType.Enum,
                    name: "kit",
                    enumName: "ha:kits_enums"
                }
            ],
            onRunCmd: (sourcePly, targetPlys: mc.Player[], kit: "dia6" | "dia10" | "dia11") => {
                worldToolsSimplified.setRun(async () => {
                    const data = this.listOfKits.find(k => k.idKit == kit);

                    if (!data) {
                        sourcePly.sendMessage({ rawtext: [{ translate: "chat.system.custom_kit.error.noexists", with: { rawtext: [{ text: `${kit}` }] } }] });
                        sourcePly.playSound("ui.error_sound");

                        return;
                    };

                    await this.loadNBTItems(sourcePly, data);

                    targetPlys.forEach(ply => this.setAndGiveKitPly(ply, data));
                });

                return undefined;
            }
        },
        // Comando para permitir encantar la armadura automaticamente.
        {
            prefixCmd: "ha:activateenchantarmor",
            description: "ui.custom_command.desc.activateenchantarmor",
            cheatsEnabled: true,
            permsLevel: mc.CommandPermissionLevel.GameDirectors,
            paramsCmd: [
                {
                    type: mc.CustomCommandParamType.Boolean,
                    name: "newstate"
                }
            ],
            onRunCmd: (sourcePly, newstate: boolean) => {
                worldToolsSimplified.setRun(() => {
                    mc.world.setDynamicProperty('ha:enchantarmor_enabled', newstate);

                    sourcePly.sendMessage({ translate: `chat.system.enchantarmor.${newstate ? 'enabled' : 'disabled'}` });
                    sourcePly.playSound("random.screenshot");
                });

                return undefined;
            }
        },
        // Comando para encantar la armadura automaticamente.
        {
            prefixCmd: "ha:enchantarmor",
            description: "ui.custom_command.desc.enchantarmor",
            cheatsEnabled: false,
            permsLevel: mc.CommandPermissionLevel.Any,
            paramsCmd: [],
            onRunCmd: (sourcePly) => {
                worldToolsSimplified.setRun(() => {
                    if (!mc.world.getDynamicProperty('ha:enchantarmor_enabled')) {
                        sourcePly.sendMessage({ translate: "chat.system.enchantarmor.error.disabled" });
                        sourcePly.playSound("ui.error_sound");
                        return;
                    }

                    this.enchantArmor(sourcePly);
                });

                return undefined;
            }
        }
    ];

    /**
     * Eventos principales de la clase cuando se inicializa o es llamada.
     * @author HaJuegos - 25-15-2026
     * @constructor
     */
    constructor () {
        this.registerCmds();
    }

    /**
     * Metodo auxiliar principal encargado de encantar toda la armadura del jugador cuando lo requiera y este permitido.
     * @param {mc.Player} ply Jugador en cuestion a considerar,
     * @returns {void}
     * @author HaJuegos - 25-12-2026
     * @private
     */
    private enchantArmor(ply: mc.Player): void {
        const equip = ply.getComponent(mc.EntityComponentTypes.Equippable)!;
        const slots = [mc.EquipmentSlot.Head, mc.EquipmentSlot.Chest, mc.EquipmentSlot.Legs, mc.EquipmentSlot.Feet];

        for (const slot of slots) {
            const item = equip.getEquipment(slot);
            const enchantable = item?.getComponent(mc.ItemComponentTypes.Enchantable);

            if (!item || !enchantable) continue;

            for (const { type, level } of enchantable.getEnchantments()) {
                if (level < type.maxLevel) {
                    enchantable.removeEnchantment(type);
                    enchantable.addEnchantment({ type, level: type.maxLevel });
                }
            }

            this.enchantItem(item, { setAllValidEnchants: true });
            equip.setEquipment(slot, item);
        }

        ply.sendMessage({ translate: "chat.system.enchantarmor.success" });
        ply.playSound('random.levelup');
    }

    /**
     * Metodo auxiliar principal que se encarga de crear los items, encantarlos y asignarlos al jugador seleccionado.
     * @param {mc.Player} ply Jugador a considerar en cuesiton.
     * @param {CustomKitTemplate} kit Kit seleccionado en cuestion.
     * @returns {void}
     * @author HaJuegos - 25-12-2026
     * @private
     */
    private setAndGiveKitPly(ply: mc.Player, kit: CustomKitTemplate): void {
        const shulkerColors = ['white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray', 'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'];
        const inv = ply.getComponent(mc.EntityComponentTypes.Inventory)!.container;
        const equip = ply.getComponent(mc.EntityComponentTypes.Equippable)!;

        const give = (item?: mc.ItemStack) => {
            const rest = item && inv.addItem(item);

            if (rest) {
                ply.dimension.spawnItem(rest, ply.location);
            };
        };

        const equipItem = (slot: mc.EquipmentSlot, item: mc.ItemStack) => {
            give(equip.getEquipment(slot));

            equip.setEquipment(slot, item);
        };

        const armorSlots: [string, mc.EquipmentSlot][] = [
            ['helmet', mc.EquipmentSlot.Head],
            ['chestplate', mc.EquipmentSlot.Chest],
            ['leggings', mc.EquipmentSlot.Legs],
            ['boots', mc.EquipmentSlot.Feet]
        ];

        for (const template of kit.armorItems ?? []) {
            const id = template.item ?? template.customNBTItem?.item;
            const slot = template.setInOffhand ? mc.EquipmentSlot.Offhand : armorSlots.find(([name]) => id?.endsWith(name))?.[1];

            for (const item of this.createItems(template)) {
                slot ? equipItem(slot, item) : give(item);
            }
        }

        for (const template of [...kit.hotbarItems ?? [], ...kit.inventoryItems ?? []]) {
            this.createItems(template).forEach(give);
        }

        for (const shulker of kit.shulkerItems ?? []) {
            const color = shulkerColors[shulker.shulkerColor] ?? 'white';

            for (let i = 0; i < (shulker.countShulkers ?? 1); i++) {
                const box = new mc.ItemStack(`minecraft:${color}_shulker_box`);
                const boxInv = box.getComponent(mc.ItemComponentTypes.Inventory)!.container;

                box.nameTag = shulker.shulkerName;

                const filler = shulker.items.find(t => t.fillShulkerWithThisItem);

                shulker.items.filter(t => t != filler).flatMap(t => this.createItems(t)).forEach(item => boxInv.addItem(item));

                if (filler) {
                    const [stack] = this.createItems({ ...filler, count: filler.count ?? 64 });

                    for (let slot = 0; stack && slot < boxInv.size; slot++) {
                        if (!boxInv.getItem(slot)) {
                            boxInv.setItem(slot, stack);
                        };
                    }
                }

                give(box);
            }
        }
    }

    /**
     * Metodo auxiliar principal que se encarga de crear los items del kit.
     * @param {KitItemTemplate} template Los templates a considerar.
     * @returns {mc.ItemStack[]} Devuelve la lista de items creadas con el formato admitido.
     * @returns {void}
     * @author HaJuegos - 25-12-2026
     * @private
     */
    private createItems(template: KitItemTemplate): mc.ItemStack[] {
        const items: mc.ItemStack[] = [];
        const nbt = template.customNBTItem;

        let base: mc.ItemStack | undefined;

        if (nbt) {
            base = this.nbtCache.get(`${nbt.IDStructure}|${nbt.item}`);
        } else if (template.item && mc.ItemTypes.get(template.item)) {
            base = new mc.ItemStack(template.item);
        }

        if (!base) {
            return items;
        }

        for (let left = template.count ?? 1; left > 0;) {
            const item = base.clone();

            item.amount = Math.min(left, item.maxAmount);
            left -= item.amount;

            this.enchantItem(item, template);

            if (template.isUnbreaking) {
                const durability = item.getComponent(mc.ItemComponentTypes.Durability);

                if (durability) {
                    durability.unbreakable = true;
                };
            }

            items.push(item);
        }

        return items;
    }

    /**
     * Metodo principal encargado de encantar la lista de items que requieren de un encantamiento especifico primero o todos los que admite.
     * @param {mc.ItemStack} item Item a considerar en cuestion.
     * @param {KitItemTemplate} template Template de kit a considerar.
     * @returns {void}
     * @author HaJuegos - 25-12-2026
     * @private
     */
    private enchantItem(item: mc.ItemStack, template: KitItemTemplate): void {
        const enchantable = item.getComponent(mc.ItemComponentTypes.Enchantable);

        if (!enchantable) return;

        const add = (type: mc.EnchantmentType, level: number) => {
            const enchant = { type, level };

            try {
                if (enchantable.canAddEnchantment(enchant)) {
                    enchantable.addEnchantment(enchant);
                }
            } catch { }
        };

        for (const { id, specificLvl, maxLvl } of template.specificEnchants ?? []) {
            const type = new mc.EnchantmentType(id);

            add(type, maxLvl ? type.maxLevel : specificLvl ?? 1);
        }

        if (!template.setAllValidEnchants) return;

        for (const type of mc.EnchantmentTypes.getAll()) {
            if (!/binding|vanishing/.test(type.id)) {
                add(type, type.maxLevel);
            };
        }
    }

    /**
     * Metodo principal encargado de cargar estructuras de items con datos NBT personalizado por medio de estructuras y adaptarlos a un item real leible.
     * @param {mc.Player} ply Jugador en cuestion a considerar.
     * @param {CustomKitTemplate} kit Kit en concreto a considerar.
     * @returns {Promise<void>} Es asyncirono porque necesitamos esperar a que este listo la estructura.
     * @author HaJuegos - 25-12-2026
     * @private
     * @async
     */
    private async loadNBTItems(ply: mc.Player, kit: CustomKitTemplate): Promise<void> {
        const templates = [
            ...kit.armorItems ?? [],
            ...kit.hotbarItems ?? [],
            ...kit.inventoryItems ?? [],
            ...kit.shulkerItems?.flatMap(s => s.items) ?? []
        ];

        for (const { customNBTItem: nbt } of templates) {
            if (!nbt) continue;

            const key = `${nbt.IDStructure}|${nbt.item}`;

            if (this.nbtCache.has(key)) continue;

            const dim = ply.dimension;
            const { x, y, z } = ply.location;
            const pos = { x: Math.floor(x), y: Math.floor(y) + 10, z: Math.floor(z) };
            const query = { type: 'minecraft:item', location: pos, maxDistance: 1 };
            const oldIds = new Set(dim.getEntities(query).map(e => e.id));

            mc.world.structureManager.place(nbt.IDStructure, dim, pos);

            await mc.system.waitTicks(1);

            for (const entity of dim.getEntities(query)) {
                const item = entity.getComponent(mc.EntityComponentTypes.Item)?.itemStack;

                if (!oldIds.has(entity.id) && item?.typeId == nbt.item) {
                    this.nbtCache.set(key, item);
                    entity.remove();
                    break;
                }
            }
        }
    }

    /**
    * Metodo principal que registra todos los comandos customs creados a base de una plantilla fija.
    * @returns {void}
    * @author HaJuegos - 07-07-2026
    * @private
    */
    private registerCmds(): void {
        for (const cmd of this.listOfCmds) {
            beforeEventsSimplified.createCustomCommand({
                name: cmd.prefixCmd,
                description: cmd.description,
                cheatsRequired: cmd.cheatsEnabled,
                mandatoryParameters: cmd.paramsCmd,
                optionalParameters: cmd.optionalParamsCmd,
                permissionLevel: cmd.permsLevel
            }, (origin, ...args) => {
                const ply = origin.sourceEntity;

                if (ply instanceof mc.Player) {
                    return cmd.onRunCmd(ply, ...args);
                }
            }, cmd.customEnums);
        }
    }
}

new CustomCommandsManager();