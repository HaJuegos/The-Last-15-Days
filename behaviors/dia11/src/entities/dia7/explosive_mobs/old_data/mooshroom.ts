import { BPEntityComponents, EntityFilters } from "simplified-mojang-jsons";
import { EntityExtraData } from "../../../../../../utils/types/ExplosiveMobsGenerator";

export const oldMooshroomData: EntityExtraData = {
    remove: {
        components: [
            "minecraft:behavior.panic"
        ]
    },
    add: {
        components: [
            new BPEntityComponents.SetBehaviorKnockbackRoar({
                priority: 0,
                duration: 1,
                attackTime: 0.5,
                knockbackDamage: 2,
                knockbackHorizontalStrength: 100,
                knockbackVerticalStrength: 4,
                knockbackRange: 10,
                damageFilters: EntityFilters.isFamily('sheep', 'other'),
                knockbackFilters: EntityFilters.allOf(
                    EntityFilters.isFamily('cow', 'other', '!=')
                ),
                cooldownTime: 20
            }),
            new BPEntityComponents.SetKnockbackResistance({
                value: 99999
            })
        ]
    }
};