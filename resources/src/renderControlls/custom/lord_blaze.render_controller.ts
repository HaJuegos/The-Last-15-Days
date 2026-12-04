import { createRPRenderController } from "simplified-mojang-jsons";

export const LordBlazeBodyRenderControl = createRPRenderController({
    renderControllers: [
        {
            idRender: "lord_blaze.body",
            geometry: "Geometry.default",
            materials: [
                { "*": "Material.body" }
            ],
            textures: [
                "Texture.body"
            ]
        }
    ]
});

export const LordBlazeLayerRenderControl = createRPRenderController({
    renderControllers: [
        {
            idRender: "lord_blaze.layer",
            geometry: "Geometry.default",
            materials: [
                { "*": "Material.layer" }
            ],
            textures: [
                "Texture.layer"
            ]
        }
    ]
});