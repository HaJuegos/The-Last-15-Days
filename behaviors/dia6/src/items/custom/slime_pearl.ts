import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

export const SlimePearlItem = createBPItem({
    idItem: "ha:slime_pearl",
    menuCategory: {
        category: "items"
    },
    components: [
        new BPItemComponents.SetDisplayName({
            value: "item.ha:slime_pearl"
        }),
        new BPItemComponents.SetAllowOffHand(false),
        new BPItemComponents.SetCanDestroyInCreative(true),
        new BPItemComponents.SetIcon("slime_pearl"),
        new BPItemComponents.SetMaxStackSize(16),
        new BPItemComponents.SetRarity("common"),
        new BPItemComponents.SetProjectile({
            minimumCriticalPower: 1.25,
            projectileEntity: "ha:slime_pearl"
        }),
        new BPItemComponents.SetThrowable({
            doSwingAnimation: true
        }),
        new BPItemComponents.SetCooldown({
            category: "slime_pearl",
            duration: 0.95
        })
    ]
});