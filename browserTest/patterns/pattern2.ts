import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Kylian",
            position: [-1, 0, 0],
            handBuilder: {
                visible: false,
                spotsBuild: { catchTossDistance: 0.4, distanceToMirroringLine: 0.3 }
            },
            body: { width: 0.5 },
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
                    setup: {
                        hands: [
                            [{ ball: undefined }, { ball: { type: "ID", id: "Mi?0" } }],
                            [{ ball: { type: "template", template: "Do" } }]
                        ]
                    },
                    pattern: "L35003 35003 35003 42334 05003 35003 35003 42334 0300"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};
