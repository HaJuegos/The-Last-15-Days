import { FormatVersionListEntities, RPClientEntityTemplates } from "simplified-mojang-jsons";

export const HoglinClientEntity = RPClientEntityTemplates.HoglinEntity({
    setFormatVersion: FormatVersionListEntities.MostStable,
    add: {
        textures: {
            new: "textures/entity/hoglin/new_hoglin",
            "new_baby": "textures/entity/hoglin/new_hoglin_baby"
        },
        geometry: {
            new: "geometry.new_hoglin",
            "new_baby": "geometry.new_hoglin.baby",
        }
    }
});