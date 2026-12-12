// #29 Insurance sold as investment — anchored to film/public/vo/ep29_insurance_missell.words.json
import { Label } from "../inkbeat/core/kit";
import { CLERK, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell, Note500 } from "./sets";
import { charShot, passed, phoneShot, talk, yadavShot } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const statement = (c: ShotCtx): ScreenSpec => ({ theme: "light", head: "पॉलिसी स्टेटमेंट · 10 साल", lines: [["भरे: ₹5,00,000", 40], ["उम्मीद: ₹10,00,000 (डबल)", 34, "#1a8a3a"], ...(passed(c, ["असली"]) ? ([["असली: ₹5,90,000", 48, "#e8262e"]] as [string, number, string][]) : [])] });

export const EP29: Plan = {
  accent: ["दस", "पचास", "हज़ार", "इन्वेस्टमेंट", "डबल", "साइन", "कम", "कटौती", "कमीशन", "सुरक्षा", "अलग", "लिखित"],
  shots: [
    phoneShot({ at: "दस", mood: "lamp", set: room, holder: { spec: SHARMA, face: (c) => (passed(c, ["मुँह"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "open", mouth: "flat", brows: "raised" }) }, screen: statement, beats: [["दस", "MACRO", { frac: 0.2, dur: 0.5 }], ["पचास", "PUNCH", { frac: 0.1 }], ["मुँह", "SHAKE"]] }),
    charShot({ at: "दस#2", mood: "golden", set: room, spec: CLERK, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smile"), brows: "raised" }), pose: (c) => ({ armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50, armL: [12, 20] }), beats: [["दस#2", "PUSH", { frac: 0.12 }], ["डबल", "PUNCH", { frac: 0.1 }]], tag: "10 साल पहले", notes: [["इन्वेस्टमेंट", "\"सर, ये पॉलिसी नहीं, इन्वेस्टमेंट है!\""]] }),
    charShot({ at: "शर्मा#2", mood: "golden", set: room, spec: SHARMA, face: { eyes: "half", mouth: "smile", brows: "raised" }, pose: { armR: [40, 70], armRFwd: 70, armL: [20, 30], headNod: 16 }, dist: 1.5, beats: [["शर्मा#2", "PUSH", { frac: 0.12 }], ["साइन", "PUNCH", { frac: 0.1 }]], tag: "बिना पढ़े साइन ✍", extra: () => <Label text="पॉलिसी · 42 पन्ने" p={[0.35, 0.775, -0.5]} r={[-PI / 2, 0, 0.1]} w={0.3} h={0.21} fg="#1a1a22" bg="#fbf7ee" font={0.32} /> }),
    phoneShot({ at: "अब", mood: "day", set: cell, screen: { theme: "red", head: "अब पता चला", lines: [["बीमा कवर: बहुत कम", 42], ["रिटर्न: FD से भी कम", 42, "#ffd34a"]] }, beats: [["अब", "PUSH", { frac: 0.12 }], ["कम", "PUNCH", { frac: 0.1 }], ["FD", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "बीच", mood: "day", set: cell, screen: { theme: "red", head: "बीच में निकालो?", box: { text: "भारी कटौती", sub: "सरेंडर चार्ज" } }, beats: [["बीच", "PUSH", { frac: 0.12 }], ["कटौती", "SHAKE"]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    charShot({ at: "एजेंट#2", mood: "lamp", set: room, spec: CLERK, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, side: -25, beats: [["एजेंट#2", "ORBIT_R", { deg: 14 }], ["कमीशन", "PUNCH", { frac: 0.1 }]], tag: "सबसे ज़्यादा कमीशन इसी पर", extra: () => <>{[0, 1, 2, 3].map((i) => <Note500 key={i} p={[0.35 + i * 0.03, 0.78 + i * 0.008, -0.5]} yaw={i * 0.4} />)}</> }),
    yadavShot({ at: "इंस्पेक्टर", guest: SHARMA, tag: "बीमा = सुरक्षा · निवेश = अलग", beats: [["इंस्पेक्टर", "PUSH", { frac: 0.14, dur: 0.8 }], ["सुरक्षा", "PUNCH", { frac: 0.08 }], ["अलग", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "याद", mood: "day", set: cell, screen: { theme: "green", head: "साइन से पहले, लिखित में:", lines: [["बीमा कितना?", 48, "#6ae08a"], ["रिटर्न कितना?", 48, "#6ae08a"]] }, beats: [["याद", "PUSH", { frac: 0.12 }], ["लिखित", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "जो", mood: "day", set: cell, screen: { theme: "red", head: "समझ नहीं आया?", box: { text: "साइन ✗", sub: "पहले पूछो, फिर साइन" } }, beats: [["जो", "PUSH", { frac: 0.12 }], ["साइन#2", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2], yaw: -0.15 }),
  ],
};
