// #38 Fake traffic-challan SMS — anchored to film/public/vo/ep38_fake_challan.words.json
import { BUNTY, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, walkShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP38: Plan = {
  accent: ["चालान", "कोर्ट", "लिंक", "नंबर", "असली", "हाँ", "ना", "नहीं", "अक्षर", "भरोसा", "ऑफ़िशियल", "कभी"],
  shots: [
    phoneShot({ at: "आपकी", mood: "day", set: room, holder: { spec: SHARMA, face: { eyes: "wide", mouth: "o", brows: "raised" } }, screen: { theme: "light", head: "SMS · eCHLN", lines: [["चालान ₹2,000 · MH02 AB 1234", 32], ["आज नहीं भरा → कोर्ट केस", 36, "#e8262e"], ["echallan-pay.in.net", 34, "#1a5ab8"]] }, beats: [["आपकी", "MACRO", { frac: 0.2, dur: 0.5 }], ["कोर्ट", "PUNCH", { frac: 0.1 }], ["लिंक", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "शर्मा", mood: "day", set: room, spec: SHARMA, phone: true, face: { eyes: "wide", mouth: "flat", brows: "raised" }, beats: [["शर्मा", "PUSH", { frac: 0.12 }], ["घर", "ORBIT_L", { deg: 12 }]], tag: "मैं तो बस ऑफ़िस-घर गया था!" }),
    phoneShot({ at: "मैसेज", mood: "day", set: room, screen: { theme: "light", head: "SMS · eCHLN", lines: [["गाड़ी: MH02 AB 1234", 42, "#1a8a3a"], ["मेरी ही गाड़ी!", 36]], stamp: "असली लगा" }, beats: [["मैसेज", "PUSH", { frac: 0.12 }], ["नंबर", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "अब", mood: "day", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "नहीं ✗", sub: "SMS लिंक = जाल" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं#2", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "बंटी", mood: "day", set: room, holder: { spec: BUNTY, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "light", head: "लिंक का पता 🔍", lines: [["echallan-pay.in.net", 40, "#e8262e"], ["सरकारी जैसा… पर गड़बड़ ✗", 34]], stamp: "नक़ली" }, beats: [["बंटी", "PUSH", { frac: 0.12 }], ["अक्षर", "PUNCH", { frac: 0.1 }]] }),
    walkShot({ at: "गाड़ी#3", spec: SHARMA, sign: "पार्किंग", tag: "नंबर प्लेट तो सबको दिखती है", beats: [["गाड़ी#3", "DOLLY_R", { side: 0.5, dur: 1.2 }], ["भरोसा", "PUSH", { frac: 0.1 }]] }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "चालान: ऑफ़िशियल पोर्टल पर ख़ुद चेक करो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ऑफ़िशियल", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "मैसेज#2", mood: "day", set: cell, screen: { theme: "red", head: "मैसेज वाले लिंक से", box: { text: "पेमेंट ✗", sub: "कभी नहीं" } }, beats: [["मैसेज#2", "PUSH", { frac: 0.12 }], ["कभी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
