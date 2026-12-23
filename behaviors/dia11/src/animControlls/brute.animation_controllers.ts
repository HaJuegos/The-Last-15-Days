import { createBPAnimController } from "simplified-mojang-jsons";

export const BruteAnimControllers = createBPAnimController({
    animControllers: [
        {
            idController: "brute_sensors.critic",
            initialState: "default",
            states: {
                default: {
                    onEntry: [
                        "/tag @s remove bruteCritic",
                        "@s ha:normal_damage"
                    ],
                    transitions: [
                        {
                            critic: "!q.is_on_ground && q.skin_id == 0"
                        }
                    ]
                },
                critic: {
                    onEntry: [
                        "/tag @s add bruteCritic",
                        "@s ha:critic_damage"
                    ],
                    transitions: [
                        {
                            default: "q.is_on_ground && q.skin_id == 1"
                        }
                    ]
                }
            }
        }
    ]
});