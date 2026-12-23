import { BPBiomeComponents, BPBiomeTemplates } from "simplified-mojang-jsons";

export const TheEndBiome = BPBiomeTemplates.TheEndBiomeTemplate({
    components: {
        "minecraft:climate": new BPBiomeComponents.SetClimate({
            downfall: 0.8,
            snowAccumulation: [0.125, 0.375],
            temperature: -0.5
        })
    }
});