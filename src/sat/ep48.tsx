// #48 Loan-app harassment: what to do — anchored to film/public/vo/ep48_loan_app_harassment.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { PINKY, REKHA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP48: Plan = {
  accent: ["पचास", "धमकी", "तीन", "चार", "हज़ार", "डरना", "स्क्रीनशॉट", "उन्नीस", "तीस", "डिलीट", "परिवार", "अकेले"],
  shots: [
    phoneShot({ at: "रोज़", mood: "night", set: () => <ChawlRoom lamp={0.4} />, holder: { spec: PINKY, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "red", head: "57 मिस्ड कॉल", lines: [["\"फ़ोटो एडिट करके", 38], ["सबको भेज देंगे\"", 38, "#ffd34a"]] }, beats: [["रोज़", "MACRO", { frac: 0.2, dur: 0.5 }], ["पचास", "PUNCH", { frac: 0.1 }], ["धमकी", "SHAKE"]] }),
    charShot({ at: "मुन्नी", mood: "night", set: () => <ChawlRoom lamp={0.4} />, spec: PINKY, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, beats: [["मुन्नी", "PUSH", { frac: 0.1, dur: 0.9 }], ["सोई", "ORBIT_R", { deg: 10 }]], tag: "3 रात से नींद नहीं" }),
    phoneShot({ at: "उसने", mood: "night", set: () => <ChawlRoom lamp={0.4} />, screen: { theme: "light", head: "QuickCash · लोन", box: { text: "₹4,000", sub: "बस इतना ही लिया था", color: "#3d5fbf" } }, beats: [["उसने", "PUSH", { frac: 0.12 }], ["चार", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    yadavShot({ at: "इंस्पेक्टर", guest: PINKY, tag: "सबसे पहले: डरना बंद करो", beats: [["इंस्पेक्टर", "PUSH", { frac: 0.14, dur: 0.8 }], ["डरना", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "पहला", mood: "day", set: cell, screen: { theme: "green", head: "1. सबूत रखो", lines: [["हर कॉल · हर मैसेज", 40], ["स्क्रीनशॉट ✓ रिकॉर्डिंग ✓", 38, "#6ae08a"]] }, beats: [["पहला", "PUSH", { frac: 0.12 }], ["स्क्रीनशॉट", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    boardShot({ at: "दूसरा", beats: [["दूसरा", "PUSH", { frac: 0.1 }], ["उन्नीस", "PUNCH", { frac: 0.1 }], ["शिकायत", "ORBIT_L", { deg: 10 }]] }),
    phoneShot({ at: "तीसरा", mood: "day", set: room, holder: { spec: PINKY, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "dark", head: "3. ऐप हटाओ", lines: [["परमिशन हटाओ ✓", 42, "#6ae08a"], ["ऐप डिलीट 🗑", 46, "#ffd34a"]] }, beats: [["तीसरा", "PUSH", { frac: 0.12 }], ["डिलीट", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "चौथा", mood: "golden", set: room, spec: PINKY, face: { eyes: "open", mouth: "open", brows: "raised" }, pose: { armR: [70, 30], armRFwd: 60, armL: [12, 20] }, dist: 1.8, beats: [["चौथा", "PUSH", { frac: 0.12 }], ["परिवार", "ORBIT_L", { deg: 12 }]], tag: "4. परिवार को ख़ुद पहले बताओ", extra: (c) => <Character3D {...REKHA} position={[0.65, 0, -0.1]} yaw={-0.6} t={c.t + 1} face={{ eyes: "open", mouth: "smile", brows: "worried" }} /> }),
    charShot({ at: "जब", mood: "golden", set: room, spec: PINKY, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["जब", "PUSH", { frac: 0.1 }], ["ताक़त", "PUNCH", { frac: 0.08 }]], tag: "डर ख़त्म = धमकी बेअसर" }),
    yadavShot({ at: "याद", guest: PINKY, v: 2, tag: "आप अकेले नहीं · मदद माँगो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["अकेले", "PUNCH", { frac: 0.08 }]] }),
  ],
};
