// #49 Video-call blackmail — anchored to film/public/vo/ep49_video_call_blackmail.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { BUNTY, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, passed, phoneShot, yadavShot } from "./shots";

const night = () => <ChawlRoom lamp={0.4} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const call = (c: ShotCtx): ScreenSpec => (passed(c, ["काट"]) ? { theme: "dark", head: "अनजान नंबर", box: { text: "कॉल काटी ✂", color: "#e8262e" } } : { theme: "dark", head: "📹 वीडियो कॉल", box: { text: "अनजान नंबर", sub: "+44 7XXX XXX219", color: "#3d5fbf" } });

export const EP49: Plan = {
  accent: ["ग्यारह", "अनजान", "पाँच", "रिकॉर्ड", "एडिट", "पचास", "हज़ार", "हिम्मत", "कभी", "अपराध", "रुपया", "उन्नीस"],
  shots: [
    phoneShot({ at: "रात", mood: "night", set: night, holder: { spec: SHARMA, face: (c) => (passed(c, ["काट"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "open", mouth: "flat", brows: "raised" }) }, screen: call, beats: [["रात", "MACRO", { frac: 0.2, dur: 0.5 }], ["अनजान", "PUNCH", { frac: 0.1 }], ["काट", "SHAKE"]] }),
    phoneShot({ at: "बस", mood: "night", set: night, screen: { theme: "dark", head: "अनजान नंबर", lines: [["तुम्हारा वीडियो", 44], ["रिकॉर्ड हो गया है", 44, "#ff8a8a"]] }, beats: [["बस", "PUSH", { frac: 0.12 }], ["रिकॉर्ड", "PUNCH", { frac: 0.1 }]], tag: "बस 5 सेकंड…", yaw: 0.15 }),
    phoneShot({ at: "साथ", mood: "night", set: night, screen: { theme: "dark", head: "अनजान नंबर", lines: [["[एडिट किया हुआ क्लिप] 🔒", 38]], stamp: "नक़ली एडिट" }, beats: [["साथ", "PUSH", { frac: 0.12 }], ["चेहरा", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    phoneShot({ at: "पचास", mood: "night", set: night, screen: { theme: "red", head: "धमकी", lines: [["₹50,000 भेजो", 52, "#ffd34a"], ["वरना परिवार + ऑफ़िस को", 38]] }, beats: [["पचास", "PUNCH", { frac: 0.12 }], ["सबको", "SHAKE"]] }),
    charShot({ at: "शर्मा#2", mood: "night", set: night, spec: SHARMA, phone: true, face: { eyes: "wide", mouth: "frown", brows: "worried" }, side: -25, beats: [["शर्मा#2", "PUSH", { frac: 0.1, dur: 0.9 }], ["शर्म", "ORBIT_R", { deg: 10 }]], tag: "शर्म… किसी को बता भी नहीं सकते" }),
    charShot({ at: "पर#2", mood: "day", set: cell, spec: SHARMA, face: { eyes: "open", mouth: "flat", brows: "raised" }, dist: 1.8, beats: [["पर#2", "PUSH", { frac: 0.12 }], ["साइबर", "ORBIT_L", { deg: 12 }]], tag: "हिम्मत की → साइबर सेल", extra: (c) => <Character3D {...BUNTY} position={[0.6, 0, 0.05]} yaw={-0.4} t={c.t + 1} face={{ eyes: "open", mouth: "smile", brows: "raised" }} /> }),
    yadavShot({ at: "इंस्पेक्टर", guest: SHARMA, tag: "एक बार दिए = माँग कभी ख़त्म नहीं", beats: [["इंस्पेक्टर", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }]], notes: [["ग़लती", "ग़लती आपकी नहीं, अपराध उनका है"]] }),
    phoneShot({ at: "याद", mood: "day", set: cell, screen: { theme: "red", head: "अनजान नंबर की वीडियो कॉल", box: { text: "मत उठाओ ✗" } }, beats: [["याद", "PUSH", { frac: 0.12 }], ["उठाओ", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "ब्लैकमेल", mood: "day", set: cell, screen: { theme: "green", head: "ब्लैकमेल हो तो", lines: [["₹1 भी मत दो", 46, "#ffd34a"], ["स्क्रीनशॉट रखो ✓", 42, "#6ae08a"]] }, beats: [["ब्लैकमेल", "PUSH", { frac: 0.12 }], ["रुपया", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    boardShot({ at: "उन्नीस", beats: [["उन्नीस", "PUSH", { frac: 0.12 }]] }),
  ],
};
