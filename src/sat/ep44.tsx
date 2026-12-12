// #44 Lending to friends: three rules — anchored to film/public/vo/ep44_lending_friends.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { aim } from "../inkbeat/core/rig";
import { BUNTY, RAVI, SHARMA } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import { Bag, ChawlRoom, CyberCell, DoorGallery } from "./sets";
import { charShot, phoneShot, talk } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
/** the two friends pass in the chawl gallery and look away */
const passShot: ShotDef = {
  at: "पंद्रह",
  mood: "day",
  cam: aim([0.2, 1.5, 2.3], [0, 1.2, -0.3], 44, 0.4),
  beats: [["पंद्रह", "PUSH", { frac: 0.12, dur: 0.8 }], ["रास्ता", "ORBIT_L", { deg: 14 }], ["बीस", "PUNCH", { frac: 0.1 }]],
  focus: [0, 1.4, -0.2],
  blur: 1.4,
  minView: 1.6,
  scene: (c) => (
    <>
      <DoorGallery locked={false} label="चॉल · B विंग" />
      <Character3D {...RAVI} position={[-0.45 - (c.t - c.start) * 0.12, 0, 0.1]} yaw={-PI / 2 - 0.5} t={c.t} face={{ eyes: "half", mouth: "frown", brows: "angry" }} pose={{ walk: (c.t - c.start) * 2 }} />
      <Character3D {...BUNTY} position={[0.5 + (c.t - c.start) * 0.12, 0, -0.35]} yaw={PI / 2 + 0.5} t={c.t + 1} face={{ eyes: "half", mouth: "frown", brows: "worried" }} pose={{ walk: (c.t - c.start) * 2 }} />
    </>
  ),
};

export const EP44: Plan = {
  accent: ["पंद्रह", "बीस", "हज़ार", "पक्का", "छह", "चिढ़", "तीन", "नियम", "टूटे", "तारीख़", "तोहफ़ा", "कमेंट"],
  shots: [
    passShot,
    charShot({ at: "एक", mood: "golden", set: room, spec: BUNTY, face: { eyes: "open", mouth: "smile", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 60, armR: [60, 90], armRFwd: 60 }, beats: [["एक", "PUSH", { frac: 0.12 }], ["पक्का", "PUNCH", { frac: 0.1 }]], tag: "1 साल पहले", notes: [["यार", "\"बस 2 महीने, पक्का लौटा दूँगा\""]] }),
    phoneShot({ at: "रवि#2", mood: "golden", set: room, holder: { spec: RAVI, face: { eyes: "open", mouth: "smile", brows: "raised" } }, screen: { theme: "light", head: "UPI → बंटी", box: { text: "₹20,000", sub: "लिखा-पढ़ी? दोस्त है!", color: "#1a8a3a" } }, beats: [["रवि#2", "PUSH", { frac: 0.1 }], ["लिखा-पढ़ी", "ORBIT_L", { deg: 10 }]] }),
    phoneShot({ at: "दो#2", mood: "lamp", set: room, screen: { theme: "dark", head: "कैलेंडर", lines: [["2 महीने ✗", 44, "#ff8a8a"], ["6 महीने ✗", 44, "#ff8a8a"], ["बाक़ी: ₹20,000", 44, "#ffd34a"]] }, beats: [["दो#2", "PUSH", { frac: 0.12 }], ["छह", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "पूछने", mood: "lamp", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "frown", brows: "angry" }, side: -25, beats: [["पूछने", "PUSH", { frac: 0.12 }], ["चिढ़", "SHAKE"]], tag: "पूछो तो चिढ़ जाता 😤" }),
    charShot({ at: "न", mood: "dusk", set: () => <ChawlRoom lamp={0.5} />, spec: RAVI, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["न", "PUSH", { frac: 0.1, dur: 0.9 }], ["जलता", "ORBIT_R", { deg: 10 }]], tag: "न पूछो तो अंदर ही अंदर जलन" }),
    charShot({ at: "शर्मा", mood: "golden", set: room, spec: SHARMA, face: (c) => ({ eyes: "open", mouth: talk(c.t, "smile"), brows: "raised" }), pose: (c) => ({ armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50, armL: [12, 20] }), beats: [["शर्मा", "PUSH", { frac: 0.12 }], ["तीन", "PUNCH", { frac: 0.1 }]], tag: "उधार के 3 नियम" }),
    phoneShot({ at: "पहला", mood: "day", set: cell, screen: { theme: "green", head: "नियम 1", lines: [["उतना ही दो, जितना", 40], ["डूब जाए तो भी", 40], ["दोस्ती न टूटे", 46, "#6ae08a"]] }, beats: [["पहला", "PUSH", { frac: 0.12 }], ["टूटे", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "दूसरा", mood: "golden", set: room, spec: SHARMA, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: -20, beats: [["दूसरा", "PUSH", { frac: 0.12 }], ["तारीख़", "PUNCH", { frac: 0.1 }]], tag: "नियम 2: लौटाने की तारीख़ शुरू में तय" }),
    charShot({ at: "तीसरा", mood: "golden", set: room, spec: SHARMA, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armR: [60, 30], armRFwd: 70, armL: [12, 20] }, dist: 1.6, beats: [["तीसरा", "ORBIT_L", { deg: 12 }], ["तोहफ़ा", "PUNCH", { frac: 0.1 }]], tag: "नियम 3: कभी-कभी उधार नहीं, तोहफ़ा", extra: () => <Bag p={[0.5, 0, -0.2]} c="#c8452e" text="तोहफ़ा" /> }),
    charShot({ at: "आपने", mood: "golden", set: room, spec: RAVI, face: { eyes: "open", mouth: "smile", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, side: 5, beats: [["आपने", "PUSH", { frac: 0.15 }], ["कमेंट", "PUNCH", { frac: 0.1 }]], tag: "आपने उधार देकर दोस्त खोया? कमेंट करो 👇" }),
  ],
};
