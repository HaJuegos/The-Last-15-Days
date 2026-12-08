import { RPRenderControllerTemplates, MoLang } from "simplified-mojang-jsons";

export const HoglinRenderController = RPRenderControllerTemplates.HoglinV2({
    changeRender: {
        "hoglin.v2": {
            geometry: `Array.geos[(${MoLang.skinId()} == 1 ? 2 : 0) + (${MoLang.isBaby()} ? 1 : 0)]`,
            textures: {
                0: `Array.skins[(${MoLang.skinId()} == 1 ? 2 : 0) + (${MoLang.isBaby()} ? 1 : 0)]`
            }
        }
    },
    add: [
        {
            "hoglin.v2": {
                arrays: {
                    geometries: {
                        "Array.geos": [
                            "Geometry.default",
                            "Geometry.baby",

                            "Geometry.new",
                            "Geometry.new_baby"
                        ]
                    },
                    textures: {
                        "Array.skins": [
                            "Texture.default",
                            "Texture.baby",

                            "Texture.new",
                            "Texture.new_baby"
                        ]
                    }
                }
            }
        }
    ]
});