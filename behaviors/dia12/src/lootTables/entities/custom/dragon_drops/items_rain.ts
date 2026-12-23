import { createBPLootTable } from "simplified-mojang-jsons";

export const GoldRainLoLXDHolaBuenosDias = createBPLootTable({
    pools: [
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "enchanted_golden_apple",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 10,
                                max: 30
                            }
                        }
                    ]
                }
            ]
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "golden_apple",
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
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:slime_pearl",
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
        },
        {
            rolls: 1,
            entries: [
                {
                    type: "item",
                    name: "ha:iron_apple",
                    weight: 1,
                    functions: [
                        {
                            function: "set_count",
                            count: {
                                min: 1,
                                max: 5
                            }
                        }
                    ]
                }
            ]
        }
    ]
});