import { BPBlockComponents, createBPBlock } from "simplified-mojang-jsons";

export const ToxicPuddle = createBPBlock({
    idBlock: "ha:toxic_puddle",
    menuCategory: {
        category: "construction"
    },
    components: [
        new BPBlockComponents.SetCustomComponent("ha:toxic_puddle_events"),

        new BPBlockComponents.SetDisplayName("tile.ha:toxic_puddle.name"),
        new BPBlockComponents.SetPlacementFilter({
            conditions: [
                {
                    allowedFaces: ["up"]
                }
            ]
        }),
        new BPBlockComponents.SetDestructibleByExplosion(false),
        new BPBlockComponents.SetDestructibleByMining({
            baseTimeToDestroy: 0
        }),
        new BPBlockComponents.SetCollisionBox(false),
        new BPBlockComponents.SetSelectionBox({
            origin: [-8, 0, -8],
            size: [16, 1, 16]
        }),
        new BPBlockComponents.SetGeometry("geometry.acid_pool_block"),
        new BPBlockComponents.SetMaterialInstances({
            "*": {
                texture: "toxic_puddle",
                ambientOcclusion: 1,
                faceDimming: true,
                renderMethod: "alpha_test"
            }
        }),
        new BPBlockComponents.SetLightDampening(0),
        new BPBlockComponents.SetLightEmission(5),
        new BPBlockComponents.SetReplaceable(),
        new BPBlockComponents.SetLiquidDetection({
            detectionRules: [
                {
                    liquidType: "water",
                    canContainLiquid: true,
                    onLiquidTouches: "no_reaction",
                    stopsLiquidFlowingFromDirection: []
                }
            ]
        }),
        new BPBlockComponents.SetTick({
            looping: true,
            intervalRange: [1, 1]
        }),
    ]
});