// #50 Fake hotel booking — anchored to film/public/vo/ep50_fake_hotel.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { aim } from "../inkbeat/core/rig";
import { MUMMY, MUNNI, SHARMA } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import type { ScreenSpec } from "./screens";
import { Bag, ChawlRoom, CyberCell, EmptyPlot } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const family = (c: ShotCtx) => (
  <>
    <Character3D {...MUMMY} position={[-0.6, 0, 0.1]} yaw={PI + 0.3} t={c.t + 1} face={{ eyes: "wide", mouth: "o", brows: "worried" }} />
    <Character3D {...MUNNI} position={[0.55, 0, 0.25]} yaw={PI - 0.3} t={c.t + 2} face={{ eyes: "wide", mouth: "o", brows: "worried" }} />
    <Bag p={[-0.2, 0, 0.5]} c="#3d5fbf" text="सामान" />
    <Bag p={[0.9, 0, 0.5]} c="#c8452e" yaw={0.3} />
  </>
);
/** the family arrives with bags at the address: an empty plot */
const plotShot: ShotDef = {
  at: "पहाड़ों",
  mood: "dusk",
  sky: true,
  cam: aim([0.9, 1.45, 1.9], [0.2, 1.0, -1.6], 46, 0.4),
  beats: [["पहाड़ों", "PUSH", { frac: 0.12, dur: 0.8 }], ["परिवार", "ORBIT_L", { deg: 12 }], ["प्लॉट", "PUNCH", { frac: 0.1 }], ["प्लॉट", "SHAKE"]],
  focus: [0.2, 1.2, -1.2],
  blur: 1.2,
  minView: 1.6,
  scene: (c) => (
    <>
      <EmptyPlot />
      <Character3D {...SHARMA} position={[0.05, 0, -0.2]} yaw={PI} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried" }} pose={{ armL: [40, 70], armLFwd: 30, armR: [40, 70], armRFwd: 30 }} />
      {family(c)}
    </>
  ),
};
const booked = (c: ShotCtx): ScreenSpec => (passed(c, ["कन्फ़र्मेशन"]) ? { theme: "green", head: "स्नो व्यू होटल ❄ [लोगो]", box: { text: "BOOKING ✓", sub: "कन्फ़र्म · ₹12,000 प्राप्त", color: "#1a8a3a" } } : { theme: "light", head: "UPI · भेजे गए", box: { text: "₹12,000", sub: "पूरा एडवांस", color: "#1a8a3a" } });

export const EP50: Plan = {
  accent: ["बारह", "प्लॉट", "आधे", "एडवांस", "हज़ार", "इंटरनेट", "ठंडी", "भरोसेमंद", "असली", "सावधान"],
  shots: [
    plotShot,
    phoneShot({ at: "एक", mood: "golden", set: room, screen: { theme: "light", head: "Sponsored · स्नो व्यू होटल ❄", lines: [["बर्फ़ वाला व्यू 🏔", 40], ["50% OFF · आधे दाम", 46, "#e8262e"]] }, beats: [["एक", "PUSH", { frac: 0.12 }], ["आधे", "PUNCH", { frac: 0.1 }]], tag: "1 हफ़्ता पहले", yaw: 0.15 }),
    phoneShot({ at: "व्हाट्सऐप", mood: "golden", set: room, screen: { theme: "chat", head: "स्नो व्यू · रिसेप्शन", lines: [["जी सर 😊 कमरा उपलब्ध है", 36], ["फ़ैमिली रूम · 3 रात", 34]] }, beats: [["व्हाट्सऐप", "PUSH", { frac: 0.12 }], ["रिसेप्शन", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    phoneShot({ at: "बस", mood: "golden", set: room, screen: { theme: "chat", head: "स्नो व्यू · रिसेप्शन", lines: [["बस एक शर्त सर", 36], ["पूरा पैसा एडवांस", 44, "#e8262e"], ["ऑनलाइन ही", 36]] }, beats: [["बस", "PUSH", { frac: 0.12 }], ["एडवांस", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "शर्मा#2", mood: "golden", set: room, holder: { spec: SHARMA, face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: booked, beats: [["शर्मा#2", "PUSH", { frac: 0.1 }], ["बारह#2", "PUNCH", { frac: 0.08 }], ["कन्फ़र्मेशन", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "वो", mood: "day", set: cell, screen: { theme: "red", head: "स्नो व्यू होटल", lines: [["बस इंटरनेट पर", 44, "#ffd34a"], ["फ़ोटो: किसी और होटल की", 36]], stamp: "नक़ली" }, beats: [["वो", "PUSH", { frac: 0.12 }], ["इंटरनेट", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "ठंडी", mood: "night", sky: true, set: () => <EmptyPlot />, spec: SHARMA, face: { eyes: "half", mouth: "frown", brows: "worried" }, dist: 1.8, beats: [["ठंडी", "PUSH", { frac: 0.1, dur: 0.9 }], ["महँगे", "ORBIT_R", { deg: 10 }]], tag: "ठंडी रात · महँगा दूसरा होटल", extra: family }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "होटल: भरोसेमंद ऐप या असली वेबसाइट", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["असली", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "आधा", mood: "day", set: cell, screen: { theme: "red", head: "आधा दाम + पूरा एडवांस", box: { text: "सावधान ⚠" } }, beats: [["आधा", "PUSH", { frac: 0.12 }], ["सावधान", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
