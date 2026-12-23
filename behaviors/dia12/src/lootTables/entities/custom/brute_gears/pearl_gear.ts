import { createBPLootTable } from "simplified-mojang-jsons";

export const BrutePearlGear = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:slime_pearl",
                    weight: 1
                }
            ]
        }
    ]
});