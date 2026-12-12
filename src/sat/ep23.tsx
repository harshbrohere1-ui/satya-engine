// #23 The ₹999 EMI trap — anchored to film/public/vo/ep23_emi_trap.words.json
import { CLERK, MUNNI, RAVI } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, Counter, CyberCell, Jar } from "./sets";
import { charShot, passed, phoneShot, talk, yadavShot } from "./shots";

const shop = () => <Counter bill billText="₹999/महीना" sign="मोबाइल शॉप · आसान EMI" />;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const calc = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "कैलकुलेटर", lines: [["999 × 24", 64, "#ffffff"], ...(passed(c, ["तेईस"]) ? ([["= ₹23,976", 70, "#ffd34a"]] as [string, number, string][]) : [])] });
const total = (c: ShotCtx): ScreenSpec => ({ theme: "light", head: "असली हिसाब", lines: ([["किस्तें  ₹23,976", 38], ["फ़ाइल चार्ज  ₹999", 38, "#e8262e"], ["इंश्योरेंस  ₹1,200", 38, "#e8262e"], ["कुल ≈ ₹26,000", 52, "#e8262e"]] as [string, number, string][]).slice(0, 1 + passed(c, ["फ़ाइल#2", "इंश्योरेंस", "छब्बीस"])) });

export const EP23: Plan = {
  accent: ["निन्यानवे", "चौबीस", "तेईस", "छब्बीस", "अठारह", "आठ", "हज़ार", "ज़्यादा", "पूरी", "क़र्ज़", "बचत"],
  shots: [
    charShot({ at: "सिर्फ़", mood: "day", set: shop, spec: RAVI, p: [0.15, 0, 0.9], yaw: 0.25, phone: true, face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["सिर्फ़", "MACRO", { frac: 0.2, dur: 0.5 }], ["निन्यानवे", "PUNCH", { frac: 0.1 }], ["फ़ोन", "ORBIT_L", { deg: 12 }]], tag: "सिर्फ़ ₹999 महीना!" }),
    charShot({ at: "दुकानदार", mood: "day", set: shop, spec: CLERK, p: [-0.1, 0, -0.7], yaw: 0.05, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smile"), brows: "raised" }), pose: (c) => ({ armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50, armL: [12, 20] }), beats: [["दुकानदार", "PUSH", { frac: 0.12 }], ["चौबीस", "PUNCH", { frac: 0.1 }]], tag: "24 \"आसान\" किस्तें", notes: [["फ़ाइल", "\"बस छोटा सा फ़ाइल चार्ज!\""]] }),
    phoneShot({ at: "घर", mood: "lamp", set: room, holder: { spec: MUNNI, face: (c) => (passed(c, ["तेईस"]) ? { eyes: "wide", mouth: "o", brows: "raised" } : { eyes: "squint", mouth: "flat", brows: "angry" }) }, screen: calc, beats: [["घर", "PUSH", { frac: 0.12 }], ["कैलकुलेटर", "PUNCH", { frac: 0.08 }], ["तेईस", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "ऊपर", mood: "lamp", set: room, screen: total, beats: [["ऊपर", "PUSH", { frac: 0.12 }], ["छब्बीस", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    phoneShot({ at: "वही", mood: "lamp", set: room, holder: { spec: MUNNI, side: -1, face: { eyes: "squint", mouth: "smirk", brows: "raised" } }, screen: { theme: "green", head: "वही फ़ोन · ऑनलाइन", box: { text: "₹18,000", sub: "एक साथ पेमेंट", color: "#1a8a3a" } }, beats: [["वही", "PUSH", { frac: 0.12 }], ["अठारह", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "मतलब", mood: "lamp", set: room, spec: MUNNI, face: { eyes: "open", mouth: "open", brows: "angry" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, beats: [["मतलब", "PUSH", { frac: 0.12 }], ["आठ", "PUNCH", { frac: 0.12 }]], tag: "₹8,000 ज़्यादा!" }),
    charShot({ at: "दो", mood: "dusk", set: () => <ChawlRoom lamp={0.6} />, spec: RAVI, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, dist: 1.6, beats: [["दो", "PUSH", { frac: 0.1, dur: 0.9 }], ["किस्त", "ORBIT_R", { deg: 12 }]], tag: "2 साल · हर सैलरी से पहले किस्त", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="सैलरी" fill={0.1} s={1.2} /> }),
    yadavShot({ at: "याद", guest: RAVI, tag: "EMI से पहले पूरी रक़म जोड़ो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["पूरी", "PUNCH", { frac: 0.08 }], ["क़र्ज़", "ORBIT_R", { deg: 12 }]] }),
    phoneShot({ at: "थोड़ा", mood: "day", set: cell, screen: { theme: "green", head: "स्मार्ट तरीक़ा", lines: [["रुको", 50], ["→ बचाओ", 50, "#6ae08a"], ["→ फिर ख़रीदो", 50, "#6ae08a"]] }, beats: [["थोड़ा", "PUSH", { frac: 0.12 }], ["बचत", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
