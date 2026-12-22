import { createBPTrading } from "simplified-mojang-jsons";

export const SocratesTrades = createBPTrading({
    tiers: [
        {
            totalExpRequired: 0,
            groups: [
                {
                    numToSelect: 4,
                    trades: [
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: {
                                        min: 2,
                                        max: 5
                                    },
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:stick",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: {
                                        min: 1,
                                        max: 3
                                    },
                                    priceMultiplier: 1.2
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:dirt",
                                    quantity: {
                                        min: 1,
                                        max: 2
                                    }
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 5,
                                    priceMultiplier: 2.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:poisonous_potato",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 10,
                                    priceMultiplier: 0.8
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:deadbush",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 3,
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:rotten_flesh",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 15,
                                    priceMultiplier: 2.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:wooden_hoe",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: {
                                        min: 4,
                                        max: 8
                                    },
                                    priceMultiplier: 1.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:spider_eye",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 12,
                                    priceMultiplier: 1.8
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:leather_boots",
                                    quantity: 1,
                                    functions: [
                                        {
                                            function: "set_damage",
                                            damage: 0.9
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 20,
                                    priceMultiplier: 3.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:suspicious_stew",
                                    quantity: 1,
                                    functions: [
                                        {
                                            function: "set_stew_effect",
                                            effects: [
                                                {
                                                    id: 9,
                                                    duration: 10
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 64,
                                    priceMultiplier: 5.0
                                },
                                {
                                    item: "minecraft:diamond",
                                    quantity: 1
                                }
                            ],
                            gives: [
                                {
                                    item: "ha:invocation_skull",
                                    quantity: 2
                                }
                            ]
                        }
                    ]
                },
                {
                    numToSelect: 4,
                    trades: [
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 5,
                                    priceMultiplier: 1.2
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:bone",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 8,
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:flint",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 12,
                                    priceMultiplier: 1.8
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:bowl",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 2,
                                    priceMultiplier: 2.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:gravel",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 15,
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:kelp",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 25,
                                    priceMultiplier: 2.2
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:wooden_sword",
                                    quantity: 1,
                                    functions: [
                                        {
                                            function: "set_damage",
                                            damage: 0.8
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 10,
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:wheat_seeds",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 30,
                                    priceMultiplier: 2.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:clock",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 40,
                                    priceMultiplier: 3.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:compass",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 50,
                                    priceMultiplier: 4.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:name_tag",
                                    quantity: 1,
                                    functions: [
                                        {
                                            function: "set_name",
                                            name: "Sócrates"
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                },
                {
                    numToSelect: 2,
                    trades: [
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 10,
                                    priceMultiplier: 1.2
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:sugar_cane",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 15,
                                    priceMultiplier: 1.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:feather",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 20,
                                    priceMultiplier: 1.8
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:ink_sac",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 25,
                                    priceMultiplier: 2.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:leather",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 30,
                                    priceMultiplier: 2.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:book",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 35,
                                    priceMultiplier: 3.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:glass_bottle",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 40,
                                    priceMultiplier: 3.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:fermented_spider_eye",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 45,
                                    priceMultiplier: 4.0
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:blaze_powder",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 50,
                                    priceMultiplier: 4.5
                                }
                            ],
                            gives: [
                                {
                                    item: "minecraft:ghast_tear",
                                    quantity: 1
                                }
                            ]
                        },
                        {
                            wants: [
                                {
                                    item: "minecraft:emerald",
                                    quantity: 64,
                                    priceMultiplier: 10.0
                                },
                                {
                                    item: "minecraft:diamond",
                                    quantity: 1
                                }
                            ],
                            gives: [
                                {
                                    item: "ha:slime_pearl",
                                    quantity: 64
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
});