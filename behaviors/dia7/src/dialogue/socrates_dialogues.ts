import { createBPDialogue } from "simplified-mojang-jsons";

export const SocratesNPCDialogues = createBPDialogue({
    scenes: [
        {
            sceneTag: "socrates_bullshit1",
            npcName: {
                rawtext: [{ translate: "entity.ha:socrates_npc.name" }]
            },
            text: {
                rawtext: [{ translate: "dialogue.socrates.bullshit1" }]
            },
            onCloseCommands: [
                "/event entity @s ha:remove_npc_mode"
            ]
        },
        {
            sceneTag: "socrates_bullshit2",
            npcName: {
                rawtext: [{ translate: "entity.ha:socrates_npc.name" }]
            },
            text: {
                rawtext: [{ translate: "dialogue.socrates.bullshit2" }]
            },
            onCloseCommands: [
                "/event entity @s ha:remove_npc_mode"
            ]
        },
        {
            sceneTag: "socrates_bullshit3",
            npcName: {
                rawtext: [{ translate: "entity.ha:socrates_npc.name" }]
            },
            text: {
                rawtext: [{ translate: "dialogue.socrates.bullshit3" }]
            },
            onCloseCommands: [
                "/event entity @s ha:remove_npc_mode"
            ]
        },
        {
            sceneTag: "socrates_bullshit4",
            npcName: {
                rawtext: [{ translate: "entity.ha:socrates_npc.name" }]
            },
            text: {
                rawtext: [{ translate: "dialogue.socrates.bullshit4" }]
            },
            onCloseCommands: [
                "/event entity @s ha:remove_npc_mode"
            ]
        }
    ]
});