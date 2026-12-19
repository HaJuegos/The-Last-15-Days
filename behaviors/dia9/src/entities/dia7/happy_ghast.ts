import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const HappyGhastEntity = BPEntityTemplates.HappyGhastTemplate({
    add: {
        components: [
            new BPEntityComponents.SetIsShaking(),
            new BPEntityComponents.SetDamageOverTime({
                damagePerHurt: 0,
                timeBetweenHurt: 1
            }),
            new BPEntityComponents.SetTransformation({
                into: "ha:soul_ghast<minecraft:entity_spawned>",
                delay: {
                    value: 10
                },
                dropEquipment: true,
                dropInventory: true,
                keepOwner: false
            })
        ]
    }
});