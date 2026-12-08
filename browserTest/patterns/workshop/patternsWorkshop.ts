import { PerformanceDescriptionHelper } from "musicaljuggling";
import { ballTemplates } from "./defaults";

export const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates: ballTemplates,
    tables: [
        {
            id: "Table1",
            height: 1,
            width: 0.5,
            depth: 0.5,
            position: [0, 0, -3],
            spots: [
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true },
                { position: [0, 1, 0], acceptedBallName: "Orange", ballAtStart: true }
            ]
        },
        {
            id: "Table2",
            height: 1,
            width: 0.5,
            depth: 0.5,
            position: [0, 0, 3],
            unknownSpot: { position: [0.25, 1, 0.25], balls: [] }
        }
    ],
    jugglers: [
        {
            name: "Ja",
            position: [0, 0, -2],
            defaultTableID: "Table1",
            ballsHeldAtStart: [[], []],
            handBuilder: { visible: false },
            jugglingPhrases: [
                // {
                //     startTime: { type: "byGlobalBeat", beat: 0 },
                //     setup: { hands: [[{ from: { type: "table" } }], []] },
                //     pattern: "L3"
                // },
                {
                    startTime: { type: "byGlobalBeat", beat: 0 },
                    setup: { hands: [[{ from: { type: "table" } }], [{}]] },
                    pattern: "R{5 Jb L} 0 L3"
                },
                {
                    startTime: { type: "byGlobalBeat", beat: 5 },
                    setup: { hands: [[{ from: { type: "table" } }], [{}]] },
                    pattern: "R{5 Jb L}"
                }
            ]
        },
        {
            name: "Jb",
            position: [0, 0, 0],
            ballsHeldAtStart: [[], []],
            handBuilder: { visible: false },
            jugglingPhrases: [
                // {
                //     startTime: { type: "byGlobalBeat", beat: 10 },
                //     pattern: "0 0 L3"
                // }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 200 }
};