import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const WitherSkullEntity = BPEntityTemplates.WitherSkullTemplate({
    componentsGroups: {
        "minecraft:exploding": {
            "minecraft:explode": new BPEntityComponents.SetExplode({
                causesFire: false,
                fuseLit: true,
                power: 3,
                destroyAffectedByGriefing: true,
                fuseLength: 0,
                allowUnderwater: true
            })
        }
    }
});