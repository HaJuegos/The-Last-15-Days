import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const NPCEntity = BPEntityTemplates.NpcTemplate({
    components: {
        "minecraft:nameable": new BPEntityComponents.SetNameable({
            alwaysShow: true,
            allowNameTagRenaming: false
        })
    },
    add: {
        componentsGroups: {
            "ha:explode": [
                new BPEntityComponents.SetExplode({
                    power: 5,
                    fuseLength: 0,
                    fuseLit: true,
                    knockbackScaling: 2,
                    allowUnderwater: true,
                    causesFire: true,
                    fireAffectedByGriefing: true,
                    destroyAffectedByGriefing: true,
                    breaksBlocks: true,
                    togglesBlocks: true
                })
            ]
        },
        events: {
            "ha:explode": {
                add: {
                    componentGroups: [
                        "ha:explode"
                    ]
                }
            }
        }
    }
});