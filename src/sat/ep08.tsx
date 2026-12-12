// #08 Lottery iPhone — anchored to film/public/vo/ep08_lottery_gift.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { MUMMY, MUNNI } from "./cast";
import type { Plan } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;

export const EP08: Plan = {
  accent: ["आईफ़ोन", "लकी", "निन्यानवे", "OTP", "नौ", "हज़ार", "दस", "लॉटरी", "रक़म", "पढ़ो"],
  shots: [
    phoneShot({ at: "क्रिसमस", mood: "golden", set: room, screen: { theme: "dark", head: "LUCKY DRAW", lines: [["बधाई हो!", 66, "#ffd34a"], ["आपने iPhone", 48], ["जीता है!", 56]] }, beats: [["क्रिसमस", "MACRO", { frac: 0.25, dur: 0.5 }], ["बधाई", "PUNCH", { frac: 0.1 }], ["आईफ़ोन", "PUNCH", { frac: 0.1 }]], tag: "क्रिसमस की सुबह" }),
    charShot({ at: "मुन्नी#2", mood: "golden", set: room, spec: MUNNI, phone: true, glow: 2.5, face: { eyes: "wide", mouth: "grin", brows: "raised" }, dist: 1.1, beats: [["मुन्नी#2", "PUSH", { frac: 0.12 }], ["आईफ़ोन#2", "PUNCH", { frac: 0.1 }]], tag: "लकी ड्रॉ? कभी हिस्सा नहीं लिया!" }),
    phoneShot({ holder: { spec: MUNNI, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, at: "लिंक", mood: "golden", set: room, screen: { theme: "red", head: "MEGA WINNER", lines: [["iPhone 16 Pro", 48], ["सांता का गिफ़्ट!", 40, "#ffd34a"]], box: { text: "सिर्फ़ ₹99", sub: "डिलीवरी चार्ज", color: "#1a8a3a" } }, beats: [["लिंक", "PUSH", { frac: 0.12 }], ["सांता", "ORBIT_L", { deg: 10 }], ["निन्यानवे", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "मुन्नी#3", mood: "lamp", set: room, spec: MUNNI, phone: true, glow: 3, face: { eyes: "open", mouth: "smile", brows: "raised" }, dist: 1.2, side: -25, beats: [["मुन्नी#3", "ORBIT_R", { deg: 14 }], ["नंबर", "PUSH", { frac: 0.12 }]], tag: "मम्मी का कार्ड" }),
    phoneShot({ holder: { spec: MUNNI, side: -1, face: { eyes: "open", mouth: "o", brows: "raised" } }, at: "OTP", mood: "lamp", set: room, screen: { theme: "light", head: "BANK · OTP", lines: [["OTP: 739204", 56], ["रक़म:", 36, "#5a5f70"]], box: { text: "₹9,999", sub: "इस ख़रीदारी के लिए" } }, beats: [["OTP", "PUSH", { frac: 0.1 }], ["नौ", "PUNCH", { frac: 0.12 }], ["निन्यानवे#2", "SHAKE"]] }),
    charShot({ at: "मम्मी#2", mood: "lamp", set: room, spec: MUMMY, p: [0.15, 0, 0.1], yaw: -0.4, face: { eyes: "angry", mouth: "yell", brows: "angry" }, pose: { armR: [80, 20], armRFwd: 60, armL: [20, 40] }, dist: 1.7, beats: [["मम्मी#2", "PUSH", { frac: 0.12 }], ["छीन", "PUNCH", { frac: 0.12 }], ["छीन", "SHAKE"]], tag: "फ़ोन छीन लिया!", extra: (c) => <Character3D {...MUNNI} position={[-0.5, 0, 0.3]} yaw={0.6} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried" }} pose={{ armL: [20, 40], armR: [20, 40] }} /> }),
    phoneShot({ at: "निन्यानवे#3", mood: "night", set: () => <ChawlRoom lamp={0.5} />, screen: { theme: "red", head: "असली खेल", lines: [["₹99 के नाम पर…", 46]], box: { text: "₹10,000", sub: "निकालने की तैयारी" } }, beats: [["निन्यानवे#3", "PUSH", { frac: 0.12 }], ["दस", "PUNCH", { frac: 0.15 }], ["तैयारी", "SHAKE"]] }),
    yadavShot({ at: "याद", guest: MUNNI, tag: "हिस्सा नहीं लिया = जीत नहीं सकते", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["लॉटरी", "PUNCH", { frac: 0.08 }], ["जीत", "ORBIT_R", { deg: 12 }]] }),
    phoneShot({ at: "OTP#3", mood: "day", set: (c) => <CyberCell t={c.t} />, screen: { theme: "green", head: "OTP डालने से पहले", lines: [["मैसेज में रक़म", 44], ["ज़रूर पढ़ो ✓", 56, "#6ae08a"]] }, beats: [["OTP#3", "PUSH", { frac: 0.12 }], ["रक़म", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
