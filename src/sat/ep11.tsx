// #11 Task scam (like videos, earn) — anchored to film/public/vo/ep11_task_scam.words.json
import { BUNTY } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, passed, phoneShot, talk, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const dim = () => <ChawlRoom lamp={0.4} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const climb = (c: ShotCtx): ScreenSpec => {
  const n = passed(c, ["बीस", "पचास#2", "एक#2"]);
  const rows: [string, number, string?][] = [["VIP TASK · जमा करो", 36, "#ffb0b0"]];
  if (n > 0) rows.push(["₹20,000", 56]);
  if (n > 1) rows.push(["₹50,000", 62]);
  if (n > 2) rows.push(["₹1,00,000", 70, "#ffd34a"]);
  return { theme: "red", head: "TASK GROUP", lines: rows };
};
const withdraw = (c: ShotCtx): ScreenSpec =>
  passed(c, ["फिर#3"]) ? { theme: "dark", head: "TASK GROUP", lines: [["यह ग्रुप मौजूद नहीं है", 38, "#ff8a8a"]], stamp: "ग़ायब" } : { theme: "red", head: "WITHDRAW · ₹1,82,000", lines: [["पहले टैक्स भरो ₹30,000", 34], ["फ़ीस भरो ₹25,000", 34]] };

export const EP11: Plan = {
  accent: ["तीन", "लाख", "ग़ायब", "लाइक", "पचास", "डेढ़", "टेलीग्राम", "पाँच", "सात", "बीस", "टैक्स", "फ़ीस", "चारा", "उन्नीस", "सौ", "तीस"],
  shots: [
    phoneShot({ at: "तीन", mood: "night", set: dim, screen: { theme: "red", head: "BANK", lines: [["3 दिन में", 42]], box: { text: "−₹3,00,000", sub: "खाता ख़ाली" } }, beats: [["तीन", "MACRO", { frac: 0.25, dur: 0.5 }], ["लाख", "PUNCH", { frac: 0.1 }], ["ग़ायब", "SHAKE"]] }),
    charShot({ at: "बंटी", mood: "night", set: dim, spec: BUNTY, face: { eyes: "wide", mouth: "yell", brows: "worried", sweat: true }, pose: { armL: [165, 140], armR: [165, 140] }, dist: 1.7, beats: [["बंटी", "PUSH", { frac: 0.12 }], ["ग़ायब", "PUNCH", { frac: 0.1 }]], tag: "₹3 लाख ग़ायब" }),
    charShot({ at: "शुरुआत", mood: "golden", set: room, spec: BUNTY, phone: true, glow: 2, face: { eyes: "open", mouth: "smile", brows: "raised" }, side: -25, beats: [["शुरुआत", "PULL", { frac: -0.12, dur: 0.8 }], ["लाइक", "PUSH", { frac: 0.12 }]], tag: "शुरुआत: बस वीडियो लाइक" }),
    phoneShot({ at: "व्हाट्सऐप", mood: "golden", set: room, holder: { spec: BUNTY, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, screen: { theme: "chat", head: "WORK FROM HOME", lines: [["घर बैठे वीडियो लाइक करो", 32], ["हर लाइक = ₹50", 40]] }, beats: [["व्हाट्सऐप", "PUSH", { frac: 0.12 }], ["पचास", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "बंटी#2", mood: "golden", set: room, screen: { theme: "green", head: "BANK", box: { text: "+₹150", sub: "सच में आए!", color: "#1a8a3a" } }, beats: [["बंटी#2", "PUSH", { frac: 0.1 }], ["डेढ़", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "फिर", mood: "lamp", set: room, holder: { spec: BUNTY, side: -1, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "chat", head: "TASK GROUP · 5,000", lines: [["आज की कमाई ₹8,000 ✓", 30], ["मैंने ₹12,000 कमाए ✓", 30], ["Screenshot ✓", 30]] }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["स्क्रीनशॉट", "ORBIT_L", { deg: 10 }]], tag: "टेलीग्राम ग्रुप" }),
    phoneShot({ at: "अब", mood: "lamp", set: room, screen: { theme: "light", head: "VIP TASK", lines: [["पहले ₹5,000 डालो", 50], ["बदले में ₹7,000", 52, "#1a8a3a"]] }, beats: [["अब", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.08 }], ["सात", "PUNCH", { frac: 0.08 }]], yaw: 0.15 }),
    charShot({ at: "पहली", mood: "golden", set: room, spec: BUNTY, phone: true, glow: 2, face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["पहली", "ORBIT_R", { deg: 16 }]], tag: "पहली बार पैसे लौटे ✓" }),
    phoneShot({ at: "फिर#2", mood: "night", set: dim, screen: climb, beats: [["फिर#2", "PUSH", { frac: 0.1 }], ["बीस", "PUNCH", { frac: 0.08 }], ["पचास#2", "PUNCH", { frac: 0.08 }], ["लाख#2", "SHAKE"]] }),
    phoneShot({ at: "जब", mood: "night", set: dim, holder: { spec: BUNTY, face: { eyes: "wide", mouth: "frown", brows: "worried", sweat: true } }, screen: withdraw, beats: [["जब", "PUSH", { frac: 0.12 }], ["टैक्स", "PUNCH", { frac: 0.08 }], ["ग़ायब#2", "SHAKE"]] }),
    yadavShot({ at: "याद", guest: BUNTY, tag: "लाइक के पैसे कोई नहीं देता", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कोई", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "पहली#2", mood: "day", set: cell, screen: { theme: "red", head: "पहली छोटी कमाई", lines: [["₹150 · ₹2,000", 44]], stamp: "चारा" }, beats: [["पहली#2", "PUSH", { frac: 0.12 }], ["चारा", "PUNCH", { frac: 0.15 }]], p: [0.1, 1.3, 0.2] }),
    { ...yadavShot({ at: "पैसे#3", v: 1, tag: "पैसे डालने को कहा? वहीं रुको" }), scene: yadavShot({ at: "पैसे#3", v: 1 }).scene },
    boardShot({ at: "उन्नीस", beats: [["उन्नीस", "PUSH", { frac: 0.12 }], ["तीस", "PUNCH", { frac: 0.12 }]] }),
  ],
};
void talk;
