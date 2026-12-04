import { createRPEntityClient } from "simplified-mojang-jsons";

export const LordBlazeClientEntity = createRPEntityClient({
    idEntity: "ha:lord_blaze",
    params: {
        geometry: {
            default: "geometry.lord_blaze"
        },
        materials: {
            body: "lord_blaze_body",
            layer: "lord_blaze_layer"
        },
        textures: {
            body: "textures/entity/lord_blaze/body",
            layer: "textures/entity/lord_blaze/layer"
        },
        scripts: {
            animate: [
                "controller_flame",
                "controller_move"
            ]
        },
        animations: {
            controller_move: "controller.animation.blaze.move",
            controller_flame: "controller.animation.blaze.flame",

            look_at_target: "animation.common.look_at_target",
            move: "animation.blaze.move"
        },
        particleEffects: {
            charged_flames: "minecraft:mobflame_emitter"
        },
        renderControllers: [
            "controller.render.lord_blaze.body",
            "controller.render.lord_blaze.layer"
        ],
        spawnEgg: {
            texture: "spawn_egg_lord_blaze"
        }
    }
});