// #40 The golden hour: what to do right after a fraud (Republic Day) — anchored to film/public/vo/ep40_golden_hour_1930.words.json
import { RAVI } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const clock = (c: ShotCtx): ScreenSpec => {
  const left = Math.max(0, 3600 - Math.floor((c.t - c.start) * 40));
  return { theme: "red", head: "गोल्डन ऑवर ⏱", box: { text: `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`, sub: "पहला 1 घंटा सबसे क़ीमती" } };
};

export const EP40: Plan = {
  accent: ["वापस", "रुको", "घंटा", "गोल्डन", "उन्नीस", "तीस", "अलर्ट", "रोका", "शिकायत", "ब्लॉक", "डिलीट", "बीस"],
  shots: [
    phoneShot({ at: "पैसे", mood: "night", set: () => <ChawlRoom lamp={0.5} />, holder: { spec: RAVI, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "red", head: "Bank · कटे", box: { text: "₹40,000", sub: "अब क्या करूँ?" } }, beats: [["पैसे", "MACRO", { frac: 0.2, dur: 0.5 }], ["क्या", "PUNCH", { frac: 0.08 }], ["वापस", "PUNCH", { frac: 0.1 }]] }),
    yadavShot({ at: "इंस्पेक्टर", guest: RAVI, tag: "रुको मत!", beats: [["इंस्पेक्टर", "PUSH", { frac: 0.14, dur: 0.8 }], ["रुको", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "पहला", mood: "day", set: cell, screen: clock, beats: [["पहला", "PUSH", { frac: 0.12 }], ["घंटा", "PUNCH", { frac: 0.08 }], ["गोल्डन", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    boardShot({ at: "पहला#2", beats: [["पहला#2", "PUSH", { frac: 0.1 }], ["उन्नीस", "PUNCH", { frac: 0.1 }], ["हेल्पलाइन", "ORBIT_L", { deg: 10 }]] }),
    phoneShot({ at: "वो", mood: "day", set: cell, screen: { theme: "green", head: "1930 पर कॉल →", lines: [["बैंकों को तुरंत अलर्ट", 40, "#6ae08a"], ["ठग के खाते में पैसा होल्ड ✓", 36, "#6ae08a"]] }, beats: [["वो", "PUSH", { frac: 0.12 }], ["अलर्ट", "PUNCH", { frac: 0.08 }], ["रोका", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    phoneShot({ at: "दूसरा", mood: "day", set: cell, screen: { theme: "light", head: "कदम 2", lines: [["cybercrime.gov.in", 46, "#1a5ab8"], ["लिखित शिकायत ✓", 42, "#1a8a3a"]] }, beats: [["दूसरा", "PUSH", { frac: 0.12 }], ["शिकायत", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: -0.15 }),
    charShot({ at: "तीसरा", mood: "day", set: room, spec: RAVI, call: true, face: { eyes: "open", mouth: "open", brows: "angry" }, beats: [["तीसरा", "PUSH", { frac: 0.12 }], ["ब्लॉक", "PUNCH", { frac: 0.1 }]], tag: "कदम 3: बैंक → कार्ड + अकाउंट ब्लॉक" }),
    phoneShot({ at: "सारे", mood: "day", set: room, holder: { spec: RAVI, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "dark", head: "सबूत रखो 📸", lines: [["स्क्रीनशॉट ✓", 40, "#6ae08a"], ["मैसेज ✓ · नंबर ✓", 40, "#6ae08a"], ["डिलीट ✗", 46, "#ff8a8a"]] }, beats: [["सारे", "PUSH", { frac: 0.12 }], ["डिलीट", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "रवि#2", mood: "golden", set: room, spec: RAVI, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.7, beats: [["रवि#2", "PULL", { frac: -0.1, dur: 0.8 }], ["बीस", "PUNCH", { frac: 0.1 }], ["रुक", "PUNCH", { frac: 0.08 }]], tag: "20 मिनट में शिकायत → पैसा रुका ✓" }),
    phoneShot({ at: "इस", mood: "day", set: cell, screen: { theme: "green", head: "गणतंत्र दिवस 🇮🇳", box: { text: "1930", sub: "हर किसी तक पहुँचाओ", color: "#1a8a3a" } }, beats: [["इस", "PUSH", { frac: 0.12 }], ["उन्नीस#2", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
