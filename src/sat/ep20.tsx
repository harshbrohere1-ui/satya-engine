// #20 Fake customer-care number from search — anchored to film/public/vo/ep20_fake_customer_care.words.json
import { BUNTY, REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { boardShot, charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const search: ScreenSpec = { theme: "light", head: "🔍 airline customer care number", lines: [["Ad · ☎ 98XXX-XX219", 40, "#e8262e"], ["Customer Care 24x7", 34], ["airline.com ›", 32, "#1a5ab8"]] };
const pin = (c: ShotCtx): ScreenSpec => (passed(c, ["अठारह"]) ? { theme: "red", head: "UPI · भेजे गए", box: { text: "− ₹18,000", sub: "रिफ़ंड नहीं आया" } } : { theme: "dark", head: "UPI PIN डालें", lines: [["● ● ● ● ● ●", 60, "#ffd34a"]], foot: "रक़म: ₹18,000" });

export const EP20: Plan = {
  accent: ["गूगल", "ऊपर", "पिन", "अठारह", "हज़ार", "नक़ली", "असली", "ऐप", "कभी", "उन्नीस", "तीस"],
  shots: [
    phoneShot({ at: "फ़्लाइट", mood: "golden", set: room, holder: { spec: REKHA, face: { eyes: "open", mouth: "frown", brows: "worried" } }, screen: search, beats: [["फ़्लाइट", "MACRO", { frac: 0.2, dur: 0.5 }], ["गूगल", "PUNCH", { frac: 0.1 }]], tag: "फ़्लाइट कैंसिल · रिफ़ंड चाहिए" }),
    phoneShot({ at: "सबसे", mood: "golden", set: room, screen: { ...search, stamp: "सबसे ऊपर" }, beats: [["सबसे", "PUSH", { frac: 0.14 }], ["ऊपर", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "कॉल", mood: "golden", set: room, spec: REKHA, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["कॉल", "PUSH", { frac: 0.12 }], ["तमीज़", "ORBIT_L", { deg: 12 }]], notes: [["मैडम", "\"मैडम, रिफ़ंड अभी मिल जाएगा\""]] }),
    charShot({ at: "फिर", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["पिन", "PUNCH", { frac: 0.1 }]], tag: "\"बस पिन डालिए…\"" }),
    phoneShot({ at: "आंटी#2", mood: "lamp", set: room, holder: { spec: REKHA, side: -1, face: (c) => (passed(c, ["अठारह"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "open", mouth: "flat", brows: "raised" }) }, screen: pin, beats: [["आंटी#2", "PUSH", { frac: 0.12 }], ["अठारह", "PUNCH", { frac: 0.12 }], ["चले", "SHAKE"]] }),
    phoneShot({ at: "असल", mood: "day", set: cell, screen: { theme: "red", head: "वो नंबर किसका था?", lines: [["एयरलाइन का ✗", 46], ["ठग का नक़ली पेज ✓", 46, "#ffd34a"]], stamp: "नक़ली" }, beats: [["असल", "PUSH", { frac: 0.12 }], ["नक़ली", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "बंटी", mood: "golden", set: room, spec: BUNTY, phone: true, face: { eyes: "open", mouth: "smile", brows: "raised" }, beats: [["बंटी", "ORBIT_R", { deg: 14 }]], tag: "असली ऐप खोलो" }),
    phoneShot({ at: "बटन", mood: "golden", set: room, screen: { theme: "green", head: "Airline App · My Trips", lines: [["फ़्लाइट: CANCELLED", 36]], box: { text: "REFUND ✓", sub: "एक बटन", color: "#1a8a3a" } }, beats: [["बटन", "PUNCH", { frac: 0.12 }]] }),
    yadavShot({ at: "याद", guest: REKHA, tag: "नंबर सिर्फ़ असली वेबसाइट/ऐप से", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["असली#2", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "रिफ़ंड#6", mood: "day", set: cell, screen: { theme: "red", head: "रिफ़ंड के लिए", box: { text: "PIN ✗", sub: "कभी नहीं" } }, beats: [["रिफ़ंड#6", "PUSH", { frac: 0.12 }], ["कभी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    boardShot({ at: "उन्नीस", beats: [["उन्नीस", "PUSH", { frac: 0.14 }]] }),
  ],
};
