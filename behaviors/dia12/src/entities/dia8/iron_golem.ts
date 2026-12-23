import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const IronGolemEntity = BPEntityTemplates.IronGolemTemplate({
    add: {
        components: [
            new BPEntityComponents.SetSpellEffects({
                addEffects: [
                    {
                        effect: "resistance",
                        duration: "infinite",
                        amplifier: 0,
                        visible: true,
                        ambient: false
                    },
                    {
                        effect: "strength",
                        duration: "infinite",
                        amplifier: 3,
                        visible: true,
                        ambient: false
                    }
                ]
            }),
            new BPEntityComponents.SetDamageSensor({
                triggers: [
                    {
                        cause: "fall",
                        dealsDamage: "no"
                    },
                    {
                        onDamage: {
                            target: "self",
                            event: "ha:teleport_random"
                        },
                        cause: "all",
                        dealsDamage: "yes"
                    }
                ]
            })
        ],
        events: {
            "ha:teleport_random": {
                queueCommand: {
                    command: [
                        "tp @r[r=100,m=survival]"
                    ]
                }
            },
        }
    }
});