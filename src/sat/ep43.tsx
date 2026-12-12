// #43 "Crypto mining from your phone" app — anchored to film/public/vo/ep43_crypto_mining.words.json
import { BUNTY } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const balance = (c: ShotCtx): ScreenSpec => ({ theme: "green", head: "MineKaro · बैलेंस", box: { text: `₹${(20000 + Math.floor(Math.max(0, c.t - c.start) * 2600)).toLocaleString("en-IN")}`, sub: "▲ रोज़ बढ़ रहा", color: "#1a8a3a" } });

export const EP43: Plan = {
  accent: ["आठ", "सौ", "कभी", "क्रिप्टो", "पाँच", "बीस", "पचास", "हज़ार", "लाख", "नंबर", "ग़ायब", "ठगी"],
  shots: [
    phoneShot({ at: "बंटी", mood: "day", set: room, holder: { spec: BUNTY, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "dark", head: "MineKaro ⛏", lines: [["आज की कमाई: ₹800", 46, "#6ae08a"], ["निकासी: ✗ उपलब्ध नहीं", 34, "#ff8a8a"]] }, beats: [["बंटी", "MACRO", { frac: 0.2, dur: 0.5 }], ["आठ", "PUNCH", { frac: 0.1 }], ["कभी", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "सोशल", mood: "lamp", set: room, screen: { theme: "dark", head: "Sponsored", lines: [["फ़ोन से क्रिप्टो माइन करो", 40, "#ffd34a"], ["सोते-सोते कमाओ 😴💰", 40]] }, beats: [["सोशल", "PUSH", { frac: 0.12 }], ["क्रिप्टो", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "ऐप", mood: "lamp", set: room, screen: { theme: "light", head: "पावर पैक ⚡ तेज़ माइनिंग", lines: [["₹5,000", 44], ["₹20,000", 48, "#e8a030"], ["₹50,000", 52, "#e8262e"]] }, beats: [["ऐप", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.06 }], ["बीस", "PUNCH", { frac: 0.06 }], ["पचास", "PUNCH", { frac: 0.06 }]], yaw: -0.15 }),
    phoneShot({ at: "बंटी#2", mood: "golden", set: room, holder: { spec: BUNTY, side: -1, face: { eyes: "squint", mouth: "grin", brows: "raised" } }, screen: balance, beats: [["बंटी#2", "PUSH", { frac: 0.1 }], ["बढ़ता", "PUNCH", { frac: 0.08 }]], tag: "₹20,000 का पैक" }),
    phoneShot({ at: "निकालने", mood: "lamp", set: room, screen: { theme: "red", head: "निकासी", lines: [["न्यूनतम: ₹1,00,000", 44, "#ffd34a"], ["→ एक और बड़ा पैक ख़रीदें", 36]] }, beats: [["निकालने", "PUSH", { frac: 0.12 }], ["लाख", "PUNCH", { frac: 0.1 }], ["बड़ा", "SHAKE"]] }),
    phoneShot({ at: "असल", mood: "day", set: cell, screen: { theme: "red", head: "सच", lines: [["फ़ोन कुछ माइन नहीं कर रहा", 36], ["नंबर बस स्क्रीन पर", 40, "#ffd34a"]], stamp: "नक़ली" }, beats: [["असल", "PUSH", { frac: 0.12 }], ["नंबर", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "जब", mood: "lamp", set: room, screen: { theme: "light", head: "ऐप स्टोर", box: { text: "उपलब्ध नहीं ✗", sub: "MineKaro हटा दिया गया", color: "#e8262e" } }, beats: [["जब", "PUSH", { frac: 0.12 }], ["ग़ायब", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    yadavShot({ at: "याद", guest: BUNTY, tag: "फ़ोन से पक्की रोज़ की कमाई = ठगी", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ठगी", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "जो", mood: "day", set: cell, screen: { theme: "red", head: "निकालने से पहले और पैसे?", box: { text: "₹1 भी नहीं ✗" } }, beats: [["जो", "PUSH", { frac: 0.12 }], ["रुपया", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
