// #28 Festival donation scam — anchored to film/public/vo/ep28_donation_scam.words.json
import { BUNTY, REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP28: Plan = {
  accent: ["ग्यारह", "हज़ार", "दान", "नहीं", "QR", "पुराना", "निजी", "ठग", "रजिस्टर्ड", "भावुक"],
  shots: [
    phoneShot({ at: "मकर", mood: "golden", set: room, holder: { spec: REKHA, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "light", head: "UPI · दान ✓", box: { text: "₹11,000", sub: "\"अनाथालय सेवा\"", color: "#1a8a3a" } }, beats: [["मकर", "MACRO", { frac: 0.2, dur: 0.5 }], ["ग्यारह", "PUNCH", { frac: 0.1 }], ["नहीं", "SHAKE"]] }),
    phoneShot({ at: "व्हाट्सऐप", mood: "golden", set: room, screen: { theme: "dark", head: "▶ फ़ॉरवर्ड किया गया वीडियो", lines: [["भूखे बच्चे · टूटी छत", 40], ["😢 \"मदद करो…\"", 40, "#ffd34a"]] }, beats: [["व्हाट्सऐप", "PUSH", { frac: 0.12 }], ["भूखे", "PUNCH", { frac: 0.08 }], ["रोती", "ORBIT_L", { deg: 10 }]], tag: "उस सुबह", yaw: 0.15 }),
    phoneShot({ at: "नीचे", mood: "golden", set: room, screen: { theme: "light", head: "पवित्र दिन पर दान करें 🙏", lines: [["पुण्य कमाएँ", 38]], qr: true }, beats: [["नीचे", "PUSH", { frac: 0.12 }], ["QR", "PUNCH", { frac: 0.12 }]], yaw: -0.15 }),
    charShot({ at: "वीडियो#2", mood: "golden", set: room, spec: REKHA, phone: true, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["वीडियो#2", "PUSH", { frac: 0.12 }], ["सोचा", "ORBIT_R", { deg: 12 }]], tag: "दिल पिघल गया…" }),
    charShot({ at: "बाद", mood: "lamp", set: room, spec: BUNTY, phone: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["बाद", "PUSH", { frac: 0.12 }], ["खोजा", "PUNCH", { frac: 0.1 }]], tag: "बंटी ने वीडियो खोजा 🔍" }),
    phoneShot({ at: "वो", mood: "lamp", set: room, screen: { theme: "light", head: "वीडियो खोज नतीजा", lines: [["किसी और देश का", 42], ["कई साल पुराना", 42, "#e8262e"]], stamp: "पुराना वीडियो" }, beats: [["वो", "PUSH", { frac: 0.12 }], ["पुराना", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "वो#2", mood: "day", set: cell, screen: { theme: "red", head: "QR किसका?", lines: [["अनाथालय ✗", 44]], box: { text: "निजी खाता", sub: "एक आम आदमी का" } }, beats: [["वो#2", "PUSH", { frac: 0.12 }], ["निजी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "त्योहारों", mood: "night", set: () => <CallDen />, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["त्योहारों", "ORBIT_L", { deg: 16 }], ["ठग", "PUNCH", { frac: 0.1 }]], tag: "त्योहार = ठगों का सीज़न" }),
    yadavShot({ at: "याद", guest: REKHA, tag: "दान सिर्फ़ रजिस्टर्ड संस्था को", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["रजिस्टर्ड", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "भावुक", mood: "day", set: cell, screen: { theme: "red", head: "भावुक वीडियो + जल्दी", box: { text: "रुको ✋", sub: "पहले संस्था चेक करो" } }, beats: [["भावुक", "PUSH", { frac: 0.12 }], ["जल्दबाज़ी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
