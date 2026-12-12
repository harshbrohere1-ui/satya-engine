// #54 Grandpa's pension "will stop" call — anchored to film/public/vo/ep54_pension_call.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { DADAJI, MUNNI, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, Counter, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP54: Plan = {
  accent: ["बयालीस", "पेंशन", "बंद", "OTP", "रुको", "नहीं", "बैंक", "दस", "बुज़ुर्ग", "आज"],
  shots: [
    charShot({ at: "दादाजी", mood: "golden", set: room, spec: DADAJI, call: true, face: { eyes: "open", mouth: "flat", brows: "worried" }, beats: [["दादाजी", "MACRO", { frac: 0.2, dur: 0.5 }], ["बयालीस", "PUNCH", { frac: 0.1 }], ["ख़तरे", "SHAKE"]] }),
    charShot({ at: "मैं", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["मैं", "PUSH", { frac: 0.12 }], ["बंद", "PUNCH", { frac: 0.1 }]], tag: "\"मैं पेंशन विभाग से\"" }),
    charShot({ at: "दादाजी#2", mood: "dusk", set: room, spec: DADAJI, call: true, face: { eyes: "wide", mouth: "frown", brows: "worried" }, side: -25, beats: [["दादाजी#2", "PUSH", { frac: 0.12 }], ["ज़िंदगी", "ORBIT_R", { deg: 10 }]], tag: "पूरी ज़िंदगी इसी पेंशन पर" }),
    phoneShot({ at: "बस", mood: "golden", set: room, holder: { spec: DADAJI, face: { eyes: "squint", mouth: "flat", brows: "raised" } }, screen: { theme: "light", head: "SMS · बैंक", lines: [["OTP: 482 913", 54, "#1a1a22"], ["किसी को न बताएँ", 36, "#e8262e"]] }, beats: [["बस", "PUSH", { frac: 0.1 }], ["OTP", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "दादाजी#3", mood: "golden", set: room, spec: DADAJI, phone: true, face: { eyes: "squint", mouth: "open", brows: "raised" }, beats: [["दादाजी#3", "PUSH", { frac: 0.12 }]] }),
    charShot({ at: "मुन्नी", mood: "golden", set: room, spec: MUNNI, face: { eyes: "wide", mouth: "open", brows: "angry" }, pose: { armR: [90, 10], armRFwd: 80, armL: [40, 30] }, beats: [["मुन्नी", "PUNCH", { frac: 0.12 }], ["देख", "SHAKE"]], tag: "रुको दादाजी! ✋" }),
    phoneShot({ at: "उसने", mood: "day", set: cell, screen: { theme: "green", head: "याद रखो दादाजी", box: { text: "OTP = सिर्फ़ अपने लिए", sub: "किसी और के लिए नहीं", color: "#1a8a3a" } }, beats: [["उसने", "PUSH", { frac: 0.12 }], ["नहीं#2", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "अगले", mood: "day", set: () => <Counter bill={false} sign="BANK · पेंशन" />, spec: DADAJI, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "squint", mouth: "smile", brows: "raised" }, dist: 1.7, beats: [["अगले", "PUSH", { frac: 0.12 }], ["दस", "PUNCH", { frac: 0.1 }]], tag: "बैंक में · 10 मिनट · बिना OTP ✓", extra: (c) => <Character3D {...RAVI} position={[0.75, 0, 1.0]} yaw={-0.3} t={c.t + 1} face={{ eyes: "open", mouth: "smile", brows: "raised" }} /> }),
    yadavShot({ at: "याद#2", guest: DADAJI, tag: "बुज़ुर्ग = सबसे आसान निशाना", beats: [["याद#2", "PUSH", { frac: 0.14, dur: 0.8 }], ["निशाना", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "आज", mood: "day", set: cell, screen: { theme: "green", head: "आज ही", box: { text: "बुज़ुर्गों को दिखाओ", sub: "ये वीडियो शेयर करो", color: "#1a8a3a" } }, beats: [["आज", "PUSH", { frac: 0.12 }], ["दिखाओ", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
