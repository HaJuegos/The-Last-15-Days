import { BPEntityTemplates } from "simplified-mojang-jsons";

export const ArmorStandEntity = BPEntityTemplates.ArmorStandTemplate({
    add: {
        events: {
            "ha:spawned_from_nurse_house": {
                queueCommand: {
                    command: [
                        "loot replace entity @s slot.armor.head 0 loot \"entities/custom/nurse_house/stand_gear\""
                    ]
                }
            }
        }
    }
});