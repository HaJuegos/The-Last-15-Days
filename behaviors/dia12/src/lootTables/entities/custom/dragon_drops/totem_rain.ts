import { createBPLootTable } from "simplified-mojang-jsons";

export const JueguenBikiniHorrorsFNF = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "totem_of_undying",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 10,
                                max: 64
                            }
                        }
                    ]
                }
            ]
        }
    ]
});