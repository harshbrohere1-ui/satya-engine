// #21 Money double in 30 days (Ponzi) — anchored to film/public/vo/ep21_double_money.words.json
import { BUNTY } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell, Jar, Market } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const mkt = () => <Market />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const dead: ScreenSpec = { theme: "red", head: "DoubleKaro App", lines: [["सर्वर बंद", 54], ["Error 503", 36]], stamp: "ऐप ग़ायब" };
const first = (c: ShotCtx): ScreenSpec => (passed(c, ["दो"]) ? { theme: "green", head: "30 दिन बाद", box: { text: "₹2,000 ✓", sub: "सच में डबल!", color: "#1a8a3a" } } : { theme: "light", head: "DoubleKaro · निवेश", box: { text: "₹1,000", sub: "30 दिन में डबल", color: "#3d5fbf" } });
const flow = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "फ़ायदा कहाँ से?", lines: ([["नए लोगों का पैसा", 46, "#ffd34a"], ["↓", 54], ["पुराने लोगों को", 46, "#6ae08a"]] as [string, number, string][]).slice(0, 1 + 2 * passed(c, ["पुराने"])) });

export const EP21: Plan = {
  accent: ["तीस", "डबल", "हज़ार", "दो", "दस", "नए", "पुराने", "करोड़ों", "ग़ायब", "पोंज़ी", "जाल", "रजिस्टर्ड"],
  shots: [
    phoneShot({ at: "पूरी", mood: "day", set: room, holder: { spec: BUNTY, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: dead, beats: [["पूरी", "MACRO", { frac: 0.2, dur: 0.5 }], ["खुल", "PUNCH", { frac: 0.12 }], ["खुल", "SHAKE"]] }),
    charShot({ at: "तीन", mood: "golden", set: mkt, spec: BUNTY, call: true, face: { eyes: "wide", mouth: "grin", brows: "raised" }, sky: true, beats: [["तीन", "PUSH", { frac: 0.12 }], ["डबल", "PUNCH", { frac: 0.1 }]], tag: "3 महीने पहले", notes: [["तीस", "\"30 दिन में पैसा डबल!\""]] }),
    phoneShot({ at: "बंटी#2", mood: "golden", set: room, holder: { spec: BUNTY, side: -1, face: (c) => (passed(c, ["दो"]) ? { eyes: "squint", mouth: "grin", brows: "raised" } : { eyes: "open", mouth: "flat", brows: "raised" }) }, screen: first, beats: [["बंटी#2", "PUSH", { frac: 0.12 }], ["दो", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "अब", mood: "golden", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, dist: 1.6, beats: [["अब", "PUSH", { frac: 0.12 }], ["दस", "PUNCH", { frac: 0.1 }], ["पड़ोसियों", "ORBIT_L", { deg: 14 }]], tag: "अब ₹10,000 · फिर घरवाले · फिर पड़ोसी", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="₹10,000" fill={0.8} s={1.2} /> }),
    phoneShot({ at: "हर", mood: "lamp", set: room, screen: flow, beats: [["हर", "PUSH", { frac: 0.12 }], ["नए", "PUNCH", { frac: 0.08 }], ["पुराने", "PUNCH", { frac: 0.08 }]], yaw: 0.15 }),
    charShot({ at: "जब", mood: "dusk", set: mkt, spec: BUNTY, phone: true, face: { eyes: "wide", mouth: "o", brows: "worried" }, sky: true, side: -25, beats: [["जब", "PUSH", { frac: 0.12 }], ["करोड़ों", "PUNCH", { frac: 0.08 }], ["ग़ायब", "SHAKE"]], tag: "करोड़ों जमा… मालिक ग़ायब" }),
    phoneShot({ at: "इसे", mood: "day", set: cell, screen: { theme: "red", head: "इसे कहते हैं", box: { text: "पोंज़ी स्कीम", sub: "नया पैसा → पुराना वादा" } }, beats: [["इसे", "PUSH", { frac: 0.12 }], ["पोंज़ी", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: BUNTY, tag: "पक्का + तेज़ रिटर्न का वादा = जाल", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["जाल", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "पैसा#4", mood: "day", set: cell, screen: { theme: "green", head: "पैसा कहाँ लगाएँ?", lines: [["रजिस्टर्ड ✓", 52, "#6ae08a"], ["भरोसेमंद ✓", 52, "#6ae08a"], ["\"डबल\" का वादा ✗", 42, "#ff8a8a"]] }, beats: [["पैसा#4", "PUSH", { frac: 0.12 }], ["रजिस्टर्ड", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
