// #36 Chain / pyramid scheme — anchored to film/public/vo/ep36_chain_scheme.words.json
import { RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, Counter, CyberCell } from "./sets";
import { charShot, passed, phoneShot, talk, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const pyramid = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "₹10,000 जॉइनिंग फ़ीस", lines: ([["आप", 46, "#ffd34a"], ["↓  2 लोग", 42], ["↓  4 लोग", 42], ["↓  8 लोग …", 42], ["ऊपर वालों को कमीशन", 34, "#6ae08a"]] as [string, number, string][]).slice(0, 2 + passed(c, ["दो#2", "दो#3", "कमीशन"])) });

export const EP36: Plan = {
  accent: ["बंद", "स्कीम", "सेमिनार", "दस", "हज़ार", "दो", "कमीशन", "नए", "डूब", "अमीर", "दोस्त", "डूबता"],
  shots: [
    phoneShot({ at: "रवि", mood: "dusk", set: () => <ChawlRoom lamp={0.6} />, holder: { spec: RAVI, face: { eyes: "half", mouth: "frown", brows: "worried" } }, screen: { theme: "chat", head: "अजय (बेस्ट फ़्रेंड)", lines: [["भाई, बात तो कर…", 38], ["✓ (देखा, जवाब नहीं)", 32, "#e8262e"]] }, beats: [["रवि", "MACRO", { frac: 0.2, dur: 0.5 }], ["बंद", "PUNCH", { frac: 0.1 }], ["स्कीम", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "छह", mood: "golden", set: () => <Counter bill={false} sign="SUCCESS सेमिनार 💰" />, spec: SCAMMER, p: [-0.1, 0, -0.7], yaw: 0.05, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smile"), brows: "raised" }), pose: { armL: [120, 40], armR: [120, 40] }, beats: [["छह", "PUSH", { frac: 0.12 }], ["गाड़ियाँ", "PUNCH", { frac: 0.08 }], ["ताली", "ORBIT_L", { deg: 14 }]], tag: "6 महीने पहले" }),
    phoneShot({ at: "नियम", mood: "golden", set: room, screen: pyramid, beats: [["नियम", "PUSH", { frac: 0.12 }], ["दस", "PUNCH", { frac: 0.08 }], ["दो#2", "PUNCH", { frac: 0.06 }], ["कमीशन", "PUNCH", { frac: 0.08 }]], yaw: 0.15 }),
    charShot({ at: "रवि#3", mood: "golden", set: room, spec: RAVI, phone: true, face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["रवि#3", "PUSH", { frac: 0.12 }], ["रिश्तेदार", "ORBIT_R", { deg: 12 }]], tag: "2 दोस्त जोड़े ✓" }),
    phoneShot({ at: "पर", mood: "lamp", set: room, screen: { theme: "red", head: "हर लेवल पर दोगुने लोग", lines: [["लेवल 10: 1,024", 40], ["लेवल 20: 10 लाख+", 40, "#ffd34a"], ["नए लोग ख़त्म ✗", 44, "#ff8a8a"]] }, beats: [["पर", "PUSH", { frac: 0.12 }], ["नए", "PUNCH", { frac: 0.08 }], ["बंद#2", "SHAKE"]], yaw: -0.15 }),
    phoneShot({ at: "नीचे", mood: "day", set: cell, screen: { theme: "red", head: "आख़िर में", lines: [["ऊपर के कुछ: अमीर", 40, "#6ae08a"], ["नीचे सब: पैसा डूबा ✗", 40, "#ff8a8a"]] }, beats: [["नीचे", "PUSH", { frac: 0.12 }], ["डूब", "PUNCH", { frac: 0.1 }], ["अमीर", "PUNCH", { frac: 0.08 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "रवि#4", mood: "dusk", set: () => <ChawlRoom lamp={0.5} />, spec: RAVI, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, beats: [["रवि#4", "PUSH", { frac: 0.1, dur: 0.9 }], ["खो", "ORBIT_R", { deg: 10 }]], tag: "पैसा भी गया… दोस्त भी 💔" }),
    yadavShot({ at: "याद", guest: RAVI, tag: "कमाई सिर्फ़ लोग जोड़ने से = कोई डूबेगा", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["जोड़ने", "PUNCH", { frac: 0.08 }], ["डूबता", "PUNCH", { frac: 0.08 }]] }),
  ],
};
