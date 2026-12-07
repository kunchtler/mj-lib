import { PerformanceDescriptionHelper } from "../../src/inference/PerformanceDescriptionHelpers";
import { ballTemplates } from "./defaults";

const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Laurent",
            ballsHeldAtStart: [[{ name: "Mi" }], [{ name: "Re" }, { name: "Do" }]],
            handBuilder: {
                visible: false,
                spotsBuild: { catchTossDistance: 0.3, distanceToMirroringLine: 0.5 }
            },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "R1 (1, 3x)! (3, 1)! 0 3 0 L3 0 R2x 2x 3x R1 0 0"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 200 }
};

export default pattern;
