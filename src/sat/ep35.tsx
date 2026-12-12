// #35 Gas connection KYC scam — anchored to film/public/vo/ep35_gas_kyc.words.json
import { REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, Counter, CyberCell, GasCyl } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => (
  <>
    <ChawlRoom lamp={1} />
    <GasCyl p={[-0.9, 0, -1.2]} />
  </>
);
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP35: Plan = {
  accent: ["गैस", "बंद", "KYC", "तुरंत", "पाँच", "OTP", "पैंतीस", "हज़ार", "डर", "एजेंसी", "कभी"],
  shots: [
    phoneShot({ at: "आपका", mood: "day", set: room, holder: { spec: REKHA, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: { theme: "light", head: "SMS · GAS-ALRT", lines: [["गैस कनेक्शन आज बंद ⚠", 40, "#e8262e"], ["KYC अपडेट नहीं हुआ", 36]] }, beats: [["आपका", "MACRO", { frac: 0.2, dur: 0.5 }], ["बंद", "PUNCH", { frac: 0.1 }], ["दौड़ीं", "ORBIT_L", { deg: 12 }]] }),
    phoneShot({ at: "नीचे", mood: "day", set: room, screen: { theme: "light", head: "SMS · GAS-ALRT", lines: [["तुरंत कॉल करें:", 40], ["98XXX-X7781", 52, "#1a5ab8"]] }, beats: [["नीचे", "PUSH", { frac: 0.12 }], ["तुरंत", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "फ़ोन", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["फ़ोन", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.1 }]], tag: "\"बस ₹5 का पेमेंट, आंटी जी\"" }),
    phoneShot({ at: "फ़ॉर्म#2", mood: "day", set: room, screen: { theme: "light", head: "KYC फ़ॉर्म", lines: [["बैंक का नाम ____", 38], ["कार्ड नंबर ____", 38], ["OTP ______", 46, "#e8262e"]] }, beats: [["फ़ॉर्म#2", "PUSH", { frac: 0.12 }], ["OTP", "PUNCH", { frac: 0.12 }]], yaw: -0.15 }),
    phoneShot({ at: "पाँच#2", mood: "day", set: room, holder: { spec: REKHA, side: -1, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "red", head: "Bank · कटे", box: { text: "₹35,000", sub: "₹5 के नाम पर" } }, beats: [["पाँच#2", "PUSH", { frac: 0.12 }], ["पैंतीस", "PUNCH", { frac: 0.12 }], ["चले", "SHAKE"]] }),
    charShot({ at: "अगले", mood: "day", set: () => <Counter bill={false} sign="गैस एजेंसी" />, spec: REKHA, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "wide", mouth: "o", brows: "raised" }, beats: [["अगले", "PUSH", { frac: 0.12 }], ["एजेंसी#2", "PUNCH", { frac: 0.1 }], ["ठीक", "ORBIT_R", { deg: 12 }]], tag: "एजेंसी: ऐसा कोई मैसेज नहीं भेजते", extra: () => <GasCyl p={[-0.6, 0, 0.6]} /> }),
    charShot({ at: "ठग", mood: "night", set: () => <CallDen />, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "angry" }, beats: [["ठग", "ORBIT_L", { deg: 14 }], ["बिजली", "PUNCH", { frac: 0.1 }]], tag: "डर: गैस · बिजली · बैंक" }),
    yadavShot({ at: "याद", guest: REKHA, tag: "KYC = सीधे एजेंसी या ऑफ़िशियल ऐप", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["एजेंसी#3", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "मैसेज#3", mood: "day", set: cell, screen: { theme: "red", head: "मैसेज वाला नंबर / लिंक", box: { text: "कभी नहीं ✗" } }, beats: [["मैसेज#3", "PUSH", { frac: 0.12 }], ["कभी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
