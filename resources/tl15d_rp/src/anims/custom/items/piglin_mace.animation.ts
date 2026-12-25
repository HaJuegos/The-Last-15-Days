import { createRPAnimation } from "simplified-mojang-jsons";

export const PiglinMaceAnimation = createRPAnimation({
    animations: [
        {
            idAnimation: "piglin_mace.fp.main",
            loop: true,
            bones: {
                hammer: {
                    rotation: [-267.38724, 52.04712, -41.27396],
                    position: [0, 13, 3],
                    scale: 1.6
                }
            }
        },
        {
            idAnimation: "piglin_mace.fp.off",
            loop: true,
            bones: {
                hammer: {
                    rotation: [-283.12884, 50.88612, -61.31716],
                    position: [11, 20, -19],
                    scale: 1.6
                }
            }
        },
        {
            idAnimation: "piglin_mace.tp",
            loop: true,
            bones: {
                hammer: {
                    rotation: [85, 0, 0],
                    position: [0.1, 10.5, -7]
                }
            }
        }
    ]
});