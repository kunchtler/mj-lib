import { PerformanceDescriptionHelper } from "../../src/inference/PerformanceDescriptionHelpers";
import { ballTemplates } from "./defaults";

const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Laurent",
            ballsHeldAtStart: [
                [{ name: "Fa" }, { name: "Sol" }, { name: "La" }],
                [{ name: "Re" }, { name: "Do" }]
            ],
            handBuilder: {
                visible: false,
                spotsBuild: { catchTossDistance: 0.3, distanceToMirroringLine: 0.3 }
            },
            body: { visible: false },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    pattern: "00L3300R3"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};

export default pattern;
