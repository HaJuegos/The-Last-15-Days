import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const WitherSkullDangerousEntity = BPEntityTemplates.WitherSkullDangerousTemplate({
    componentsGroups: {
        "minecraft:exploding": {
            "minecraft:explode": new BPEntityComponents.SetExplode({
                causesFire: false,
                fuseLit: true,
                power: 4,
                destroyAffectedByGriefing: true,
                fuseLength: 0,
                allowUnderwater: true,
                maxResistance: 4.0
            })
        }
    }
});