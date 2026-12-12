// #18 Chit fund uncle runs away — anchored to film/public/vo/ep18_chit_fund.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import type { CharacterSpec } from "../inkbeat/char/Character3D";
import { aim } from "../inkbeat/core/rig";
import { MAA, MUNNI, PANDEY, PINKY, RAVI, SHARMA } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import { CyberCell, DoorGallery, Ledger, Note500 } from "./sets";
import { charShot, phoneShot, talk, yadavShot } from "./shots";
import type { Beats } from "./shots";

const gal = (locked: boolean) => () => <DoorGallery locked={locked} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
/** the whole chawl crowding the uncle's door */
const crowd = (c: ShotCtx, mood: "shock" | "happy") => {
  const f = mood === "shock" ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "squint", mouth: "grin", brows: "raised" };
  const people: [CharacterSpec, [number, number, number], number][] = [[RAVI, [-0.7, 0, -0.3], 0.5], [MAA, [0.6, 0, -0.4], -0.5], [PINKY, [-0.2, 0, 0.3], 0.2], [SHARMA, [0.9, 0, 0.4], -0.3], [MUNNI, [-1.1, 0, 0.5], 0.4]];
  return people.map(([sp, p, yaw], i) => <Character3D key={i} {...sp} position={p} yaw={PI_ + yaw} t={c.t + i} face={f as never} pose={mood === "shock" ? { armL: [40, 70], armLFwd: 30, armR: [40, 70], armRFwd: 30 } : { armL: [12, 30], armR: [12, 30] }} />);
};
const PI_ = Math.PI;
const doorShot = (at: string, beats: Beats, tag?: string): ShotDef => ({
  at,
  mood: "day",
  cam: aim([0.9, 1.55, 1.6], [0.1, 1.2, -1.2], 44, 0.4),
  beats,
  focus: [0.32, 0.95, -1.36],
  blur: 1.6,
  minView: 1.6,
  tag,
  scene: (c) => (
    <>
      <DoorGallery locked />
      {crowd(c, "shock")}
    </>
  ),
});
const lockClose: ShotDef = {
  at: "बड़ा",
  mood: "day",
  cam: aim([0.55, 1.05, -0.7], [0.32, 0.95, -1.36], 38, 0.5),
  beats: [["बड़ा", "PUSH", { frac: 0.2 }], ["ताला", "PUNCH", { frac: 0.15 }], ["ताला", "SHAKE"]],
  focus: [0.32, 0.95, -1.36],
  blur: 2.6,
  minView: 0.3,
  tag: "ताला!",
  scene: () => <DoorGallery locked />,
};
/** the uncle at a table writing in the fat register, notes beside it */
const ledgerScene = (c: ShotCtx, big = false) => (
  <>
    <DoorGallery locked={false} />
    <group position={[0, 0, -0.6]}>
      <mesh position={[0, 0.38, 0]}><boxGeometry args={[1.1, 0.76, 0.6]} /><meshStandardMaterial color="#6a4022" /></mesh>
    </group>
    <Ledger p={[0.05, 0.76, -0.55]} yaw={0.1} />
    {Array.from({ length: big ? 6 : 3 }, (_, i) => <Note500 key={i} p={[-0.35 + (i % 3) * 0.05, 0.77 + Math.floor(i / 3) * 0.01, -0.5 + i * 0.02]} yaw={i * 0.3} />)}
    <Character3D {...PANDEY} position={[0.05, 0, -1.15]} yaw={0} t={c.t} face={{ eyes: "squint", mouth: talk(c.t, "smile"), brows: "raised" }} pose={{ armR: [40, 60], armRFwd: 70, armL: [30, 40], armLFwd: 60, headNod: 10 }} />
  </>
);
const ledgerShot = (at: string, beats: Beats, o: { tag?: string; big?: boolean; v?: number } = {}): ShotDef => ({
  at,
  mood: "golden",
  cam: [aim([0.75, 1.35, 0.35], [0.05, 1.05, -0.8], 42, 0.42), aim([-0.8, 1.5, 0.5], [0.05, 1.15, -0.9], 40, 0.42)][o.v ?? 0],
  beats,
  focus: [0.05, 1.2, -1.0],
  blur: 2,
  lightAt: [0.05, 1.45, -1.1],
  tag: o.tag,
  scene: (c) => ledgerScene(c, o.big),
});

export const EP18: Plan = {
  accent: ["ताला", "दो", "साल", "कमेटी", "रजिस्टर", "दस", "हज़ार", "बोनस", "ग़ायब", "गारंटी", "रजिस्टर्ड", "भरोसे"],
  shots: [
    doorShot("सुबह-सुबह", [["सुबह-सुबह", "PUSH", { frac: 0.15, dur: 0.6 }], ["दरवाज़े", "ORBIT_R", { deg: 12 }]], "सुबह 7 बजे"),
    lockClose,
    ledgerShot("दो", [["दो", "PUSH", { frac: 0.12 }], ["कमेटी", "ORBIT_L", { deg: 12 }]], { tag: "2 साल पहले" }),
    ledgerShot("अंकल#2", [["अंकल#2", "PUSH", { frac: 0.12 }], ["रजिस्टर", "PUNCH", { frac: 0.1 }], ["पूरी", "ORBIT_R", { deg: 12 }]], { v: 1 }),
    charShot({ at: "पहले", mood: "golden", set: gal(false), spec: RAVI, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.7, beats: [["पहले", "ORBIT_L", { deg: 14 }], ["ख़ुश", "PUNCH", { frac: 0.1 }]], tag: "नंबर आया = ख़ुश" }),
    ledgerShot("फिर", [["फिर", "PUSH", { frac: 0.14 }], ["दस", "PUNCH", { frac: 0.1 }], ["बोनस", "PUNCH", { frac: 0.1 }]], { tag: "₹10,000 महीना + बोनस", big: true }),
    charShot({ at: "पूरी#2", mood: "night", set: () => <DoorGallery locked lamp={0.25} />, spec: MAA, face: { eyes: "wide", mouth: "o", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 40, armR: [60, 90], armRFwd: 40 }, beats: [["पूरी#2", "PUSH", { frac: 0.12 }], ["ग़ायब", "SHAKE"]], tag: "एक रात… अंकल ग़ायब" }),
    phoneShot({ at: "न", mood: "day", set: cell, screen: { theme: "red", head: "कमेटी के काग़ज़", lines: [["रजिस्ट्रेशन ✗", 46], ["काग़ज़ ✗", 46], ["गारंटी ✗", 46]], stamp: "सिर्फ़ भरोसा" }, beats: [["न", "PUSH", { frac: 0.12 }], ["गारंटी", "PUNCH", { frac: 0.1 }], ["साथ", "ORBIT_L", { deg: 10 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: MAA, tag: "चिट फ़ंड रजिस्टर्ड है? पहले देखो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["रजिस्टर्ड", "PUNCH", { frac: 0.08 }], ["भरोसे", "ORBIT_R", { deg: 12 }]] }),
  ],
};
