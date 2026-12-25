import { MetadataGeneratorManager } from "../../utils/MetadataGenerator";

export const TextsDef = new MetadataGeneratorManager([
    // UI Texts
    {
        idData: "UI Texts",
        typeData: "text",
        texts: {
            spanish: {
                "ui.custom_command.desc.givekits": "Comando que establece automáticamente los kits a los jugadores en concreto",

                "ui.custom_command.desc.activateenchantarmor": "Comando que activa el uso del encantamiento de armaduras automaticas",

                "ui.custom_command.desc.enchantarmor": "Comando que encanta automáticamente tu armadura a full",
            },
            english: {
                "ui.custom_command.desc.givekits": "Command that automatically assigns kits to specific players",

                "ui.custom_command.desc.activateenchantarmor": "Command that activates automatic armor enchanting",

                "ui.custom_command.desc.enchantarmor": "Command that automatically fully enchants your armor",
            },
        }
    },

    // Chat texts
    {
        idData: "Chat Texts",
        typeData: "text",
        texts: {
            spanish: {
                "chat.system.custom_kit.error.noexists": "§7>> El kit \"%1\" no existe en la lista de kits prefabricados. Usa uno que exista.",

                "chat.system.enchantarmor.enabled": "§7>> Ahora se puede usar el comando /ha:enchantarmor.",
                "chat.system.enchantarmor.disabled": "§7>> Ya no se puede usar el comando /ha:enchantarmor.",

                "chat.system.enchantarmor.error.disabled": "§7>> No tienes permisos para usar este comando. Avisale a un administrador.",
                "chat.system.enchantarmor.success": "§7>> Tu armadura fue encantada completamente.",
            },
            english: {
                "chat.system.custom_kit.error.noexists": "§7>> The \"%1\" kit does not exist in the list of pre-built kits. Use one that does exist.",

                "chat.system.enchantarmor.enabled": "§7>> You can now use the /ha:enchantarmor command.",
                "chat.system.enchantarmor.disabled": "§7>> You can no longer use the /ha:enchantarmor command.",

                "chat.system.enchantarmor.error.disabled": "§7>> You do not have permission to use this command. Please notify an administrator.",
                "chat.system.enchantarmor.success": "§7>> Your armor has been fully enchanted.",
            },
        }
    }
]);