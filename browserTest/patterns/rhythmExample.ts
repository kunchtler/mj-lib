import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const patternRhythm: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates: ballTemplates,
    jugglers: [
        {
            name: "Laurent",
            ballsHeldAtStart: [[{ name: "Mi" }, { name: "Do" }], [{ name: "Re" }]],
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: -3 },
                    localTempoMultiplier: 0.5,
                    // pattern: "(([35], 1)!R0413300)"
                    pattern: "L333333"
                },
                {
                    startTime: { type: "byLocalBeat", beat: 3 },
                    localTempoMultiplier: 1
                    // pattern: "(([35], 1)!R0413300)"
                }
                // {
                //     startTime: { type: "byGlobalBeat", beat: 3 },
                //     localBaseTempo: { type: "perGlobalBeat", beatsPerGlobalBeat: 2 },
                //     pattern: "333"
                // }
                // {
                //     startTime: { type: "byLocalBeat", beat: 4 },
                //     localTempoMultiplier: 1
                // }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 200 }
};
