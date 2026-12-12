// #09 Credit card minimum due — anchored to film/public/vo/ep09_minimum_due.words.json
import { Street } from "../demo/Street";
import { BUNTY, SHARMA } from "./cast";
import type { Plan } from "./Episode";
import { Bag, ChawlRoom, Jar } from "./sets";
import { charShot, phoneShot, talk } from "./shots";

const room = () => <ChawlRoom lamp={1} />;

export const EP09: Plan = {
  accent: ["क़र्ज़", "पचास", "हज़ार", "मिनिमम", "ड्यू", "ढाई", "साढ़े", "प्रतिशत", "चालीस", "ब्याज", "जाल", "पूरा", "महँगा"],
  shots: [
    phoneShot({ at: "दो", mood: "lamp", set: room, screen: { theme: "light", head: "CREDIT CARD", lines: [["2 साल से हर महीने", 36], ["भुगतान किया ✓", 40, "#1a8a3a"]], box: { text: "बकाया ₹48,900", sub: "फिर भी?!" } }, beats: [["दो", "MACRO", { frac: 0.25, dur: 0.5 }], ["बिल", "PUSH", { frac: 0.1 }]] }),
    charShot({ at: "फिर", mood: "lamp", set: room, spec: SHARMA, phone: true, face: { eyes: "wide", mouth: "o", brows: "worried" }, beats: [["फिर", "PUSH", { frac: 0.15 }], ["क्यों", "PUNCH", { frac: 0.1 }]], tag: "क़र्ज़ कम क्यों नहीं?" }),
    charShot({ at: "कहानी", mood: "day", sky: true, set: () => <Street shopSign="ELECTRONICS · SALE" />, spec: SHARMA, p: [0.4, 0.16, -2.6], yaw: 0.3, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [14, 6], armR: [14, 6] }, dist: 2.2, up: -0.6, fov: 48, beats: [["कहानी", "ORBIT_L", { deg: 18 }], ["पचास", "PUNCH", { frac: 0.1 }]], tag: "₹50,000 की ख़रीदारी", extra: () => (<><Bag p={[0.05, 0.3, -2.5]} c="#3d5fbf" yaw={0.3} text="TV" /><Bag p={[0.8, 0.3, -2.75]} c="#e8a030" yaw={0.3} text="SALE" /></>) }),
    phoneShot({ holder: { spec: SHARMA, face: { eyes: "open", mouth: "smile", brows: "raised" } }, at: "बिल#2", mood: "lamp", set: room, screen: { theme: "light", head: "BILL · क्रेडिट कार्ड", lines: [["कुल बकाया ₹50,000", 40], ["मिनिमम ड्यू (छोटे अक्षर)", 30, "#5a5f70"]], box: { text: "₹2,500", sub: "सिर्फ़!", color: "#1a8a3a" } }, beats: [["बिल#2", "PUSH", { frac: 0.12 }], ["मिनिमम", "ORBIT_R", { deg: 10 }], ["ढाई", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "शर्मा#2", mood: "golden", set: room, spec: SHARMA, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [40, 120], armLFwd: 80, armR: [40, 120], armRFwd: 80 }, beats: [["शर्मा#2", "ORBIT_L", { deg: 16 }], ["टेंशन", "PUSH", { frac: 0.12 }]], notes: [["बढ़िया", "\"बस इतना भरो, टेंशन ख़त्म!\""]] }),
    phoneShot({ at: "पर", mood: "night", set: () => <ChawlRoom lamp={0.5} />, screen: { theme: "red", head: "ब्याज", lines: [["हर महीने ~3.5%", 52]], box: { text: "साल का 40%+", sub: "बाक़ी पैसों पर" } }, beats: [["पर", "PUSH", { frac: 0.12 }], ["प्रतिशत", "PUNCH", { frac: 0.1 }], ["चालीस", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ holder: { spec: SHARMA, side: -1, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, at: "ढाई#2", mood: "night", set: () => <ChawlRoom lamp={0.5} />, screen: { theme: "light", head: "₹2,500 कहाँ गए?", lines: [["ब्याज ≈ ₹1,750", 50, "#e8262e"], ["क़र्ज़ घटा ≈ ₹750", 50, "#1a8a3a"]] }, beats: [["ढाई#2", "PUSH", { frac: 0.12 }], ["ब्याज#2", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "दो#2", mood: "night", set: () => <ChawlRoom lamp={0.4} />, spec: SHARMA, phone: true, face: { eyes: "wide", mouth: "frown", brows: "worried", sweat: true }, side: -25, beats: [["दो#2", "PUSH", { frac: 0.15 }], ["वहीं", "SHAKE"]], tag: "2 साल बाद भी ₹50,000" }),
    charShot({ at: "याद", mood: "golden", set: room, spec: BUNTY, face: (c) => ({ eyes: "open", mouth: talk(c.t), brows: "angry" }), pose: (c) => ({ armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50, armL: [12, 20] }), beats: [["याद", "PUSH", { frac: 0.14 }], ["जाल", "PUNCH", { frac: 0.1 }]], tag: "मिनिमम ड्यू = जाल" }),
    phoneShot({ at: "हो", mood: "golden", set: room, screen: { theme: "green", head: "हो सके तो", lines: [["पूरा बिल भरो ✓", 54, "#6ae08a"]] }, beats: [["हो", "PUSH", { frac: 0.12 }], ["पूरा", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "महँगा", mood: "golden", set: room, spec: SHARMA, face: { eyes: "open", mouth: "smile", brows: "raised" }, pose: { armR: [100, 30], armRFwd: 40, armL: [12, 20] }, dist: 1.6, beats: [["महँगा", "PUSH", { frac: 0.1 }], ["बाक़ी#2", "PULL", { frac: -0.15, dur: 1.0 }]], tag: "पहले महँगा क़र्ज़ ख़त्म", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="क़र्ज़ ख़त्म" fill={0.2} s={1.2} /> }),
  ],
};
