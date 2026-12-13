import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const FireballEntity = BPEntityTemplates.FireballTemplate({
    componentsGroups: {
        "minecraft:exploding": {
            "minecraft:explode": new BPEntityComponents.SetExplode({
                causesFire: true,
                fireAffectedByGriefing: true,
                fuseLit: true,
                power: 2.5,
                destroyAffectedByGriefing: true,
                fuseLength: 0
            })
        }
    }
});