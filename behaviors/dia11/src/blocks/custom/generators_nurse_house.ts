import { BPBlockComponents, createBPBlock } from "simplified-mojang-jsons";

export const DummyBlockGeneratorNurse = createBPBlock({
    idBlock: "ha:generator_mobs_nurse",
    menuCategory: {
        category: "none"
    },
    setStatesBlock: {
        "ha:variant_spawn": [
            "null",
            "nurse",
            "stand"
        ]
    },
    components: [
        new BPBlockComponents.SetCustomComponent('ha:spawner_mobs_nurse_events'),

        new BPBlockComponents.SetCollisionBox(false),
        new BPBlockComponents.SetSelectionBox(false),
        new BPBlockComponents.SetDestructibleByExplosion(false),
        new BPBlockComponents.SetDestructibleByMining(false),
        new BPBlockComponents.SetDisplayName("tile.ha:generator_mobs_nurse.name"),
        new BPBlockComponents.SetLightEmission(0),
        new BPBlockComponents.SetLightEmission(0),
        new BPBlockComponents.SetLiquidDetection({
            detectionRules: [
                {
                    canContainLiquid: true,
                    liquidType: "water"
                }
            ]
        }),
        new BPBlockComponents.SetTick({
            intervalRange: [1, 1],
            looping: true,
        }),
    ]
});