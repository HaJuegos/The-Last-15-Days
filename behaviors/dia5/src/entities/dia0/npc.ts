import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const NPCEntity = BPEntityTemplates.NpcTemplate({
    components: {
        "minecraft:nameable": new BPEntityComponents.SetNameable({
            alwaysShow: true,
            allowNameTagRenaming: false
        })
    }
});