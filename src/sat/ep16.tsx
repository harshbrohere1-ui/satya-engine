// #16 50-30-20 budget — anchored to film/public/vo/ep16_50_30_20.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { aim } from "../inkbeat/core/rig";
import { PINKY, SHARMA } from "./cast";
import type { Plan, ShotCtx, ShotDef } from "./Episode";
import type { ScreenSpec } from "./screens";
import { Bins, ChawlRoom, Jar } from "./sets";
import { charShot, passed, phoneShot, talk } from "./shots";
import type { Beats } from "./shots";

const PI = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const BP: [number, number, number] = [0.4, 0.77, -0.55];
/** the three boxes on the table, the lens close; `hot` = which box the voice is on */
const binShot = (at: string, hot: number, beats: Beats, o: { tag?: string; notes?: [string, string][]; from?: [number, number, number] } = {}): ShotDef => {
  const target: [number, number, number] = [BP[0] + (hot < 0 ? 0 : (hot - 1) * 0.34), BP[1] + 0.12, BP[2]];
  return {
    at,
    mood: "golden",
    cam: aim(o.from ?? [target[0] + 0.12, 1.12, -0.05], target, 40, 0.5),
    beats,
    focus: target,
    blur: 2.4,
    minView: hot < 0 ? 0.55 : 0.32,
    tag: o.tag,
    notes: o.notes,
    scene: (c: ShotCtx) => (
      <>
        <ChawlRoom lamp={1} />
        <Bins p={BP} hot={hot} />
        <Character3D {...SHARMA} position={[0.5, 0, -1.45]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} pose={{ armR: [70, 30], armRFwd: 60, armL: [12, 20] }} />
      </>
    ),
  };
};
const salary = (c: ShotCtx): ScreenSpec => (passed(c, ["बीस"]) ? { theme: "red", head: "20 तारीख़", lines: [["बैलेंस", 40]], box: { text: "₹0", sub: "फिर से उधार?" } } : { theme: "green", head: "5 तारीख़ · SALARY ✓", box: { text: "₹25,000", color: "#1a8a3a" } });

export const EP16: Plan = {
  accent: ["पचास", "तीस", "बीस", "प्रतिशत", "ज़रूरतें", "इच्छाएँ", "बचत", "साठ", "उधार", "बजट", "रास्ता"],
  shots: [
    phoneShot({ at: "महीने", mood: "lamp", set: room, holder: { spec: PINKY, face: { eyes: "open", mouth: "smile", brows: "raised" } }, screen: salary, beats: [["महीने", "MACRO", { frac: 0.2, dur: 0.5 }], ["बीस", "PUNCH", { frac: 0.1 }], ["उधार", "SHAKE"]] }),
    charShot({ at: "पिंकी", mood: "lamp", set: room, spec: PINKY, call: true, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["पिंकी", "PUSH", { frac: 0.12 }]], tag: "फिर से उधार…" }),
    charShot({ at: "पैसा", mood: "lamp", set: room, spec: PINKY, face: { eyes: "wide", mouth: "o", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 40, armR: [60, 90], armRFwd: 40 }, side: -25, beats: [["पैसा", "ORBIT_L", { deg: 16 }]], tag: "पैसा कहाँ जाता है?" }),
    binShot("तब", -1, [["तब", "PUSH", { frac: 0.12 }], ["पचास", "PUNCH", { frac: 0.06 }], ["तीस", "PUNCH", { frac: 0.06 }], ["बीस#2", "PUNCH", { frac: 0.06 }]], { tag: "50 · 30 · 20", from: [0.55, 1.4, 0.35] }),
    binShot("पहला", 0, [["पहला", "PUSH", { frac: 0.15 }], ["ज़रूरतें", "PUNCH", { frac: 0.08 }]], { notes: [["किराया", "किराया · राशन · बिजली · बस"]] }),
    binShot("दूसरा", 1, [["दूसरा", "PUSH", { frac: 0.15 }], ["इच्छाएँ", "PUNCH", { frac: 0.08 }]], { notes: [["बाहर", "बाहर खाना · कपड़े · फ़िल्में"]] }),
    binShot("तीसरा", 2, [["तीसरा", "PUSH", { frac: 0.15 }], ["बचत", "PUNCH", { frac: 0.08 }], ["सबसे", "PUNCH", { frac: 0.08 }]], { tag: "सबसे पहले अलग!" }),
    phoneShot({ at: "पिंकी#2", mood: "lamp", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: { theme: "red", head: "मेरा पहला महीना", lines: [["ज़रूरतें 30%", 40], ["इच्छाएँ 60% !", 58, "#ffd34a"], ["बचत 10%", 40]] }, beats: [["पिंकी#2", "PUSH", { frac: 0.12 }], ["साठ", "PUNCH", { frac: 0.12 }], ["साठ", "SHAKE"]] }),
    charShot({ at: "तीन#2", mood: "golden", set: room, spec: PINKY, face: { eyes: "squint", mouth: "grin", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.8, beats: [["तीन#2", "PULL", { frac: -0.12, dur: 0.8 }], ["पहली", "PUNCH", { frac: 0.1 }]], tag: "उधार बंद · पहली बार बचत", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="बचत" fill={0.6} s={1.2} /> }),
    charShot({ at: "याद", mood: "golden", set: room, spec: SHARMA, face: (c) => ({ eyes: "open", mouth: talk(c.t, "smile"), brows: "raised" }), pose: (c) => ({ armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50, armL: [12, 20] }), beats: [["याद", "PUSH", { frac: 0.14 }], ["रास्ता", "PUNCH", { frac: 0.1 }]], tag: "बजट = पैसे को रास्ता" }),
  ],
};
void PI;
