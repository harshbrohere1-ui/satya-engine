// #34 Loan "file charge" before the loan — anchored to film/public/vo/ep34_loan_file_charge.words.json
import { PANDEY, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, Counter, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const shop = () => <Counter bill={false} sign="पांडे जनरल स्टोर" />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const fees = (c: ShotCtx): ScreenSpec => ({ theme: "red", head: "भेजे गए", lines: ([["फ़ाइल चार्ज  ₹5,000", 38], ["बीमा  ₹8,000", 38, "#ffd34a"], ["वेरिफ़िकेशन  ₹10,000", 38, "#ffd34a"]] as [string, number, string][]).slice(0, 1 + passed(c, ["आठ", "दस"])) });

export const EP34: Plan = {
  accent: ["दो", "लाख", "आधार", "पाँच", "हज़ार", "आठ", "दस", "आख़िरी", "तेईस", "पहले", "RBI"],
  shots: [
    phoneShot({ at: "दो", mood: "day", set: shop, holder: { spec: PANDEY, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, screen: { theme: "light", head: "Ad · इंस्टेंट लोन", box: { text: "₹2,00,000", sub: "बिना CIBIL · सिर्फ़ आधार", color: "#1a8a3a" } }, beats: [["दो", "MACRO", { frac: 0.2, dur: 0.5 }], ["आधार", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "पांडे", mood: "day", set: shop, spec: PANDEY, p: [0.4, 0, -0.65], yaw: 0.05, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armL: [60, 90], armLFwd: 50, armR: [60, 90], armRFwd: 50 }, beats: [["पांडे", "PUSH", { frac: 0.12 }], ["दुकान", "ORBIT_L", { deg: 12 }]], tag: "दुकान बढ़ानी है!" }),
    phoneShot({ at: "एजेंट", mood: "day", set: shop, screen: { theme: "light", head: "XYZ फ़ाइनेंस · लेटरहेड", lines: [["लोन स्वीकृत ✓", 46, "#1a8a3a"], ["₹2,00,000", 46]], stamp: "APPROVED" }, beats: [["एजेंट", "PUSH", { frac: 0.12 }], ["लेटरहेड", "PUNCH", { frac: 0.08 }], ["अप्रूवल", "PUNCH", { frac: 0.08 }]], p: [0.2, 1.3, 1.3] }),
    phoneShot({ at: "बस", mood: "day", set: shop, screen: { theme: "chat", head: "लोन एजेंट", lines: [["लोन जारी होने से पहले", 38], ["फ़ाइल चार्ज ₹5,000", 46, "#e8262e"]] }, beats: [["बस", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.1 }]], p: [0.2, 1.3, 1.3], yaw: 0.15 }),
    phoneShot({ at: "पांडे#2", mood: "lamp", set: shop, holder: { spec: PANDEY, p: [0.15, 0, 0.9], yaw: 0.25, side: -1, face: { eyes: "open", mouth: "frown", brows: "worried" } }, screen: fees, beats: [["पांडे#2", "PUSH", { frac: 0.12 }], ["आठ", "PUNCH", { frac: 0.08 }], ["दस", "PUNCH", { frac: 0.08 }]] }),
    charShot({ at: "हर", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["हर", "ORBIT_R", { deg: 14 }], ["आख़िरी", "PUNCH", { frac: 0.1 }]], tag: "\"बस ये आख़िरी है…\"" }),
    charShot({ at: "तेईस", mood: "dusk", set: shop, spec: PANDEY, p: [0.4, 0, -0.65], yaw: 0.05, face: { eyes: "wide", mouth: "o", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 40, armR: [60, 90], armRFwd: 40 }, beats: [["तेईस", "PUNCH", { frac: 0.1 }], ["नहीं", "SHAKE"]], tag: "₹23,000 गए · लोन कभी नहीं आया" }),
    phoneShot({ at: "असली", mood: "day", set: cell, screen: { theme: "green", head: "असली बैंक / कंपनी", lines: [["फ़ीस लोन में से कटती है ✓", 38, "#6ae08a"], ["पहले पैसे ✗ कभी नहीं", 38, "#ff8a8a"]] }, beats: [["असली", "PUSH", { frac: 0.12 }], ["काटती", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: PANDEY, tag: "पहले पैसे माँगे = लोन नहीं देगा", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["देगा", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "लोन#8", mood: "day", set: cell, screen: { theme: "green", head: "लोन कहाँ से?", lines: [["बैंक की ब्रांच ✓", 44, "#6ae08a"], ["RBI से जुड़ी कंपनी ✓", 40, "#6ae08a"]] }, beats: [["लोन#8", "PUSH", { frac: 0.12 }], ["RBI", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
