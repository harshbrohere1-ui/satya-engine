// #39 Work-from-home packing job scam — anchored to film/public/vo/ep39_packing_job.words.json
import { boxG, cylG, Label, M } from "../inkbeat/core/kit";
import { aim } from "../inkbeat/core/rig";
import { REKHA, SCAMMER } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import { CallDen, ChawlRoom, CyberCell, DoorGallery, Jar } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const BOX: [number, number, number] = [0.4, 0.77, -0.5];
const parcelShot: ShotDef = {
  at: "दस",
  mood: "golden",
  cam: aim([0.55, 1.2, -0.12], [0.4, 0.92, -0.5], 40, 0.5),
  beats: [["दस", "PUSH", { frac: 0.15 }], ["पार्सल", "PUNCH", { frac: 0.1 }], ["शर्तों", "PUNCH", { frac: 0.12 }]],
  focus: [0.4, 0.92, -0.5],
  blur: 2.4,
  minView: 0.32,
  tag: "10 दिन बाद",
  scene: () => (
    <>
      <ChawlRoom lamp={1} />
      <group position={BOX}>
        <M g={boxG(0.36, 0.14, 0.26)} c="#c8945a" tex="paper" p={[0, 0.07, 0]} />
        {[0, 1, 2, 3, 4].map((i) => <M key={i} g={cylG(0.006, 0.006, 0.14, 6)} c={["#3d5fbf", "#c83a3a", "#1a1a22", "#3d5fbf", "#1a8a3a"][i]} p={[-0.08 + i * 0.04, 0.15, 0.02]} r={[0, 0, PI / 2 + i * 0.15]} />)}
        <Label text="शर्तें: 1… 2… 3… 40" p={[0.05, 0.005, 0.24]} r={[-PI / 2, 0, -0.1]} w={0.22} h={0.3} fg="#1a1a22" bg="#fbf7ee" font={0.22} />
      </group>
    </>
  ),
};

export const EP39: Plan = {
  accent: ["तीस", "हज़ार", "पक्का", "तीन", "पाँच", "आठ", "पेन", "शर्तों", "पेमेंट", "बंद", "धोखा", "देता"],
  shots: [
    charShot({ at: "घर", mood: "day", set: () => <DoorGallery locked={false} label="घर बैठे पैकिंग · ₹30,000/माह" />, spec: REKHA, face: { eyes: "wide", mouth: "grin", brows: "raised" }, beats: [["घर", "MACRO", { frac: 0.2, dur: 0.5 }], ["तीस", "PUNCH", { frac: 0.1 }], ["चमक", "ORBIT_L", { deg: 12 }]] }),
    charShot({ at: "पति", mood: "dusk", set: () => <ChawlRoom lamp={0.6} />, spec: REKHA, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, beats: [["पति", "PUSH", { frac: 0.1, dur: 0.9 }], ["ख़र्च", "ORBIT_R", { deg: 10 }]], tag: "पति की नौकरी गई…", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="घर ख़र्च" fill={0.08} s={1.2} /> }),
    charShot({ at: "कॉल", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["कॉल", "PUSH", { frac: 0.12 }], ["पक्का", "PUNCH", { frac: 0.1 }]], tag: "\"काम पक्का है!\"" }),
    phoneShot({ at: "बस", mood: "golden", set: room, screen: { theme: "chat", head: "पैकिंग जॉब (HR)", lines: [["रजिस्ट्रेशन ₹3,000", 42, "#e8262e"], ["सामान सिक्योरिटी ₹5,000", 40, "#e8262e"], ["पहले भेजिए 🙏", 36]] }, beats: [["बस", "PUSH", { frac: 0.12 }], ["तीन", "PUNCH", { frac: 0.08 }], ["पाँच", "PUNCH", { frac: 0.08 }]], yaw: 0.15 }),
    phoneShot({ at: "आंटी#2", mood: "golden", set: room, holder: { spec: REKHA, face: { eyes: "open", mouth: "flat", brows: "worried" } }, screen: { theme: "light", head: "UPI · भेजे गए", box: { text: "₹8,000", sub: "किसी तरह जुटाए", color: "#1a8a3a" } }, beats: [["आंटी#2", "PUSH", { frac: 0.12 }], ["आठ", "PUNCH", { frac: 0.12 }]] }),
    parcelShot,
    charShot({ at: "काम#2", mood: "lamp", set: room, spec: REKHA, call: true, face: { eyes: "wide", mouth: "open", brows: "angry" }, beats: [["काम#2", "PUSH", { frac: 0.12 }], ["पेमेंट", "PUNCH", { frac: 0.1 }]], notes: [["क्वालिटी", "\"क्वालिटी ठीक नहीं, पेमेंट नहीं!\""]] }),
    phoneShot({ at: "नंबर", mood: "lamp", set: room, holder: { spec: REKHA, side: -1, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "dark", head: "पैकिंग जॉब (HR)", box: { text: "नंबर बंद ✗", color: "#e8262e" } }, beats: [["नंबर", "PUSH", { frac: 0.12 }], ["बंद", "SHAKE"]] }),
    yadavShot({ at: "याद", guest: REKHA, tag: "काम से पहले पैसे माँगे = धोखा", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["धोखा", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "असली", mood: "day", set: cell, screen: { theme: "green", head: "असली काम", box: { text: "पैसे देता है ✓", sub: "लेता नहीं", color: "#1a8a3a" } }, beats: [["असली", "PUSH", { frac: 0.12 }], ["देता", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
