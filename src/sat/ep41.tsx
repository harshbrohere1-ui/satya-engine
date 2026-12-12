// #41 Jeweller gold-savings scheme runs away — anchored to film/public/vo/ep41_gold_scheme.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { Label } from "../inkbeat/core/kit";
import { CLERK, MAA, PINKY, REKHA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, Counter, CyberCell, DoorGallery } from "./sets";
import { charShot, phoneShot, talk, yadavShot } from "./shots";

const PI = Math.PI;
const shop = () => <Counter bill billText="रसीद: ₹5,000 ✍" sign="सोना ज्वैलर्स ✨" />;
const shut = () => (
  <>
    <DoorGallery locked label="सोना ज्वैलर्स" />
    <Label text="दुकान बिक गई" p={[0, 1.5, -1.38]} w={0.7} h={0.24} fg="#ffffff" bg="#c8302a" font={0.6} />
  </>
);
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP41: Plan = {
  accent: ["बोर्ड", "ग्यारह", "पाँच", "हज़ार", "बारहवाँ", "रसीद", "सवाल", "बंद", "पचपन", "सुरक्षा", "भरोसेमंद", "छपी"],
  shots: [
    charShot({ at: "शादी", mood: "day", set: shut, spec: REKHA, face: { eyes: "wide", mouth: "o", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 40, armR: [60, 90], armRFwd: 40 }, beats: [["शादी", "MACRO", { frac: 0.2, dur: 0.5 }], ["दुकान#2", "ORBIT_L", { deg: 12 }], ["बोर्ड", "PUNCH", { frac: 0.1 }], ["बोर्ड", "SHAKE"]] }),
    phoneShot({ at: "ग्यारह", mood: "golden", set: () => <ChawlRoom lamp={1} />, screen: { theme: "light", head: "गोल्ड स्कीम कार्ड", lines: [["जमा: 11 × ₹5,000", 42], ["12वाँ महीना: दुकान देगी 🎁", 36, "#1a8a3a"]] }, beats: [["ग्यारह", "PUSH", { frac: 0.12 }], ["पाँच", "PUNCH", { frac: 0.08 }], ["बारहवाँ", "PUNCH", { frac: 0.1 }]], tag: "11 महीने से", yaw: 0.15 }),
    charShot({ at: "दुकानदार", mood: "golden", set: shop, spec: CLERK, p: [0.4, 0, -0.65], yaw: 0.05, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smile"), brows: "raised" }), pose: { armR: [60, 30], armRFwd: 70, armL: [12, 20] }, beats: [["दुकानदार", "PUSH", { frac: 0.12 }], ["रसीद", "PUNCH", { frac: 0.1 }]], tag: "रसीद? बस हाथ से लिखी ✍" }),
    charShot({ at: "पूरी", mood: "golden", set: () => <DoorGallery locked={false} label="सोना ज्वैलर्स" />, spec: PINKY, face: { eyes: "squint", mouth: "smile", brows: "raised" }, dist: 1.9, beats: [["पूरी", "PUSH", { frac: 0.12 }], ["सवाल", "ORBIT_R", { deg: 12 }]], tag: "पूरी गली स्कीम में · कोई सवाल नहीं", extra: (c) => (
      <>
        <Character3D {...MAA} position={[-0.6, 0, -0.1]} yaw={0.4} t={c.t + 1} face={{ eyes: "squint", mouth: "smile", brows: "raised" }} />
        <Character3D {...REKHA} position={[0.6, 0, -0.2]} yaw={-0.4} t={c.t + 2} face={{ eyes: "open", mouth: "smile", brows: "raised" }} />
      </>
    ) }),
    charShot({ at: "पर", mood: "dusk", set: () => <Counter bill={false} sign="सोना ज्वैलर्स" notice="नया स्टॉक जल्द…" />, spec: CLERK, p: [0.4, 0, -0.65], yaw: 0.05, face: { eyes: "half", mouth: "smirk", brows: "raised" }, side: -25, beats: [["पर", "PUSH", { frac: 0.12 }], ["बंद", "PUNCH", { frac: 0.08 }], ["अगले", "ORBIT_L", { deg: 10 }]], tag: "\"अगले हफ़्ते, अगले हफ़्ते…\"" }),
    phoneShot({ at: "अब", mood: "dusk", set: () => <ChawlRoom lamp={0.5} />, holder: { spec: REKHA, face: { eyes: "half", mouth: "frown", brows: "worried" } }, screen: { theme: "red", head: "डूबे", box: { text: "₹55,000", sub: "शादी: 7 दिन बाद" } }, beats: [["अब", "PUSH", { frac: 0.12 }], ["पचपन", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "ऐसी", mood: "day", set: cell, screen: { theme: "red", head: "दुकान भाग जाए तो?", box: { text: "सुरक्षा ✗", sub: "कोई सरकारी गारंटी नहीं" } }, beats: [["ऐसी", "PUSH", { frac: 0.12 }], ["सुरक्षा", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: REKHA, tag: "बड़ा भरोसेमंद ज्वैलर + छपी रसीद", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["भरोसेमंद", "PUNCH", { frac: 0.08 }], ["छपी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "शर्तें", mood: "day", set: cell, screen: { theme: "green", head: "गोल्ड स्कीम से पहले", box: { text: "शर्तें लिखित में ✓", color: "#1a8a3a" } }, beats: [["शर्तें", "PUSH", { frac: 0.12 }], ["लिखित", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
void PI;
