// #07 Fake job offer — anchored to film/public/vo/ep07_fake_job.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { BUNTY, RAVI } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, passed, phoneShot, WithPhone, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const letter = (c: ShotCtx): ScreenSpec => {
  const n = passed(c, ["वेबसाइट"]);
  return {
    theme: "light",
    head: "OFFER LETTER · जाँच",
    lines: [["from:", 30, "#5a5f70"], ["bigcompany.hr2026@gmail.com", 30, "#e8262e"], ["फ़्री ईमेल अकाउंट ✗", 40, "#e8262e"], ...(n ? ([["Careers पेज:", 34, "#5a5f70"], ["कोई वैकेंसी नहीं ✗", 44, "#e8262e"]] as [string, number, string][]) : [])],
    stamp: n ? "FAKE" : undefined,
  };
};

export const EP07: Plan = {
  accent: ["सिलेक्शन", "पैंतीस", "हज़ार", "फ़ीस", "दो", "पाँच", "ईमेल", "फ़्री", "वैकेंसी", "फ़्रॉड", "असली", "उन्नीस", "सौ", "तीस"],
  shots: [
    phoneShot({ at: "बधाई", mood: "golden", set: room, screen: { theme: "green", head: "JOB OFFER", lines: [["बधाई हो!", 70, "#6ae08a"], ["आपका सिलेक्शन", 46], ["हो गया है!", 46]] }, beats: [["बधाई", "MACRO", { frac: 0.25, dur: 0.5 }], ["सिलेक्शन", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "रवि", mood: "golden", set: room, spec: RAVI, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: (c) => ({ armL: [150, 20], armR: [150, 20], bob: Math.abs(Math.sin((c.t - c.start) * 5)) * 30 }), dist: 1.8, beats: [["रवि", "PUSH", { frac: 0.1 }], ["उछल", "PUNCH", { frac: 0.1 }], ["उछल", "SHAKE"]] }),
    charShot({ at: "तीन", mood: "night", set: () => <ChawlRoom lamp={0.4} />, spec: RAVI, phone: true, face: { eyes: "half", mouth: "frown", brows: "worried" }, dist: 1.6, side: -25, beats: [["तीन", "PULL", { frac: -0.1, dur: 0.8 }], ["नौकरी", "ORBIT_L", { deg: 14 }]], tag: "3 महीने से नौकरी की तलाश" }),
    phoneShot({ holder: { spec: RAVI, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, at: "मैसेज", mood: "golden", set: room, screen: { theme: "light", head: "OFFER LETTER", lines: [["BIG COMPANY PVT LTD", 34], ["पद: Assistant", 38], ["सैलरी ₹35,000 / महीना", 42, "#1a8a3a"]] }, beats: [["मैसेज", "PUSH", { frac: 0.12 }], ["ऑफ़र", "ORBIT_R", { deg: 10 }], ["पैंतीस", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ holder: { spec: RAVI, side: -1, face: { eyes: "open", mouth: "flat", brows: "raised" } }, at: "बस", mood: "lamp", set: room, screen: { theme: "red", head: "बस एक शर्त", lines: [["रजिस्ट्रेशन फ़ीस", 46]], box: { text: "₹2,000", sub: "आज ही जमा करें" } }, beats: [["बस", "PUSH", { frac: 0.12 }], ["दो", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    phoneShot({ at: "रवि#2", mood: "lamp", set: room, screen: { theme: "light", head: "UPI", box: { text: "₹2,000", sub: "भेजे गए ✓", color: "#1a8a3a" } }, beats: [["रवि#2", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "अगले", mood: "night", set: () => <ChawlRoom lamp={0.5} />, screen: { theme: "red", head: "HR · Big Company", lines: [["ट्रेनिंग किट के लिए", 42]], box: { text: "₹5,000 और", sub: "आज ही!" } }, beats: [["अगले", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.12 }], ["पाँच", "SHAKE"]], yaw: -0.15 }),
    charShot({ at: "तब", mood: "lamp", set: room, spec: BUNTY, p: [0.1, 0, 0.2], yaw: -0.2, phone: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["तब", "ORBIT_R", { deg: 16 }], ["ध्यान", "PUSH", { frac: 0.15 }]], tag: "ध्यान से देखो!", extra: (c) => <Character3D {...RAVI} position={[-0.55, 0, 0.0]} yaw={0.6} t={c.t} face={{ eyes: "open", mouth: "o", brows: "raised" }} pose={{ armL: [12, 30], armR: [12, 30] }} /> }),
    phoneShot({ holder: { spec: BUNTY, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, at: "ईमेल", mood: "lamp", set: room, screen: letter, beats: [["ईमेल", "PUSH", { frac: 0.12 }], ["फ़्री", "PUNCH", { frac: 0.08 }], ["वेबसाइट", "PUNCH", { frac: 0.08 }], ["वैकेंसी", "SHAKE"]] }),
    charShot({ at: "रवि#3", mood: "lamp", set: room, spec: RAVI, face: { eyes: "half", mouth: "smile", brows: "worried" }, pose: { armL: [40, 120], armLFwd: 70, armR: [12, 30], headTilt: 6 }, beats: [["रवि#3", "PUSH", { frac: 0.12 }], ["बच", "ORBIT_L", { deg: 12 }]], tag: "₹2,000 गए · ₹5,000 बचे" }),
    yadavShot({ at: "याद", guest: RAVI, tag: "असली कंपनी नौकरी के पैसे नहीं लेती", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["असली", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "फ़ीस#2", mood: "day", set: (c) => <CyberCell t={c.t} />, screen: { theme: "red", head: "\"फ़ीस जमा करें\"", lines: [["नौकरी के लिए पैसे?", 42]], stamp: "फ़्रॉड" }, beats: [["फ़ीस#2", "PUSH", { frac: 0.12 }], ["फ़्रॉड", "PUNCH", { frac: 0.15 }], ["फ़्रॉड", "SHAKE"]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "कंपनी#4", mood: "day", set: (c) => <CyberCell t={c.t} />, screen: { theme: "green", head: "careers · असली वेबसाइट", lines: [["वेबसाइट पर जाओ", 42], ["ख़ुद चेक करो ✓", 50, "#6ae08a"]] }, beats: [["कंपनी#4", "PUSH", { frac: 0.12 }], ["चेक", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    boardShot({ at: "उन्नीस", beats: [["उन्नीस", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }]] }),
  ],
};
void WithPhone;
