// #06 Gift + fake customs — anchored to film/public/vo/ep06_gift_customs.words.json
import { CLERK, REKHA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, CyberCell, Headset } from "./sets";
import { boardShot, charShot, headAt, passed, phoneShot, talk, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const dim = () => <ChawlRoom lamp={0.4} />;
const fees = (c: ShotCtx): ScreenSpec => {
  const n = passed(c, ["टैक्स", "क्लियरेंस", "नया"]);
  const rows: [string, number, string?][] = [["ड्यूटी ₹15,000 ✓", 40]];
  if (n > 0) rows.push(["टैक्स ₹12,000 ✓", 40]);
  if (n > 1) rows.push(["क्लियरेंस ₹18,000 ✓", 40]);
  return { theme: "red", head: "CUSTOMS · भुगतान", lines: rows, box: n > 2 ? { text: "फिर नई रक़म?!", color: "#e8262e" } : undefined };
};

export const EP06: Plan = {
  accent: ["पैंतालीस", "हज़ार", "गिफ़्ट", "लंदन", "डॉक्टर", "कस्टम", "पंद्रह", "ड्यूटी", "बंद", "जाल", "उन्नीस", "सौ", "तीस"],
  shots: [
    phoneShot({ at: "रेखा", mood: "night", set: dim, screen: { theme: "red", head: "UPI · भेजे गए", lines: [["कुल भेजे", 38]], box: { text: "₹45,000", sub: "3 बार में" } }, beats: [["रेखा", "MACRO", { frac: 0.25, dur: 0.5 }], ["पैंतालीस", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "एक", mood: "night", set: dim, spec: REKHA, phone: true, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["एक", "PUSH", { frac: 0.15 }], ["नहीं", "PUNCH", { frac: 0.08 }]], tag: "गिफ़्ट जो था ही नहीं" }),
    phoneShot({ holder: { spec: REKHA, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, at: "एक#2", mood: "golden", set: room, screen: { theme: "chat", head: "Dr. James · London", lines: [["Hi Rekha ji :)", 34], ["आप बहुत अच्छी हैं", 34], ["मैं लंदन में डॉक्टर हूँ", 34]] }, beats: [["एक#2", "PUSH", { frac: 0.12 }], ["लंदन", "PUNCH", { frac: 0.1 }], ["मीठी", "ORBIT_L", { deg: 12 }]], tag: "1 महीना पहले" }),
    charShot({ at: "एक#4", mood: "golden", set: room, spec: REKHA, phone: true, glow: 2, glowColor: "#ffd0e0", face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["एक#4", "ORBIT_R", { deg: 18 }], ["गिफ़्ट#2", "PUSH", { frac: 0.15 }]], tag: "आपके लिए गिफ़्ट!" }),
    phoneShot({ holder: { spec: REKHA, yaw: -0.2, side: -1, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, at: "सोने", mood: "golden", set: room, screen: { theme: "light", head: "GIFT · आपके लिए", lines: [["सोने का हार", 46, "#c99f4b"], ["iPhone", 46], ["£5,000", 46, "#1a8a3a"]], box: { text: "SENT ✓", color: "#1a8a3a" } }, beats: [["सोने", "PUSH", { frac: 0.12 }], ["आईफ़ोन", "PUNCH", { frac: 0.08 }], ["पाउंड", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "अगले", set: room, screen: { theme: "dark", head: "INCOMING CALL…", lines: [["DELHI AIRPORT", 46], ["CUSTOMS", 64, "#ffd34a"]] }, beats: [["अगले", "PUNCH", { frac: 0.12 }], ["कस्टम", "PUSH", { frac: 0.12 }]], yaw: 0.15 }),
    {
      ...charShot({ at: "आपका", mood: "night", set: () => <CallDen />, spec: CLERK, p: [0, 0, -0.55], yaw: 0, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smirk"), brows: "raised" }), pose: { armL: [30, 90], armLFwd: 60, armR: [40, 100], armRFwd: 50 }, beats: [["आपका", "PUSH", { frac: 0.15 }], ["पंद्रह", "PUNCH", { frac: 0.1 }]], tag: "₹15,000 ड्यूटी भरिए", extra: () => <Headset head={headAt(CLERK, [0, 0, -0.55])} yaw={0} s={CLERK.height / 1.7} /> }),
    },
    phoneShot({ holder: { spec: REKHA, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, at: "फिर", mood: "night", set: dim, screen: fees, beats: [["फिर", "PUSH", { frac: 0.1 }], ["टैक्स", "PUNCH", { frac: 0.08 }], ["क्लियरेंस", "PUNCH", { frac: 0.08 }], ["रक़म", "SHAKE"]] }),
    charShot({ at: "जब", mood: "night", set: dim, spec: REKHA, call: true, face: { eyes: "wide", mouth: "o", brows: "worried", sweat: true }, beats: [["जब", "PUSH", { frac: 0.15 }], ["चले", "PUNCH", { frac: 0.1 }]], tag: "₹45,000 गए", side: -20 }),
    phoneShot({ holder: { spec: REKHA, side: -1, face: { eyes: "wide", mouth: "o", brows: "worried" } }, at: "डॉक्टर#2", mood: "night", set: dim, screen: { theme: "dark", head: "Dr. James · London", avatar: "#9ad0f5", lines: [["नंबर बंद है", 46, "#ff5a5a"]], stamp: "OFF" }, beats: [["डॉक्टर#2", "PUSH", { frac: 0.12 }], ["बंद", "PUNCH", { frac: 0.12 }], ["बंद", "SHAKE"]] }),
    charShot({ at: "असल", mood: "night", set: dim, spec: REKHA, face: { eyes: "half", mouth: "frown", brows: "worried" }, pose: { armL: [20, 100], armLFwd: 60, armR: [20, 100], armRFwd: 60, headNod: 14 }, dist: 1.8, beats: [["असल", "PULL", { frac: -0.12, dur: 0.8 }], ["गिफ़्ट#3", "ORBIT_L", { deg: 14 }]], tag: "न डॉक्टर · न गिफ़्ट · न कस्टम" }),
    yadavShot({ at: "याद", guest: REKHA, tag: "कस्टम निजी खाते में पैसे नहीं माँगता", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["निजी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "अनजान", mood: "day", set: (c) => <CyberCell t={c.t} />, screen: { theme: "red", head: "अनजान ऑनलाइन दोस्त", lines: [["\"गिफ़्ट भेजा है…\"", 44]], stamp: "जाल!" }, beats: [["अनजान", "PUSH", { frac: 0.12 }], ["जाल", "PUNCH", { frac: 0.15 }], ["जाल", "SHAKE"]], p: [0.1, 1.3, 0.2] }),
    boardShot({ at: "उन्नीस", beats: [["उन्नीस", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }]] }),
  ],
};
