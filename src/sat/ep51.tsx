// #51 One illness wipes out savings: health insurance — anchored to film/public/vo/ep51_health_insurance.words.json
import { SHARMA, SURESH } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, Corridor, Counter, CyberCell, Jar } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const bill = (c: ShotCtx): ScreenSpec => ({ theme: "light", head: "अस्पताल का बिल", lines: ([["ऑपरेशन  ₹2,10,000", 36], ["ICU  ₹1,20,000", 36], ["दवाइयाँ  ₹70,000", 36], ["कुल  ₹4,00,000", 50, "#e8262e"]] as [string, number, string][]).slice(0, 1 + passed(c, ["आईसीयू", "दवाइयाँ", "चार"])) });

export const EP51: Plan = {
  accent: ["बीस", "बिल", "चार", "लाख", "बर्बादी", "शादी", "इंश्योरेंस", "प्रीमियम", "ढाल", "सस्ता", "लिखित"],
  shots: [
    charShot({ at: "बीस", mood: "cold", set: () => <Counter billText="₹4,00,000 जमा करें" />, spec: SURESH, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "wide", mouth: "frown", brows: "worried" }, beats: [["बीस", "MACRO", { frac: 0.2, dur: 0.5 }], ["बीस#2", "PUNCH", { frac: 0.1 }], ["बिल", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "सुरेश", mood: "cold", set: () => <Corridor />, screen: bill, beats: [["सुरेश", "PUSH", { frac: 0.12 }], ["चार", "PUNCH", { frac: 0.1 }], ["लाख", "SHAKE"]], tag: "अचानक दिल का दौरा", p: [0.2, 1.3, 0.6] }),
    charShot({ at: "अंकल#2", mood: "golden", set: () => <ChawlRoom lamp={1} />, spec: SURESH, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [80, 20], armRFwd: 60, armL: [12, 30] }, beats: [["अंकल#2", "PUSH", { frac: 0.12 }], ["बर्बादी", "PUNCH", { frac: 0.1 }]], tag: "\"बीमा? पैसे की बर्बादी!\"" }),
    charShot({ at: "बेटी", mood: "dusk", set: () => <ChawlRoom lamp={0.5} />, spec: SURESH, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, beats: [["बेटी", "PUSH", { frac: 0.1, dur: 0.9 }], ["अस्पताल#2", "ORBIT_R", { deg: 10 }]], tag: "शादी का पैसा → अस्पताल", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="शादी" fill={0.05} s={1.2} /> }),
    charShot({ at: "उसी", mood: "cold", set: () => <Corridor />, spec: SHARMA, p: [0.2, 0, -0.6], face: { eyes: "open", mouth: "smile", brows: "raised" }, beats: [["उसी", "PUSH", { frac: 0.12 }], ["पिछले", "ORBIT_L", { deg: 12 }]], tag: "पिछले साल · वही अस्पताल" }),
    phoneShot({ at: "पर", mood: "cold", set: () => <Corridor />, holder: { spec: SHARMA, p: [0.2, 0, -0.6], face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "green", head: "हेल्थ इंश्योरेंस ✓", lines: [["प्रीमियम: ₹12,000/साल", 38], ["बीमा ने भरे: ₹3,40,000", 42, "#6ae08a"]] }, beats: [["पर", "PUSH", { frac: 0.1 }], ["प्रीमियम", "PUNCH", { frac: 0.08 }], ["बीमा#2", "PUNCH", { frac: 0.1 }]] }),
    yadavShot({ at: "इंस्पेक्टर", guest: SURESH, tag: "बीमा = ख़र्च नहीं, परिवार की ढाल", beats: [["इंस्पेक्टर", "PUSH", { frac: 0.14, dur: 0.8 }], ["ढाल", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "याद", mood: "day", set: cell, screen: { theme: "green", head: "हेल्थ इंश्योरेंस", box: { text: "कम उम्र = सस्ता ✓", color: "#1a8a3a" } }, beats: [["याद", "PUSH", { frac: 0.12 }], ["सस्ता", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "पॉलिसी", mood: "day", set: cell, screen: { theme: "light", head: "पॉलिसी लेते समय", lines: [["क्या कवर है ✓", 44, "#1a8a3a"], ["क्या नहीं ✗", 44, "#e8262e"], ["लिखित में पढ़ो", 40]] }, beats: [["पॉलिसी", "PUSH", { frac: 0.12 }], ["लिखित", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
  ],
};
