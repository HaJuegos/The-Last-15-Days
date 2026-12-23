import { BPItemComponents, createBPItem } from "simplified-mojang-jsons";

const listOfDisc = [
    ["party", "attack.nodamage", 137],
    ["silla", "break", 45],
    ["dragon", "attach", 281],
    ["final", "break", 45],
] as const;

export const CustomDiscs = listOfDisc.map(([name, sound, duration]) =>
    createBPItem({
        idItem: `ha:${name}_disc`,
        menuCategory: {
            category: "items",
            group: "minecraft:itemGroup.name.record"
        },
        components: [
            new BPItemComponents.SetCanDestroyInCreative(true),
            new BPItemComponents.SetDisplayName({
                value: `item.ha:${name}_disc.name`
            }),
            new BPItemComponents.SetIcon(`${name}_disc`),
            new BPItemComponents.SetMaxStackSize(1),
            new BPItemComponents.SetRarity("rare"),
            new BPItemComponents.SetRecord({
                comparatorSignal: 5,
                duration: duration,
                soundEvent: sound
            }),
            new BPItemComponents.SetTags({
                tags: [
                    "minecraft:music_disc"
                ]
            })
        ]
    })
);