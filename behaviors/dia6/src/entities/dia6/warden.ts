import { BPEntityComponents, BPEntityTemplates } from "simplified-mojang-jsons";

export const WardenEntity = BPEntityTemplates.WardenTemplate({
    add: {
        componentsGroups: {
            "ha:natural_spawned": [
                new BPEntityComponents.SetDespawn({
                    despawnFromDistance: {},
                    despawnFromInactivity: true,
                    removeChildEntities: true
                })
            ]
        },
        events: {
            "ha:spawned_natural": {
                add: {
                    componentGroups: [
                        "emerging",
                        "ha:natural_spawned"
                    ]
                }
            }
        }
    }
});