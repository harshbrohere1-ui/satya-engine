// #47 Fake government scheme link — anchored to film/public/vo/ep47_fake_yojana.words.json
import { BUNTY, REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP47: Plan = {
  accent: ["छह", "हज़ार", "योजना", "आधार", "निन्यानवे", "बीस", "नहीं", "ठगों", "नक़ली", "केंद्र", "चेक"],
  shots: [
    phoneShot({ at: "हर", mood: "day", set: room, holder: { spec: REKHA, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, screen: { theme: "chat", head: "चॉल परिवार 🏠", lines: [["हर महिला को ₹6,000/महीना!", 38, "#1a8a3a"], ["अभी रजिस्टर करें 👉", 36], ["mahila-yojana.online", 30, "#1a5ab8"]] }, beats: [["हर", "MACRO", { frac: 0.2, dur: 0.5 }], ["छह", "PUNCH", { frac: 0.1 }], ["घूम", "ORBIT_L", { deg: 10 }]] }),
    phoneShot({ at: "रेखा", mood: "day", set: room, screen: { theme: "light", head: "[सरकारी जैसा लोगो]", lines: [["महिला सम्मान योजना 2027", 38, "#1a5ab8"], ["mahila-yojana.online", 32, "#e8262e"]] }, beats: [["रेखा", "PUSH", { frac: 0.12 }], ["योजना", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "फ़ॉर्म", mood: "day", set: room, screen: { theme: "light", head: "रजिस्ट्रेशन फ़ॉर्म", lines: [["नाम ____", 36], ["आधार नंबर ____", 36], ["बैंक खाता ____", 36], ["फ़ीस: ₹99", 44, "#e8262e"]] }, beats: [["फ़ॉर्म", "PUSH", { frac: 0.12 }], ["आधार", "PUNCH", { frac: 0.08 }], ["निन्यानवे", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    charShot({ at: "आंटी#2", mood: "golden", set: room, spec: REKHA, phone: true, face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["आंटी#2", "PUSH", { frac: 0.12 }], ["करो", "ORBIT_R", { deg: 12 }]], notes: [["मैंने", "\"मैंने कर दिया, तुम सब भी करो!\""]] }),
    phoneShot({ at: "दो", mood: "golden", set: room, screen: { theme: "chat", head: "चॉल परिवार 🏠", lines: [["✓ भर दिया", 36, "#1a8a3a"], ["✓ मैंने भी", 36, "#1a8a3a"], ["✓ हो गया दीदी", 36, "#1a8a3a"], ["+17 और…", 32]] }, beats: [["दो", "PUSH", { frac: 0.12 }], ["बीस", "PUNCH", { frac: 0.1 }]], tag: "2 दिन · 20 औरतें", yaw: 0.15 }),
    charShot({ at: "फिर", mood: "lamp", set: room, spec: BUNTY, phone: true, face: { eyes: "squint", mouth: "open", brows: "angry" }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.1 }]], tag: "ऐसी कोई योजना है ही नहीं!" }),
    phoneShot({ at: "और#3", mood: "day", set: cell, screen: { theme: "red", head: "20 लोगों का", lines: [["आधार + बैंक डिटेल", 44, "#ffd34a"], ["→ ठगों के पास", 44]], stamp: "डेटा चोरी" }, beats: [["और#3", "PUSH", { frac: 0.12 }], ["ठगों", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "उसके", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["उसके", "ORBIT_L", { deg: 14 }], ["नक़ली", "PUNCH", { frac: 0.1 }]], tag: "अब: नक़ली लोन + KYC कॉल" }),
    yadavShot({ at: "याद", guest: REKHA, tag: "योजना: सिर्फ़ .gov.in या सरकारी केंद्र", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["केंद्र", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "लिंक#2", mood: "day", set: cell, screen: { theme: "green", head: "आगे भेजने से पहले", box: { text: "ख़ुद चेक करो ✓", color: "#1a8a3a" } }, beats: [["लिंक#2", "PUSH", { frac: 0.12 }], ["चेक", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
