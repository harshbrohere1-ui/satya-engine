// #14 Fake sale website (90% off) — anchored to film/public/vo/ep14_fake_sale_site.words.json
import { boxG, M } from "../inkbeat/core/kit";
import { aim } from "../inkbeat/core/rig";
import { BUNTY, PINKY } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const BOX: [number, number, number] = [0.4, 0.77, -0.5];
/** the opened parcel on the table, a brick inside */
const parcel = () => (
  <group position={BOX}>
    <M g={boxG(0.42, 0.22, 0.32)} c="#c8945a" tex="paper" p={[0, 0.11, 0]} />
    <M g={boxG(0.42, 0.01, 0.16)} c="#b8844a" tex="paper" p={[0, 0.25, -0.22]} r={[-1.1, 0, 0]} />
    <M g={boxG(0.23, 0.075, 0.11)} c="#a8452e" tex="brick" p={[0, 0.2, 0]} />
  </group>
);
const brickShot: ShotDef = {
  at: "अंदर",
  mood: "golden",
  cam: aim([0.55, 1.2, -0.15], [0.4, 0.95, -0.5], 40, 0.5),
  beats: [["अंदर", "PUSH", { frac: 0.2 }], ["ईंट", "PUNCH", { frac: 0.15 }], ["ईंट", "SHAKE"]],
  focus: [0.4, 0.95, -0.5],
  blur: 2.6,
  minView: 0.3,
  tag: "अंदर… पुरानी ईंट!",
  scene: () => (
    <>
      <ChawlRoom lamp={1} />
      {parcel()}
    </>
  ),
};

export const EP14: Plan = {
  accent: ["ईंट", "नब्बे", "प्रतिशत", "छूट", "उल्टी", "कैश", "चार", "हज़ार", "अक्षर", "दस", "तीनों", "असली"],
  shots: [
    charShot({ at: "न्यू", mood: "golden", set: room, spec: PINKY, p: [0.3, 0, 0.15], yaw: -0.3, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [50, 90], armLFwd: 70, armR: [50, 90], armRFwd: 70 }, dist: 1.6, beats: [["न्यू", "PUSH", { frac: 0.12 }], ["पार्सल", "ORBIT_L", { deg: 14 }]], tag: "न्यू ईयर की रात", extra: parcel }),
    brickShot,
    phoneShot({ at: "एक#2", mood: "lamp", set: room, holder: { spec: PINKY, face: { eyes: "wide", mouth: "grin", brows: "raised" } }, screen: { theme: "dark", head: "Instagram · Sponsored", lines: [["BRANDED SHOES", 44], ["90% OFF", 84, "#ffd34a"], ["सिर्फ़ आज रात!", 40, "#ff8a8a"]] }, beats: [["एक#2", "PUSH", { frac: 0.12 }], ["नब्बे", "PUNCH", { frac: 0.12 }]], tag: "1 हफ़्ता पहले" }),
    phoneShot({ at: "वेबसाइट", mood: "lamp", set: room, screen: (c) => ({ theme: "light", head: "brandshoes-sale.shop", lines: [[`⏱ 02:14:${String(59 - Math.floor((c.t - c.start) * 3) % 60).padStart(2, "0")}`, 60, "#e8262e"], ["वही लोगो · वही रंग", 38]] }), beats: [["वेबसाइट", "PUSH", { frac: 0.12 }], ["उल्टी", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "सिर्फ़#2", mood: "lamp", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "open", mouth: "flat", brows: "raised" } }, screen: { theme: "light", head: "CHECKOUT", lines: [["Online Payment ✓", 42, "#1a8a3a"], ["Cash on Delivery ✗", 42, "#e8262e"]] }, beats: [["सिर्फ़#2", "PUSH", { frac: 0.12 }], ["कैश", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "दीदी#2", mood: "lamp", set: room, screen: { theme: "light", head: "UPI", box: { text: "₹4,000", sub: "भेजे गए", color: "#1a8a3a" } }, beats: [["दीदी#2", "PUNCH", { frac: 0.12 }]] }),
    phoneShot({ at: "फिर", mood: "night", set: () => <ChawlRoom lamp={0.4} />, holder: { spec: PINKY, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "dark", head: "ORDER #48213", lines: [["Tracking: —", 40], ["Email: —", 40], ["Customer Care: बंद", 40, "#ff8a8a"]] }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["बंद", "SHAKE"]] }),
    charShot({ at: "बंटी", mood: "lamp", set: room, spec: BUNTY, phone: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["बंटी", "ORBIT_R", { deg: 16 }], ["ध्यान", "PUSH", { frac: 0.12 }]], tag: "पता ध्यान से देखो" }),
    phoneShot({ at: "ब्रांड", mood: "lamp", set: room, screen: { theme: "light", head: "पता चेक करो", lines: [["brandshoes ✓ असली", 38, "#1a8a3a"], ["brnadshoes ✗ नक़ली", 38, "#e8262e"], ["बनी: सिर्फ़ 10 दिन पहले", 36, "#e8262e"]] }, beats: [["ब्रांड", "PUSH", { frac: 0.12 }], ["अक्षर", "PUNCH", { frac: 0.1 }], ["दस", "PUNCH", { frac: 0.1 }]] }),
    yadavShot({ at: "याद", guest: PINKY, tag: "बड़ी छूट + उल्टी गिनती + सिर्फ़ ऑनलाइन = रुको", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["उल्टी#2", "PUNCH", { frac: 0.08 }], ["तीनों", "ORBIT_R", { deg: 12 }]] }),
    phoneShot({ at: "ब्रांड#2", mood: "day", set: cell, screen: { theme: "green", head: "ब्रांड की असली वेबसाइट", lines: [["वहीं से ख़रीदो ✓", 52, "#6ae08a"]] }, beats: [["ब्रांड#2", "PUSH", { frac: 0.12 }], ["ख़रीदो", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
