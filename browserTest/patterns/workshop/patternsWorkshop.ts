import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates: ballTemplates,
    jugglers: [
        {
            name: "Ja",
            position: [0, 0, -2],
            rotation: [0, Math.PI / 2, 0],
            ballsHeldAtStart: [[{ name: "Red" }], []],
            handBuilder: { visible: true },

            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "L1"
                }
                // {
                //     startTime: { type: "byGlobalBeat", beat: 15 },
                //     setup: { hands: [[{ from: { type: "table" } }], [{}]] },
                //     pattern: "R{5 Jb L} 0 L3"
                // },
                // {
                //     startTime: { type: "byGlobalBeat", beat: 10 },
                //     setup: { hands: [[{ from: { type: "table" } }], [{}]] },
                //     pattern: "R{5 Jb L} 0 L3"
                // },
                // {
                //     startTime: { type: "byGlobalBeat", beat: 15 },
                //     setup: { hands: [[{ from: { type: "table" } }], [{}]] },
                //     pattern: "R{5 Jb L} 0 0"
                // }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 200 }
};
