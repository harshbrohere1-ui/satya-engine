// #15 New year: one rule (pay yourself first) — anchored to film/public/vo/ep15_new_year_rule.words.json
import { RAVI } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell, Jar } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const resolutions = (c: ShotCtx): ScreenSpec => ({ theme: "light", head: "मेरे 12 संकल्प", lines: [["1. रोज़ जिम", 32], ["2. हर महीने बचत", 32], ["3. 12 किताबें", 32], ["… 12. जल्दी उठना", 32]], stamp: passed(c, ["टूट"]) ? "सब टूटे" : undefined });
const savedWas = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "बचत का नियम", lines: [["जो बचा ✗", 54, "#ff8a8a"], ...(passed(c, ["जो#2"]) ? ([["जो बचाया ✓", 60, "#6ae08a"]] as [string, number, string][]) : [])] });

export const EP15: Plan = {
  accent: ["बारह", "संकल्प", "एक", "नियम", "ख़ुद", "पे", "शुरुआत", "बचाया", "दो", "हज़ार", "ऑटो-डेबिट", "चौबीस", "कमेंट"],
  shots: [
    phoneShot({ at: "पिछले", mood: "golden", set: room, holder: { spec: RAVI, face: { eyes: "half", mouth: "frown", brows: "worried" } }, screen: resolutions, beats: [["पिछले", "MACRO", { frac: 0.2, dur: 0.5 }], ["बारह", "PUNCH", { frac: 0.1 }], ["टूट", "SHAKE"]] }),
    yadavShot({ at: "इस", guest: RAVI, tag: "12 नहीं — सिर्फ़ 1 नियम", beats: [["इस", "PUSH", { frac: 0.14, dur: 0.8 }], ["एक", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "नियम#2", mood: "day", set: cell, screen: { theme: "green", head: "नियम #1", lines: [["पहले ख़ुद को", 50], ["PAY करो", 70, "#6ae08a"]] }, beats: [["नियम#2", "PUSH", { frac: 0.12 }], ["ख़ुद", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "मतलब", mood: "day", set: cell, holder: { spec: RAVI, face: { eyes: "open", mouth: "flat", brows: "raised" } }, screen: { theme: "green", head: "सैलरी ₹30,000 आई", lines: [["→ पहले ₹2,000 बचत", 38, "#6ae08a"], ["→ फिर बाक़ी ख़र्च", 38]] }, beats: [["मतलब", "PUSH", { frac: 0.12 }], ["सबसे", "PUNCH", { frac: 0.08 }], ["बाक़ी", "ORBIT_L", { deg: 10 }]] }),
    charShot({ at: "रवि#2", mood: "day", set: cell, spec: RAVI, face: { eyes: "open", mouth: "o", brows: "worried" }, pose: { armL: [40, 60], armLFwd: 40, armR: [40, 60], armRFwd: 40 }, beats: [["रवि#2", "PUSH", { frac: 0.12 }]], notes: [["पर", "\"महीने के आख़िर में तो कुछ बचता ही नहीं!\""]] }),
    yadavShot({ at: "यादव#2", v: 1, tag: "आख़िर में नहीं — शुरुआत में बचाओ", beats: [["यादव#2", "PUSH", { frac: 0.12 }], ["शुरुआत", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "जो", mood: "day", set: cell, screen: savedWas, beats: [["जो", "PUSH", { frac: 0.12 }], ["जो#2", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "रवि#3", mood: "golden", set: room, spec: RAVI, face: { eyes: "open", mouth: "smile", brows: "raised" }, pose: { armR: [40, 90], armRFwd: 60, armL: [12, 30] }, dist: 1.6, beats: [["रवि#3", "ORBIT_R", { deg: 16 }], ["दो", "PUNCH", { frac: 0.1 }]], tag: "हर महीने ₹2,000", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="बचत" fill={0.15} s={1.2} /> }),
    phoneShot({ at: "ऑटो-डेबिट", mood: "golden", set: room, holder: { spec: RAVI, side: -1, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "green", head: "AUTO-DEBIT ON ✓", lines: [["हर महीने 1 तारीख़", 36], ["₹2,000 → बचत", 50, "#6ae08a"]] }, beats: [["ऑटो-डेबिट", "PUSH", { frac: 0.12 }], ["भूलने", "ORBIT_L", { deg: 10 }]] }),
    charShot({ at: "साल#2", mood: "golden", set: room, spec: RAVI, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.8, beats: [["साल#2", "PULL", { frac: -0.12, dur: 0.8 }], ["चौबीस", "PUNCH", { frac: 0.12 }]], tag: "₹24,000 + एक नई आदत", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="₹24,000" fill={1} s={1.2} /> }),
    charShot({ at: "इस#2", mood: "golden", set: room, spec: RAVI, face: { eyes: "open", mouth: "smile", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["इस#2", "PUSH", { frac: 0.15 }], ["कमेंट", "PUNCH", { frac: 0.1 }]], tag: "कमेंट करो: आप कितने से शुरू करेंगे?" }),
  ],
};
