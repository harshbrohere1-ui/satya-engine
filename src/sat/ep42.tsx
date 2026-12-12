// #42 Fake scratch-card cashback (kids) — anchored to film/public/vo/ep42_scratch_card.words.json
import { MUNNI, RAVI } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP42: Plan = {
  accent: ["दो", "हज़ार", "कैशबैक", "क्लेम", "पिन", "रोक", "जाते", "नक़ली", "ख़तरनाक", "कभी", "बच्चों"],
  shots: [
    phoneShot({ at: "मुन्नी", mood: "golden", set: room, holder: { spec: MUNNI, face: { eyes: "squint", mouth: "grin", brows: "raised" } }, screen: { theme: "green", head: "🎉 स्क्रैच कार्ड", box: { text: "₹2,000", sub: "कैशबैक! · क्लेम करें", color: "#1a8a3a" } }, beats: [["मुन्नी", "MACRO", { frac: 0.2, dur: 0.5 }], ["दो", "PUNCH", { frac: 0.1 }], ["क्लेम", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "ये", mood: "golden", set: room, screen: { theme: "chat", head: "सहेलियाँ 💕", lines: [["बधाई हो! 🎁", 44], ["आपको स्क्रैच कार्ड मिला", 36], ["scratch-win.link", 32, "#1a5ab8"]] }, beats: [["ये", "PUSH", { frac: 0.12 }], ["बधाई", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "मुन्नी#2", mood: "golden", set: room, holder: { spec: MUNNI, side: -1, face: { eyes: "open", mouth: "smile", brows: "raised" } }, screen: { theme: "dark", head: "UPI · भैया का फ़ोन", lines: [["₹2,000", 60, "#ffd34a"], ["PIN डालें ● ● ● ●", 40]] }, beats: [["मुन्नी#2", "PUSH", { frac: 0.12 }], ["पिन", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "तभी", mood: "golden", set: room, spec: RAVI, face: { eyes: "wide", mouth: "open", brows: "angry" }, pose: { armR: [90, 10], armRFwd: 80, armL: [40, 30] }, beats: [["तभी", "PUNCH", { frac: 0.12 }], ["रोक", "SHAKE"]], tag: "रुको! ✋" }),
    phoneShot({ at: "अगर", mood: "lamp", set: room, screen: { theme: "red", head: "PIN डाला तो", box: { text: "− ₹2,000", sub: "आते नहीं… खाते से जाते" } }, beats: [["अगर", "PUSH", { frac: 0.12 }], ["जाते", "PUNCH", { frac: 0.12 }]], yaw: -0.15 }),
    phoneShot({ at: "नक़ली", mood: "day", set: cell, screen: { theme: "green", head: "🎉 स्क्रैच करो! 🎁", lines: [["रंग-बिरंगा · मज़ेदार", 40]], stamp: "नक़ली" }, beats: [["नक़ली", "PUSH", { frac: 0.12 }], ["ख़तरनाक", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "रवि#2", mood: "golden", set: room, spec: RAVI, phone: true, face: { eyes: "open", mouth: "smile", brows: "raised" }, beats: [["रवि#2", "ORBIT_L", { deg: 14 }], ["ग्रुप", "PUSH", { frac: 0.1 }]], tag: "सहेलियों के ग्रुप में भी बताया ✓" }),
    yadavShot({ at: "याद", guest: MUNNI, tag: "इनाम / कैशबैक के लिए PIN = कभी नहीं", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "पिन#4", mood: "day", set: cell, screen: { theme: "green", head: "PIN का मतलब", box: { text: "पैसे भेजना", sub: "लेना नहीं · बच्चों को बताओ", color: "#1a8a3a" } }, beats: [["पिन#4", "PUSH", { frac: 0.12 }], ["बच्चों", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
