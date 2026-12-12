// #24 Reward points expiring today (phishing link) — anchored to film/public/vo/ep24_reward_points.words.json
import { BUNTY, MUNNI, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP24: Plan = {
  accent: ["चार", "हज़ार", "पॉइंट्स", "ख़त्म", "लिंक", "CVV", "हाँ", "ना", "नहीं", "अजीब", "असली", "ऐप"],
  shots: [
    phoneShot({ at: "आपके", mood: "lamp", set: room, holder: { spec: SHARMA, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "light", head: "SMS · BK-REWRDS", lines: [["आपके 4,700 पॉइंट्स", 40], ["आज रात ख़त्म!", 48, "#e8262e"], ["bank-rewardz.co/r", 34, "#1a5ab8"]] }, beats: [["आपके", "MACRO", { frac: 0.2, dur: 0.5 }], ["ख़त्म", "PUNCH", { frac: 0.1 }], ["लिंक", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "शर्मा", mood: "lamp", set: room, spec: SHARMA, phone: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["शर्मा", "PUSH", { frac: 0.12 }], ["उँगली", "PUNCH", { frac: 0.1 }]], tag: "ख़त्म हो जाएँगे?!" }),
    phoneShot({ at: "वेबसाइट", mood: "lamp", set: room, screen: { theme: "light", head: "Bank Rewards · Redeem", lines: [["कार्ड नंबर ____", 38], ["एक्सपायरी __/__", 38], ["CVV ___", 44, "#e8262e"]] }, beats: [["वेबसाइट", "PUSH", { frac: 0.12 }], ["CVV", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    charShot({ at: "अब", mood: "lamp", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "बिल्कुल नहीं ✗", sub: "CVV = किसी साइट पर नहीं" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "मुन्नी", mood: "lamp", set: room, holder: { spec: MUNNI, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "light", head: "पता देखो 🔍", lines: [["bank-rewardz.co", 46, "#e8262e"], ["अजीब अक्षर ✗", 40], ["ऑफ़िशियल पता ✗", 40]], stamp: "नक़ली" }, beats: [["मुन्नी", "PUSH", { frac: 0.12 }], ["अजीब", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "शर्मा#3", mood: "golden", set: room, holder: { spec: SHARMA, side: -1, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "green", head: "Bank App · Rewards", box: { text: "4,700 ✓", sub: "कोई जल्दी नहीं", color: "#1a8a3a" } }, beats: [["शर्मा#3", "PUSH", { frac: 0.12 }], ["आराम", "ORBIT_L", { deg: 10 }]] }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "पॉइंट्स · रिफ़ंड · इनाम वाले लिंक = मत खोलो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["लिंक#2", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "कुछ", mood: "day", set: cell, screen: { theme: "green", head: "कुछ चेक करना है?", box: { text: "बैंक की असली ऐप", color: "#1a8a3a" } }, beats: [["कुछ", "PUSH", { frac: 0.12 }], ["असली#2", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
