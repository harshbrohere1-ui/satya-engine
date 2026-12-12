// #25 Telegram "sure tips" + fake trading app — anchored to film/public/vo/ep25_trading_tips.words.json
import { SCAMMER, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const profit = (c: ShotCtx): ScreenSpec => (passed(c, ["बटन"]) ? { theme: "red", head: "WITHDRAW", lines: [["पहले 20% टैक्स भरें", 44]], box: { text: "₹1,60,000", sub: "टैक्स?!" } } : { theme: "green", head: "ProTrade · मेरा मुनाफ़ा", box: { text: "₹8,00,000", sub: "▲ +300%", color: "#1a8a3a" } });
const growing = (c: ShotCtx): ScreenSpec => ({ theme: "green", head: "ProTrade · बैलेंस", box: { text: `₹${(2 + Math.max(0, c.t - c.start) * 0.9).toFixed(1)} लाख`, sub: "▲ रोज़ बढ़ रहा", color: "#1a8a3a" } });

export const EP25: Plan = {
  accent: ["आठ", "लाख", "टैक्स", "पक्की", "टिप", "स्क्रीनशॉट", "दोगुना", "नक़ली", "ग़ायब", "रजिस्टर्ड"],
  shots: [
    phoneShot({ at: "ऐप", mood: "lamp", set: room, holder: { spec: SHARMA, face: (c) => (passed(c, ["बटन"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "squint", mouth: "grin", brows: "raised" }) }, screen: profit, beats: [["ऐप", "MACRO", { frac: 0.2, dur: 0.5 }], ["आठ", "PUNCH", { frac: 0.1 }], ["टैक्स", "SHAKE"]] }),
    phoneShot({ at: "एक", mood: "golden", set: room, screen: { theme: "dark", head: "Telegram", lines: [["रोज़ की पक्की टिप 🚀", 44, "#ffd34a"], ["48,312 सदस्य", 34], ["आपको जोड़ा गया", 32]] }, beats: [["एक", "PUSH", { frac: 0.12 }], ["पक्की", "PUNCH", { frac: 0.1 }]], tag: "1 महीना पहले", yaw: 0.15 }),
    phoneShot({ at: "ग्रुप#2", mood: "golden", set: room, holder: { spec: SHARMA, side: -1, face: { eyes: "open", mouth: "smile", brows: "raised" } }, screen: { theme: "chat", head: "रोज़ की पक्की टिप", lines: [["[स्क्रीनशॉट] +₹42,000 ✅", 34, "#1a8a3a"], ["[स्क्रीनशॉट] +₹1,10,000 ✅", 34, "#1a8a3a"], ["सर: आज ये ख़रीदो 👉", 36]] }, beats: [["ग्रुप#2", "PUSH", { frac: 0.12 }], ["स्क्रीनशॉट", "PUNCH", { frac: 0.08 }], ["सुबह", "ORBIT_L", { deg: 10 }]] }),
    charShot({ at: "फिर", mood: "night", set: () => <CallDen />, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["फिर", "ORBIT_R", { deg: 16 }], ["दोगुना", "PUNCH", { frac: 0.1 }]], tag: "\"हमारी ख़ास ऐप पर मुनाफ़ा दोगुना\"" }),
    phoneShot({ at: "शर्मा#2", mood: "golden", set: room, screen: growing, beats: [["शर्मा#2", "PUSH", { frac: 0.12 }], ["बढ़ते", "PUNCH", { frac: 0.08 }]], tag: "₹2 लाख डाले" }),
    phoneShot({ at: "असल", mood: "day", set: cell, screen: { theme: "red", head: "ProTrade = नक़ली ऐप", lines: [["नंबर सिर्फ़ स्क्रीन पर", 40], ["पैसा कहीं नहीं लगा", 40, "#ffd34a"]], stamp: "नक़ली" }, beats: [["असल", "PUSH", { frac: 0.12 }], ["नक़ली", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "टैक्स#2", mood: "night", set: () => <ChawlRoom lamp={0.4} />, spec: SHARMA, call: true, face: { eyes: "wide", mouth: "frown", brows: "worried" }, beats: [["टैक्स#2", "PUSH", { frac: 0.12 }], ["ग़ायब", "SHAKE"]], tag: "और पैसे माँगे… फिर ग्रुप ग़ायब" }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "\"पक्की टिप\" जैसी कोई चीज़ नहीं", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["पक्के", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "निवेश", mood: "day", set: cell, screen: { theme: "green", head: "निवेश कहाँ से?", lines: [["रजिस्टर्ड ब्रोकर ✓", 46, "#6ae08a"], ["भरोसेमंद ऐप ✓", 46, "#6ae08a"], ["Telegram टिप ✗", 40, "#ff8a8a"]] }, beats: [["निवेश", "PUSH", { frac: 0.12 }], ["रजिस्टर्ड", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
