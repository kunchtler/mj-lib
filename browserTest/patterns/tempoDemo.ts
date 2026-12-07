import { PerformanceDescriptionHelper } from "../../src/inference/PerformanceDescriptionHelpers";
import { ballTemplates } from "./defaults";

const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Laurent",
            ballsHeldAtStart: [[{ name: "Mi" }, { name: "Do" }], [{ name: "Re" }]],
            handBuilder: {
                visible: false,
                spotsBuild: { catchTossDistance: 0.3, distanceToMirroringLine: 0.3 }
            },
            body: { visible: true },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "L333333333"
                },
                {
                    startTime: { type: "followPrevious" },
                    localTempoMultiplier: 1.5,
                    pattern: "333333333"
                },
                {
                    startTime: { type: "followPrevious" },
                    localTempoMultiplier: 1,
                    pattern: "333333333"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};

export default pattern;
