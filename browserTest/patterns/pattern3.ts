import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "Kylian",
            position: [-1, 0, 0],
            ballsHeldAtStart: [[], []],
            defaultTableID: "table",
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    setup: {
                        hands: [
                            [{ ball: undefined }, { ball: { type: "ID", id: "Mi?0" } }],
                            [{ ball: { type: "template", template: "Do" } }]
                        ]
                    },
                    pattern: "00"
                },
                {
                    startTime: { type: "byGlobalBeat", beat: 4 },
                    setup: {
                        hands: [
                            [
                                { from: { type: "table", spot: "Sol2" } },
                                { ball: { type: "template", template: "Mi" } }
                            ],
                            []
                        ]
                    },
                    pattern: "00"
                }
            ]
        }
    ],
    tables: [
        {
            id: "table",
            height: 0.7,
            depth: 0.7,
            width: 1.5,
            spots: [
                { acceptedBallName: "Do", ballAtStart: "Do?0", position: [-0.15, 0.7, -0.5] },
                { acceptedBallName: "Do", ballAtStart: "Do?1", position: [0.15, 0.7, -0.5] },
                { acceptedBallName: "Re", ballAtStart: "Re?0", position: [-0.15, 0.7, -0.25] },
                { acceptedBallName: "Re", ballAtStart: "Re?1", position: [0.15, 0.7, -0.25] },
                { acceptedBallName: "Mi", ballAtStart: "Mi?0", position: [-0.15, 0.7, 0] },
                { acceptedBallName: "Mi", ballAtStart: "Mi?1", position: [0.15, 0.7, 0] },
                { acceptedBallName: "Fa", ballAtStart: "Fa?0", position: [-0.15, 0.7, 0.25] },
                { acceptedBallName: "Fa", ballAtStart: "Fa?1", position: [0.15, 0.7, 0.25] },
                { acceptedBallName: "Sol", ballAtStart: "Sol?0", position: [-0.15, 0.7, 0.5] },
                {
                    acceptedBallName: "Sol",
                    ballAtStart: "Sol?1",
                    position: [0.15, 0.7, 0.5],
                    name: "Sol2"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};
