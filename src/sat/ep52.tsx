// #52 Fake Instagram giveaway DM — anchored to film/public/vo/ep52_insta_giveaway.words.json
import { BUNTY, MUNNI, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP52: Plan = {
  accent: ["बधाई", "विनर", "पाँच", "सौ", "कमेंट", "हाँ", "ना", "नहीं", "डॉट", "तीन", "लाखों", "कभी"],
  shots: [
    phoneShot({ at: "बधाई", mood: "golden", set: room, holder: { spec: MUNNI, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, screen: { theme: "chat", head: "glow.cosmetics_. · DM", lines: [["🎉 बधाई हो!", 48], ["आप हमारे गिवअवे के", 36], ["विनर हैं!", 50, "#1a8a3a"]] }, beats: [["बधाई", "MACRO", { frac: 0.2, dur: 0.5 }], ["विनर", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "इनाम", mood: "golden", set: room, screen: { theme: "chat", head: "glow.cosmetics_. · DM", lines: [["इनाम: नया फ़ोन 📱", 42], ["डिलीवरी + टैक्स: ₹500", 42, "#e8262e"]] }, beats: [["इनाम", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "पेज#2", mood: "golden", set: room, screen: { theme: "light", head: "glow.cosmetics_.", lines: [["[वही लोगो · वही फ़ोटो]", 36], ["मैंने कमेंट किया था ✓", 38, "#1a8a3a"]] }, beats: [["पेज#2", "PUSH", { frac: 0.12 }], ["कमेंट", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    charShot({ at: "अब", mood: "golden", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "नहीं ✗", sub: "इनाम के लिए पैसे? कभी नहीं" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "रवि", mood: "golden", set: room, holder: { spec: RAVI, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "light", head: "पेज मिलाओ 🔍", lines: [["असली: glow.cosmetics", 34, "#1a8a3a"], ["12 लाख फ़ॉलोअर्स ✓", 34, "#1a8a3a"], ["नक़ली: glow.cosmetics_.", 34, "#e8262e"], ["300 फ़ॉलोअर्स ✗", 34, "#e8262e"]] }, beats: [["रवि", "PUSH", { frac: 0.1 }], ["डॉट", "PUNCH", { frac: 0.08 }], ["तीन", "PUNCH", { frac: 0.08 }]] }),
    charShot({ at: "ठग", mood: "night", set: () => <CallDen />, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "angry" }, beats: [["ठग", "ORBIT_L", { deg: 14 }], ["नक़ली", "PUNCH", { frac: 0.1 }]], tag: "कमेंट करने वालों को ढूँढते हैं" }),
    yadavShot({ at: "याद", guest: MUNNI, tag: "असली गिवअवे कभी पैसे नहीं लेता", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "विनर#2", mood: "day", set: cell, screen: { theme: "green", head: "विनर की घोषणा", lines: [["असली पेज पर ✓", 46, "#6ae08a"], ["अनजान DM में ✗", 42, "#ff8a8a"]] }, beats: [["विनर#2", "PUSH", { frac: 0.12 }], ["DM", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
