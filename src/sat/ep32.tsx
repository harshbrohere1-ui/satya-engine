// #32 Fake scholarship "just pay the fee" — anchored to film/public/vo/ep32_fake_scholarship.words.json
import { MAA, MUNNI, REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, Counter, CyberCell, Plates } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const pay = (c: ShotCtx): ScreenSpec => (passed(c, ["टीचर"]) ? { theme: "dark", head: "📞 आ रही कॉल", box: { text: "मैडम (टीचर)", sub: "उठाएँ?", color: "#1a8a3a" } } : { theme: "light", head: "UPI · \"शिक्षा विभाग\"", box: { text: "₹2,500", sub: "भेजें?", color: "#e8262e" } });

export const EP32: Plan = {
  accent: ["अड़तालीस", "हज़ार", "स्कॉलरशिप", "ढाई", "आख़िरी", "नाम", "कक्षा", "टीचर", "फ़ीस", "लीक", "ठगी", "पोर्टल"],
  shots: [
    charShot({ at: "मुन्नी", mood: "golden", set: room, spec: MUNNI, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.6, beats: [["मुन्नी", "MACRO", { frac: 0.2, dur: 0.5 }], ["अड़तालीस", "PUNCH", { frac: 0.1 }], ["मिठाई", "ORBIT_L", { deg: 14 }]], extra: () => <Plates p={[0.4, 0.77, -0.55]} /> }),
    charShot({ at: "कॉलर", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["कॉलर", "PUSH", { frac: 0.12 }], ["शिक्षा", "PUNCH", { frac: 0.1 }]], tag: "\"मैं शिक्षा विभाग से\"" }),
    phoneShot({ at: "बस", mood: "golden", set: room, screen: { theme: "red", head: "स्कॉलरशिप ₹48,000", lines: [["प्रोसेसिंग फ़ीस ₹2,500", 42, "#ffd34a"], ["आज आख़िरी तारीख़ ⏰", 40]] }, beats: [["बस", "PUSH", { frac: 0.12 }], ["ढाई", "PUNCH", { frac: 0.1 }], ["आख़िरी", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "उसे", mood: "golden", set: room, screen: { theme: "light", head: "कॉलर को पता था", lines: [["नाम: मुन्नी ✓", 42], ["स्कूल का नाम ✓", 42], ["कक्षा: 7 ✓", 42]], stamp: "सब कैसे पता?" }, beats: [["उसे", "PUSH", { frac: 0.12 }], ["कक्षा", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    phoneShot({ at: "माँ", mood: "golden", set: room, holder: { spec: MAA, face: (c) => (passed(c, ["टीचर"]) ? { eyes: "wide", mouth: "o", brows: "raised" } : { eyes: "open", mouth: "flat", brows: "worried" }) }, screen: pay, beats: [["माँ", "PUSH", { frac: 0.12 }], ["टीचर", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "टीचर#2", mood: "day", set: () => <Counter bill={false} sign="स्कूल ऑफ़िस" />, spec: REKHA, p: [-0.1, 0, -0.7], yaw: 0.05, call: true, face: { eyes: "open", mouth: "flat", brows: "angry" }, beats: [["टीचर#2", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.1 }]], tag: "स्कूल ने कोई स्कॉलरशिप नहीं भेजी", notes: [["सरकारी", "सरकारी स्कॉलरशिप = कोई फ़ीस नहीं"]] }),
    phoneShot({ at: "ठगों", mood: "day", set: cell, screen: { theme: "red", head: "लीक हुई लिस्ट", lines: [["बच्चों के नाम", 40], ["स्कूल · कक्षा · फ़ोन", 40]], stamp: "लीक" }, beats: [["ठगों", "PUSH", { frac: 0.12 }], ["लीक", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: MAA, tag: "स्कॉलरशिप के लिए पैसे माँगे = ठगी", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ठगी", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "आवेदन", mood: "day", set: cell, screen: { theme: "green", head: "स्कॉलरशिप का सही तरीक़ा", lines: [["ऑफ़िशियल पोर्टल ✓", 44, "#6ae08a"], ["स्कूल से पूछो ✓", 44, "#6ae08a"]] }, beats: [["आवेदन", "PUSH", { frac: 0.12 }], ["पोर्टल", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
