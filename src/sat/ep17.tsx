// #17 Fake army buyer (pay ₹1, get ₹2) — anchored to film/public/vo/ep17_army_buyer.words.json
import { BUNTY, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const chat = (lines: [string, number, string?][]): ScreenSpec => ({ theme: "chat", head: "Buyer · Army 🪖", lines });
const oneTwo = (c: ShotCtx): ScreenSpec => (passed(c, ["सच"]) ? { theme: "green", head: "UPI · आया", box: { text: "+ ₹2", sub: "Buyer से", color: "#1a8a3a" } } : chat([["पहले ₹1 भेजिए", 40], ["मैं ₹2 लौटाऊँगा", 40, "#1a8a3a"], ["(चेक करने के लिए)", 30]]));

export const EP17: Plan = {
  accent: ["आर्मी", "पेमेंट", "एक", "दो", "दस", "बीस", "हज़ार", "हाँ", "ना", "नहीं", "ठग", "वर्दी"],
  shots: [
    charShot({ at: "मैं", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["मैं", "MACRO", { frac: 0.2, dur: 0.5 }], ["आर्मी", "PUNCH", { frac: 0.1 }], ["अलग", "ORBIT_L", { deg: 12 }]], tag: "\"मैं आर्मी में हूँ\"" }),
    phoneShot({ at: "रवि", mood: "golden", set: room, holder: { spec: RAVI, face: { eyes: "open", mouth: "smile", brows: "raised" } }, screen: { theme: "light", head: "OLX जैसा ऐप · मेरी लिस्टिंग", lines: [["पुरानी साइकिल", 46], ["₹3,500", 70, "#1a8a3a"], ["1 नया मैसेज", 34, "#e8262e"]] }, beats: [["रवि", "PUSH", { frac: 0.12 }], ["पहला", "PUNCH", { frac: 0.1 }]], tag: "पहला ख़रीदार!" }),
    phoneShot({ at: "उसने", mood: "golden", set: room, screen: { theme: "chat", head: "Buyer · Army", lines: [["[फ़ोटो: आर्मी कार्ड]", 38], ["[फ़ोटो: वर्दी में]", 38], ["Trust me bro 🙏", 34]] }, beats: [["उसने", "PUSH", { frac: 0.12 }], ["वर्दी", "PUNCH", { frac: 0.1 }], ["असली", "ORBIT_R", { deg: 10 }]], tag: "सब असली लग रहा था" }),
    phoneShot({ at: "फिर", mood: "golden", set: room, holder: { spec: RAVI, side: -1, face: { eyes: "open", mouth: "flat", brows: "worried" } }, screen: oneTwo, beats: [["फिर", "PUSH", { frac: 0.12 }], ["एक", "PUNCH", { frac: 0.08 }], ["दो", "PUNCH", { frac: 0.08 }], ["सच", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "अब", mood: "lamp", set: room, screen: chat([["अब ₹10,000 भेजिए", 46, "#e8262e"], ["मैं ₹20,000 भेजूँगा", 46, "#1a8a3a"]]), beats: [["अब", "PUSH", { frac: 0.14 }], ["दस", "PUNCH", { frac: 0.1 }], ["बीस", "SHAKE"]] }),
    charShot({ at: "अब#2", mood: "lamp", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["अब#2", "PUSH", { frac: 0.15 }], ["हाँ", "PUNCH", { frac: 0.08 }], ["ना", "PUNCH", { frac: 0.08 }]], tag: "हाँ या ना? कमेंट करो 👇" }),
    phoneShot({ at: "जवाब", mood: "day", set: cell, screen: { theme: "red", head: "जवाब", box: { text: "बिल्कुल नहीं ✗", sub: "ख़रीदार पैसे देता है, लेता नहीं" } }, beats: [["जवाब", "PUSH", { frac: 0.12 }], ["नहीं", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: RAVI, tag: "पहले पैसे माँगे = ख़रीदार नहीं, ठग", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ठग", "PUNCH", { frac: 0.1 }], ["वर्दी", "ORBIT_R", { deg: 12 }]], notes: [["वर्दी", "वर्दी की फ़ोटो = कोई सबूत नहीं"]] }),
  ],
};
