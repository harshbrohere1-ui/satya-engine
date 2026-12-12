// #12 Electricity bill cut-off scam — anchored to film/public/vo/ep12_electricity_bill.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { MAA, SURESH } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const PI = Math.PI;
const night = () => <ChawlRoom lamp={0.5} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const wife = (c: ShotCtx) => (
  <group position={[-1.3, 0.5, 0.05]} rotation={[-PI / 2 + 0.12, 0, 0]}>
    <Character3D {...MAA} position={[0, 0, 0]} yaw={0} t={c.t} face={{ eyes: "closed", mouth: "frown", brows: "worried", sweat: true }} pose={{ armL: [8, 10], armR: [8, 10] }} />
  </group>
);

export const EP12: Plan = {
  accent: ["बिजली", "दस", "कनेक्शन", "कट", "ऐप", "स्क्रीन", "साठ", "हज़ार", "पर्सनल", "ऑफ़िशियल"],
  shots: [
    phoneShot({ at: "रात", mood: "night", set: night, screen: { theme: "red", head: "ELECTRICITY DEPT", lines: [["बिल बाक़ी है!", 52]], box: { text: "आज रात 10 बजे", sub: "कनेक्शन कट" } }, beats: [["रात", "MACRO", { frac: 0.25, dur: 0.5 }], ["बिजली", "PUNCH", { frac: 0.1 }], ["कट", "SHAKE"]], tag: "रात 9:30" }),
    phoneShot({ at: "नीचे", mood: "night", set: night, holder: { spec: SURESH, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: { theme: "red", head: "ELECTRICITY DEPT", lines: [["तुरंत इस अधिकारी से", 34], ["संपर्क करें:", 34], ["98XXX XX421", 48, "#ffd34a"]] }, beats: [["नीचे", "PUSH", { frac: 0.12 }], ["तुरंत", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "अंकल#2", mood: "night", set: night, spec: SURESH, p: [-0.4, 0, -0.2], yaw: -0.5, phone: true, glow: 3, face: { eyes: "wide", mouth: "frown", brows: "worried", sweat: true }, dist: 2.0, side: 10, up: 0.1, fov: 46, beats: [["अंकल#2", "PUSH", { frac: 0.12 }], ["बीमार", "ORBIT_L", { deg: 16 }]], tag: "बीमार पत्नी · गर्मी की रात", extra: wife }),
    charShot({ at: "कॉल", mood: "night", set: night, spec: SURESH, call: true, face: { eyes: "open", mouth: "flat", brows: "worried" }, beats: [["कॉल", "PUSH", { frac: 0.12 }], ["ऐप", "PUNCH", { frac: 0.08 }]], notes: [["सर", "\"बस ये छोटा सा ऐप डाउनलोड कीजिए\""]] }),
    phoneShot({ at: "ऐप#2", mood: "night", set: night, holder: { spec: SURESH, side: -1, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: (c) => (c.t >= c.at("स्क्रीन") ? { theme: "red", head: "REMOTE ACCESS ON", lines: [["आपकी स्क्रीन", 40], ["कोई और चला रहा है", 40]], stamp: "हैक" } : { theme: "dark", head: "Bill Pay Support", lines: [["डाउनलोड हो रहा है…", 40]] }), beats: [["ऐप#2", "PUSH", { frac: 0.12 }], ["स्क्रीन", "PUNCH", { frac: 0.12 }], ["हाथ", "SHAKE"]] }),
    phoneShot({ at: "दस#3", mood: "night", set: night, screen: { theme: "red", head: "BANK", lines: [["\"₹10 का पेमेंट\"", 40]], box: { text: "−₹60,000", sub: "निकाल लिए" } }, beats: [["दस#3", "PUSH", { frac: 0.12 }], ["बैंक", "ORBIT_R", { deg: 10 }], ["साठ", "PUNCH", { frac: 0.15 }], ["साठ", "SHAKE"]] }),
    phoneShot({ at: "बाद", mood: "lamp", set: () => <ChawlRoom lamp={1} />, holder: { spec: SURESH, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "green", head: "बिजली बिल", lines: [["पिछले हफ़्ते", 42]], box: { text: "PAID ✓", color: "#1a8a3a" } }, beats: [["बाद", "PUSH", { frac: 0.12 }], ["पिछले", "PUNCH", { frac: 0.1 }]], tag: "बिल तो भरा हुआ था!" }),
    yadavShot({ at: "याद", guest: SURESH, tag: "बिजली विभाग पर्सनल नंबर से मैसेज नहीं करता", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["पर्सनल", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "ऐप#3", mood: "day", set: cell, screen: { theme: "red", head: "\"ये ऐप डाउनलोड करो\"", lines: [["कोई भी अनजान ऐप", 40]], stamp: "✗ नहीं" }, beats: [["ऐप#3", "PUSH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "बिल#3", mood: "day", set: cell, screen: { theme: "green", head: "ऑफ़िशियल ऐप / वेबसाइट", lines: [["बिल सिर्फ़ यहीं", 44], ["चेक करो ✓", 54, "#6ae08a"]] }, beats: [["बिल#3", "PUSH", { frac: 0.12 }], ["ऑफ़िशियल", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
