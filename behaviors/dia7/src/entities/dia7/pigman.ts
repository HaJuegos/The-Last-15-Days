import { BPEntityComponents, BPEntityTemplates, EntityFilters } from "simplified-mojang-jsons";

export const PigmanEntity = BPEntityTemplates.ZombiePigmanTemplate({
    add: {
        components: [
            new BPEntityComponents.SetBehaviorNearestAttackableTarget({
                priority: 7,
                reselectTargets: true,
                mustSee: true,
                entityTypes: [
                    {
                        filters: EntityFilters.anyOf(
                            EntityFilters.isFamily('player', 'other'),
                            EntityFilters.isFamily('irongolem', 'other'),
                            EntityFilters.isFamily('snowgolem', 'other'),
                        ),
                        maxDist: 16
                    }
                ]
            })
        ]
    }
});