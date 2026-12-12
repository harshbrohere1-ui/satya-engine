// #37 Buy-now-pay-later trap — anchored to film/public/vo/ep37_bnpl_trap.words.json
import { PINKY } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { Bag, ChawlRoom, Counter, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const bags = () => (
  <>
    <Bag p={[0.55, 0, -0.2]} c="#c8452e" text="ड्रेस" />
    <Bag p={[-0.55, 0, -0.1]} c="#3d5fbf" yaw={0.4} text="जूते" />
    <Bag p={[0.8, 0, 0.2]} c="#e8a030" yaw={-0.3} text="बैग" />
  </>
);

export const EP37: Plan = {
  accent: ["सात", "बकाया", "ज़ीरो", "ब्याज", "पैंतीस", "हज़ार", "पेनल्टी", "सिबिल", "मना", "क़र्ज़", "पक्का"],
  shots: [
    phoneShot({ at: "पिंकी", mood: "lamp", set: room, holder: { spec: PINKY, face: { eyes: "half", mouth: "frown", brows: "worried" } }, screen: { theme: "dark", head: "7 रिमाइंडर", lines: [["PayKaro: ₹4,200 बकाया", 34, "#ff8a8a"], ["LaterPay: ₹6,100 बकाया", 34, "#ff8a8a"], ["SnapEMI: ₹3,800 बकाया", 34, "#ff8a8a"], ["+4 और…", 32]] }, beats: [["पिंकी", "MACRO", { frac: 0.2, dur: 0.5 }], ["सात", "PUNCH", { frac: 0.08 }], ["सात#2", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "शुरुआत", mood: "golden", set: room, screen: { theme: "light", head: "चेकआउट · ड्रेस ₹2,499", box: { text: "अभी ख़रीदो", sub: "अगले महीने चुकाओ · 0% ब्याज!", color: "#1a8a3a" } }, beats: [["शुरुआत", "PUSH", { frac: 0.12 }], ["ज़ीरो", "PUNCH", { frac: 0.12 }]], tag: "शुरुआत: एक ड्रेस", yaw: 0.15 }),
    charShot({ at: "पैसे", mood: "golden", set: room, spec: PINKY, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [60, 90], armLFwd: 50, armR: [60, 90], armRFwd: 50 }, dist: 1.7, beats: [["पैसे", "PUSH", { frac: 0.12 }], ["जूता", "PUNCH", { frac: 0.06 }], ["बैग", "PUNCH", { frac: 0.06 }], ["कवर", "ORBIT_L", { deg: 12 }]], tag: "जूता · बैग · कवर…", extra: bags }),
    phoneShot({ at: "हर", mood: "lamp", set: room, screen: { theme: "red", head: "सब मिलाकर बकाया", box: { text: "₹35,000", sub: "7 ऐप्स" } }, beats: [["हर", "PUSH", { frac: 0.12 }], ["पैंतीस", "PUNCH", { frac: 0.12 }]], yaw: -0.15 }),
    phoneShot({ at: "एक#3", mood: "lamp", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: { theme: "red", head: "1 महीना लेट", lines: [["पेनल्टी × 7 ऐप्स", 40, "#ffd34a"], ["CIBIL 760 → 610 ↓", 46, "#ff8a8a"]] }, beats: [["एक#3", "PUSH", { frac: 0.12 }], ["पेनल्टी", "PUNCH", { frac: 0.08 }], ["गिरा", "SHAKE"]] }),
    charShot({ at: "अब", mood: "day", set: () => <Counter bill billText="लोन: रिजेक्ट" sign="BANK · लोन" />, spec: PINKY, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["अब", "PUSH", { frac: 0.12 }], ["मना", "SHAKE"]], tag: "ज़रूरी लोन → रिजेक्ट ✗" }),
    phoneShot({ at: "पे", mood: "day", set: cell, screen: { theme: "red", head: "पे लेटर = ?", box: { text: "क़र्ज़", sub: "बस नाम मीठा है" } }, beats: [["पे", "PUSH", { frac: 0.12 }], ["क़र्ज़", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: PINKY, tag: "आज नहीं ख़रीद सकते = कल भी भारी", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["भारी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "पे#2", mood: "day", set: cell, screen: { theme: "green", head: "पे लेटर तभी, जब", box: { text: "पैसा पक्का ✓", sub: "तारीख़ से पहले चुकाने का", color: "#1a8a3a" } }, beats: [["पे#2", "PUSH", { frac: 0.12 }], ["पक्का", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
