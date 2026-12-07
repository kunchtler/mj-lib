import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates: ballTemplates,
    jugglers: [
        {
            name: "Vincent", // TODO : Make name optional
            ballsHeldAtStart: [
                [{ name: "Si" }, { name: "Mi" }],
                [{ name: "Sol" }, { name: "Do" }]
            ],
            handBuilder: { visible: false },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "R4444 0000 0000 (5344 0000 0000 4534 0000 0000)^3"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 200 }
};
