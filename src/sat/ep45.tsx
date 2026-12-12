// #45 Fake refund call for a returned order — anchored to film/public/vo/ep45_return_refund_call.words.json
import { BUNTY, PINKY, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const den = () => <CallDen />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP45: Plan = {
  accent: ["रिफ़ंड", "OTP", "कुर्ता", "नंबर", "हाँ", "ना", "नहीं", "लीक", "स्टेटस", "अंदर", "डिटेल"],
  shots: [
    charShot({ at: "मैडम", mood: "night", set: den, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["मैडम", "MACRO", { frac: 0.2, dur: 0.5 }], ["अटक", "PUNCH", { frac: 0.1 }], ["OTP", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "पिंकी", mood: "lamp", set: room, holder: { spec: PINKY, face: { eyes: "open", mouth: "o", brows: "raised" } }, screen: { theme: "light", head: "मेरे ऑर्डर", lines: [["#KRT-4471 · कुर्ता", 42], ["रिटर्न ✓ (पिछले हफ़्ते)", 36, "#1a8a3a"]] }, beats: [["पिंकी", "PUSH", { frac: 0.1 }], ["कुर्ता", "PUNCH", { frac: 0.08 }], ["नंबर", "PUNCH", { frac: 0.1 }]], tag: "ऑर्डर नंबर भी पता था!" }),
    charShot({ at: "आवाज़", mood: "night", set: den, spec: SCAMMER, call: true, face: { eyes: "open", mouth: "smile", brows: "raised" }, dist: 1.9, side: -25, beats: [["आवाज़", "PUSH", { frac: 0.12 }], ["शोर", "ORBIT_L", { deg: 12 }]], tag: "प्रोफ़ेशनल आवाज़ · कॉल सेंटर का शोर" }),
    charShot({ at: "अब", mood: "lamp", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "नहीं ✗", sub: "रिफ़ंड के लिए डिटेल नहीं चाहिए" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "रिफ़ंड#2", mood: "day", set: cell, screen: { theme: "green", head: "रिफ़ंड कैसे आता है?", lines: [["उसी रास्ते से, जिससे पेमेंट", 36, "#6ae08a"], ["कार्ड नंबर / OTP ✗", 42, "#ff8a8a"]] }, beats: [["रिफ़ंड#2", "PUSH", { frac: 0.12 }], ["OTP#2", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    phoneShot({ at: "ठगों", mood: "day", set: cell, screen: { theme: "red", head: "ठगों के पास ऑर्डर कैसे?", lines: [["डिलीवरी से", 40], ["डेटा लीक से", 40, "#ffd34a"]], stamp: "डेटा लीक" }, beats: [["ठगों", "PUSH", { frac: 0.12 }], ["लीक", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: -0.15 }),
    phoneShot({ at: "दीदी#3", mood: "golden", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "green", head: "शॉपिंग ऐप · रिफ़ंड", box: { text: "प्रोसेस में ✓", sub: "3–5 दिन में उसी कार्ड पर", color: "#1a8a3a" } }, beats: [["दीदी#3", "PUSH", { frac: 0.1 }], ["स्टेटस", "PUNCH", { frac: 0.1 }]] }),
    yadavShot({ at: "याद", guest: PINKY, tag: "रिफ़ंड: सिर्फ़ ऐप के अंदर चेक करो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["अंदर", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "कॉल#3", mood: "day", set: cell, screen: { theme: "red", head: "कॉल पर", box: { text: "कोई डिटेल नहीं ✗" } }, beats: [["कॉल#3", "PUSH", { frac: 0.12 }], ["डिटेल#3", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
