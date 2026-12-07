import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Kylian",
            position: [-1, 0, 0],
            ballsHeldAtStart: [
                [
                    { name: "Re", id: "Re?0" },
                    { name: "Do", id: "Do?0" }
                ],
                [{ name: "Mi", id: "Mi?0" }]
            ],
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "L33333"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};
