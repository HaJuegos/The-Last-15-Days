import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const SlimeEntity = BPEntityTemplates.SlimeTemplate({
    componentsGroups: {
        "minecraft:slime_aggressive": {
            "minecraft:movement.jump": new BPEntityComponents.SetMovementJump({
                jumpDelay: {
                    min: 0.1,
                    max: 0.15
                }
            })
        }
    },
    add: {
        components: [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "jump_boost",
                        duration: "infinite",
                        amplifier: 1,
                        visible: true,
                        ambient: false
                    },
                    {
                        effect: "speed",
                        duration: "infinite",
                        amplifier: 1,
                        visible: true,
                        ambient: false
                    }
                ]
            })
        ]
    }
});