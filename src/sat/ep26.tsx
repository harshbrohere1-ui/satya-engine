// #26 Rent advance for a flat never seen — anchored to film/public/vo/ep26_rent_deposit.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { aim } from "../inkbeat/core/rig";
import { MUMMY, PANDEY, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import type { ScreenSpec } from "./screens";
import { Bag, CallDen, ChawlRoom, CyberCell, DoorGallery } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const chat = (lines: [string, number, string?][]): ScreenSpec => ({ theme: "chat", head: "मालिक (आर्मी)", lines });
/** Ravi with his bag at the flat door; the family who really lives there opens it */
const doorShot: ShotDef = {
  at: "रवि",
  mood: "day",
  cam: aim([1.25, 1.5, 1.2], [0, 1.25, -1.0], 44, 0.4),
  beats: [["रवि", "PUSH", { frac: 0.12, dur: 0.7 }], ["परिवार", "ORBIT_L", { deg: 14 }], ["दस", "PUNCH", { frac: 0.1 }]],
  focus: [0, 1.4, -0.9],
  blur: 1.6,
  minView: 1.5,
  tag: "नया शहर · नया फ़्लैट?",
  scene: (c) => (
    <>
      <DoorGallery locked={false} label="फ़्लैट 204" />
      <Character3D {...RAVI} position={[0.35, 0, -0.35]} yaw={PI - 0.3} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "raised" }} pose={{ armL: [20, 30], armR: [12, 30] }} />
      <Bag p={[0.75, 0, -0.25]} c="#3d5fbf" text="सामान" />
      <Character3D {...PANDEY} position={[-0.2, 0, -1.1]} yaw={0.3} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "raised" }} pose={{ armL: [12, 30], armR: [30, 40] }} />
      <Character3D {...MUMMY} position={[-0.65, 0, -1.2]} yaw={0.4} t={c.t + 1} face={{ eyes: "open", mouth: "o", brows: "raised" }} />
    </>
  ),
};

export const EP26: Plan = {
  accent: ["दस", "साल", "सस्ता", "आर्मी", "एडवांस", "आज", "बीस", "हज़ार", "इंटरनेट", "बंद", "ख़ुद", "जल्दी"],
  shots: [
    doorShot,
    phoneShot({ at: "दो", mood: "golden", set: room, holder: { spec: RAVI, face: { eyes: "squint", mouth: "grin", brows: "raised" } }, screen: { theme: "light", head: "2BHK · स्टेशन के पास", lines: [["₹9,000/महीना", 54, "#1a8a3a"], ["[शानदार फ़ोटो ×12]", 34], ["मालिक: वेरिफ़ाइड?", 32, "#e8262e"]] }, beats: [["दो", "PUSH", { frac: 0.12 }], ["सस्ता", "PUNCH", { frac: 0.1 }]], tag: "2 हफ़्ते पहले" }),
    charShot({ at: "मालिक", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smirk", brows: "raised" }, beats: [["मालिक", "PUSH", { frac: 0.12 }], ["आर्मी", "PUNCH", { frac: 0.1 }]], tag: "\"मैं आर्मी में हूँ\"", notes: [["चाबी", "\"चाबी कूरियर कर दूँगा\""]] }),
    phoneShot({ at: "बहुत", mood: "golden", set: room, screen: chat([["बहुत लोग लाइन में हैं", 42], ["आज ही भेजना होगा ⏰", 44, "#e8262e"]]), beats: [["बहुत", "PUSH", { frac: 0.12 }], ["आज", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    phoneShot({ at: "रवि#2", mood: "golden", set: room, holder: { spec: RAVI, side: -1, face: { eyes: "open", mouth: "flat", brows: "raised" } }, screen: { theme: "light", head: "UPI · भेजे गए", box: { text: "₹20,000", sub: "2 महीने एडवांस", color: "#1a8a3a" } }, beats: [["रवि#2", "PUSH", { frac: 0.12 }], ["बीस", "PUNCH", { frac: 0.12 }]], tag: "फ़्लैट देखे बिना" }),
    phoneShot({ at: "वो", mood: "day", set: cell, screen: { theme: "red", head: "वो फ़ोटो किसकी?", lines: [["किसी और का फ़्लैट", 42], ["इंटरनेट से उठाई", 42, "#ffd34a"]], stamp: "चोरी की फ़ोटो" }, beats: [["वो", "PUSH", { frac: 0.12 }], ["इंटरनेट", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "मालिक#2", mood: "day", set: () => <DoorGallery locked={false} label="फ़्लैट 204" />, holder: { spec: RAVI, p: [0.35, 0, -0.2], yaw: PI - 0.3, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "dark", head: "मालिक (आर्मी)", box: { text: "नंबर बंद ✗", color: "#e8262e" } }, beats: [["मालिक#2", "PUSH", { frac: 0.12 }], ["बंद", "SHAKE"]] }),
    yadavShot({ at: "याद", guest: RAVI, tag: "फ़्लैट ख़ुद देखो, फिर एडवांस", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ख़ुद", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "जल्दी", mood: "day", set: cell, screen: { theme: "red", head: "ठगों का पसंदीदा वाक्य", lines: [["\"जल्दी करो,", 46], ["बहुत लोग लाइन में हैं\"", 42]], stamp: "रुको!" }, beats: [["जल्दी", "PUSH", { frac: 0.12 }], ["पसंदीदा", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
