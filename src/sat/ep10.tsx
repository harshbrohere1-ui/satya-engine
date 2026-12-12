// #10 QR to receive money? (quiz) — anchored to film/public/vo/ep10_qr_receive.words.json
import { Street } from "../demo/Street";
import { PANDEY } from "./cast";
import type { Plan } from "./Episode";
import { CyberCell, Table } from "./sets";
import { boardShot, charShot, phoneShot, yadavShot } from "./shots";

const SP: [number, number, number] = [0.3, 0.16, -2.6];
const shop = () => (
  <>
    <Street shopSign="पांडे जनरल स्टोर" />
    <Table p={[0.3, 0.16, -3.3]} w={1.6} d={0.6} c="#8a5a32" />
  </>
);

export const EP10: Plan = {
  accent: ["QR", "रिफ़ंड", "पाँच", "हज़ार", "पिन", "हाँ", "ना", "कमेंट", "बिल्कुल", "ब्लॉक", "उन्नीस", "सौ", "तीस"],
  shots: [
    phoneShot({ at: "पांडे", mood: "day", set: shop, screen: { theme: "chat", head: "ग्राहक", lines: [["भाई साहब, रिफ़ंड भेज रहा हूँ", 30], ["बस ये QR स्कैन करो", 34]] }, beats: [["पांडे", "MACRO", { frac: 0.25, dur: 0.5 }], ["रिफ़ंड", "PUNCH", { frac: 0.1 }], ["QR", "PUSH", { frac: 0.1 }]], p: [0.3, 1.35, -1.6] }),
    phoneShot({ holder: { spec: PANDEY, p: [0.3, 0.16, -2.6], face: { eyes: "open", mouth: "smile", brows: "raised" } }, at: "उसने", mood: "day", set: shop, screen: { theme: "chat", head: "ग्राहक", qr: true, lines: [["स्कैन करो → ₹5,000 आएँगे", 30]] }, beats: [["उसने", "PUSH", { frac: 0.12 }], ["QR#2", "PUNCH", { frac: 0.1 }], ["पाँच", "ORBIT_L", { deg: 10 }]], p: [0.3, 1.35, -1.6], yaw: 0.15 }),
    charShot({ at: "पांडे#2", mood: "day", sky: true, set: shop, spec: PANDEY, p: SP, yaw: 0.15, phone: true, glow: 2, face: { eyes: "open", mouth: "smile", brows: "raised" }, dist: 1.4, beats: [["पांडे#2", "ORBIT_R", { deg: 16 }], ["स्कैन#3", "PUSH", { frac: 0.12 }]] }),
    phoneShot({ holder: { spec: PANDEY, p: [0.3, 0.16, -2.6], side: -1, face: { eyes: "open", mouth: "flat", brows: "worried" } }, at: "स्क्रीन", mood: "day", set: shop, screen: { theme: "light", head: "UPI · भुगतान", lines: [["₹5,000", 84]], box: { text: "PIN डालें", sub: "PAY ⚠", color: "#1a73e8" } }, beats: [["स्क्रीन", "PUSH", { frac: 0.12 }], ["पिन", "PUNCH", { frac: 0.12 }]], p: [0.3, 1.35, -1.6] }),
    charShot({ at: "अब", mood: "day", sky: true, set: shop, spec: PANDEY, p: SP, yaw: 0.1, phone: true, glow: 2, face: (c) => ({ eyes: "open", mouth: "flat", brows: "worried", look: c.t > c.at("ना") ? 0.5 : -0.5 }), dist: 1.6, beats: [["अब", "PUSH", { frac: 0.12 }], ["हाँ", "ORBIT_L", { deg: 18 }], ["ना", "ORBIT_R", { deg: 24 }]], notes: [["हाँ", "हाँ — PIN डालें?"], ["ना", "ना — रुकें?"]] }),
    charShot({ at: "कमेंट", mood: "day", sky: true, set: shop, spec: PANDEY, p: SP, yaw: 0.1, phone: true, glow: 2, face: { eyes: "open", mouth: "o", brows: "raised" }, dist: 1.2, beats: [["कमेंट", "PUNCH", { frac: 0.15 }]], tag: "कमेंट करो: हाँ या ना?" }),
    phoneShot({ at: "सही", mood: "day", set: shop, screen: { theme: "red", head: "सही जवाब", lines: [["QR = पैसे भेजने के लिए", 36]], stamp: "बिल्कुल नहीं!" }, beats: [["सही", "PUSH", { frac: 0.12 }], ["बिल्कुल", "PUNCH", { frac: 0.15 }], ["बिल्कुल", "SHAKE"], ["QR#4", "ORBIT_L", { deg: 10 }]], p: [0.3, 1.35, -1.6] }),
    phoneShot({ at: "जो", mood: "dusk", set: shop, screen: { theme: "red", head: "\"स्कैन कर लो…\"", lines: [["जो स्कैन करने को कहे", 38]], stamp: "ठग!" }, beats: [["जो", "PUSH", { frac: 0.12 }], ["जेब", "PUNCH", { frac: 0.12 }]], p: [0.3, 1.35, -1.6], yaw: -0.15 }),
    phoneShot({ holder: { spec: PANDEY, p: [0.3, 0.16, -2.6], face: { eyes: "squint", mouth: "smile", brows: "raised" } }, at: "पांडे#4", mood: "day", set: shop, screen: { theme: "dark", head: "ग्राहक", lines: [["ऐप बंद ✓", 48, "#6ae08a"], ["नंबर ब्लॉक ✓", 54, "#6ae08a"]] }, beats: [["पांडे#4", "PUSH", { frac: 0.12 }], ["ब्लॉक", "PUNCH", { frac: 0.12 }]], p: [0.3, 1.35, -1.6] }),
    yadavShot({ at: "याद", guest: PANDEY, tag: "पैसे लेने पर न QR, न PIN", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }]] }),
    boardShot({ at: "ऐसा", beats: [["ऐसा", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }]] }),
  ],
};
void CyberCell;
