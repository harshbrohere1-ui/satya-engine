// #31 "Sent money to you by mistake, return it" — anchored to film/public/vo/ep31_wrong_transfer.words.json
import { BUNTY, PINKY, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP31: Plan = {
  accent: ["दस", "हज़ार", "ग़लती", "बैंक", "मोबाइल", "हाँ", "ना", "नहीं", "चोरी", "फँसा", "ऐप"],
  shots: [
    phoneShot({ at: "पिंकी", mood: "lamp", set: room, holder: { spec: PINKY, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "light", head: "SMS · +91 98XXX-X4417", lines: [["A/c XX12 में", 38], ["₹10,000 जमा हुए", 50, "#1a8a3a"]] }, beats: [["पिंकी", "MACRO", { frac: 0.2, dur: 0.5 }], ["दस", "PUNCH", { frac: 0.1 }], ["कॉल", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "दीदी#2", mood: "lamp", set: room, spec: PINKY, call: true, face: { eyes: "open", mouth: "frown", brows: "worried" }, beats: [["दीदी#2", "PUSH", { frac: 0.12 }], ["ग़लती", "PUNCH", { frac: 0.1 }]], notes: [["बेटी", "\"बेटी की फ़ीस के थे… प्लीज़!\""]] }),
    charShot({ at: "आवाज़", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["आवाज़", "PUSH", { frac: 0.12 }], ["पिघल", "ORBIT_L", { deg: 14 }]], tag: "नक़ली घबराहट 😢" }),
    charShot({ at: "पर", mood: "lamp", set: room, spec: BUNTY, phone: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["पर", "PUSH", { frac: 0.12 }], ["ध्यान", "PUNCH", { frac: 0.08 }]], tag: "बंटी ने ध्यान से देखा 🔍" }),
    phoneShot({ at: "मैसेज#2", mood: "lamp", set: room, screen: { theme: "light", head: "भेजने वाला?", lines: [["+91 98XXX-X4417", 44, "#e8262e"], ["बैंक नहीं ✗ · आम नंबर", 38]], stamp: "नक़ली SMS" }, beats: [["मैसेज#2", "PUSH", { frac: 0.12 }], ["मोबाइल", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "खाते#2", mood: "lamp", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "green", head: "Bank App · बैलेंस", box: { text: "₹2,340", sub: "कोई ₹10,000 नहीं आया", color: "#1a8a3a" } }, beats: [["खाते#2", "PUSH", { frac: 0.12 }], ["रुपया", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "अब", mood: "lamp", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "नहीं ✗", sub: "पैसा आया ही नहीं" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं#3", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "अगर", mood: "day", set: cell, screen: { theme: "red", head: "सच में पैसा आया हो, तो भी", lines: [["सीधे मत लौटाओ ✗", 44, "#ffd34a"], ["चोरी का पैसा हो सकता है", 36], ["→ आप भी फँसोगे", 38, "#ff8a8a"]] }, beats: [["अगर", "PUSH", { frac: 0.12 }], ["सीधे", "PUNCH", { frac: 0.08 }], ["चोरी", "PUNCH", { frac: 0.08 }], ["फँसा", "SHAKE"]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    yadavShot({ at: "याद", guest: PINKY, tag: "बैलेंस सिर्फ़ बैंक की ऐप में", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ऐप", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "लौटाना", mood: "day", set: cell, screen: { theme: "green", head: "लौटाना है?", box: { text: "सिर्फ़ बैंक से", sub: "सीधे UPI नहीं", color: "#1a8a3a" } }, beats: [["लौटाना", "PUSH", { frac: 0.12 }], ["ज़रिए", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
