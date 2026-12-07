import { PerformanceDescriptionHelper } from "../../src/inference/PerformanceDescriptionHelpers";
import { ballTemplates } from "./defaults";

const pattern: PerformanceDescriptionHelper = {
    version: "0.1",
    ballTemplates,
    jugglers: [
        {
            name: "J1",
            ballsHeldAtStart: [[{ name: "Do" }], []],
            handBuilder: { visible: false },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: -4 },
                    pattern: "L4"
                },
                {
                    startTime: { type: "byGlobalBeat", beat: 3 },
                    pattern: "L4"
                }
            ]
        },
        {
            name: "J2",
            ballsHeldAtStart: [
                [{ name: "Do'" }, { name: "Mi" }],
                [{ name: "Mi'" }, { name: "Sol" }]
            ],
            handBuilder: { visible: false },
            jugglingPhrases: [
                {
                    startTime: { type: "byGlobalBeat", beat: -3 },
                    pattern: "L4444 03x3x3x"
                },
                {
                    startTime: { type: "byGlobalBeat", beat: 9 },
                    setup: {
                        hands: [
                            [
                                { ball: { type: "template", template: "Do'" } },
                                { ball: { type: "template", template: "Mi" } }
                            ],
                            [
                                { ball: { type: "template", template: "Mi'" } },
                                { ball: { type: "template", template: "Sol" } }
                            ]
                        ]
                    },
                    pattern: "L4444 03x3x3x"
                }
            ]
        }
    ],
    globalBeat: { type: "constant", beatsPerMinute: 180 }
};

export default pattern;
