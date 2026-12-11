// #02 Emergency fund — shot plan anchored to film/public/vo/ep02_emergency_fund.words.json
import React from "react";
import { CAST } from "../inkbeat/char/cast";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import { holdInFront } from "../inkbeat/core/ik";
import { Label } from "../inkbeat/core/kit";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { Street } from "../demo/Street";
import { CLERK, MAA, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenKind } from "./screens";
import { Bag, ChawlRoom, Counter, Jar, Note500, Phone3D, Plates, Table } from "./sets";

const PI = Math.PI;
const MUNNI = { ...CAST.kid, look: { ...CAST.kid.look, outfit: "apron" as const, hat: "none" as const, hair: "bob" as const, colors: { top: "#e86a9a", inner: "#ffd0e0", bottom: "#e86a9a", shoes: "#c8302a", accent: "#ffffff" } } };
const LALA = { height: 1.7, build: { torso: "barrel" as const, torsoWidth: 1.2, torsoDepth: 1.2 }, look: { skin: "#b77a52", outfit: "vest" as const, colors: { top: "#3a2a22", inner: "#efe6d2", bottom: "#efe6d2", shoes: "#2a1e18", accent: "#c99f4b" }, hair: "none" as const, hairColor: "#26232b", beard: true, mustache: true, face: { nose: "hook" as const, brow: 1.5 }, seed: 71 } };

type Face = React.ComponentProps<typeof Character3D>["face"];
const sh = (p: V3) => headOf(p, SHARMA.height, SHARMA.build);
const WithPhone: React.FC<{ p: V3; yaw: number; t: number; face: Face; glow?: number }> = ({ p, yaw, t, face, glow = 0 }) => {
  const h = holdInFront({ position: p, yaw, height: SHARMA.height, side: "R", forward: 0.22, up: 0.5, out: 0.05, build: SHARMA.build });
  return (
    <>
      <Character3D {...SHARMA} position={p} yaw={yaw} t={t} face={face} pose={{ ...h.pose, headNod: 8 }} hold="phone" />
      {glow > 0 ? <pointLight position={[h.hand[0] + Math.sin(yaw) * 0.1, h.hand[1] + 0.05, h.hand[2] + Math.cos(yaw) * 0.1]} color="#9ab8ff" intensity={glow} distance={1.6} decay={2} /> : null}
    </>
  );
};
const passed = (c: ShotCtx, a: string[]) => a.filter((x) => c.t >= c.at(x) - 0.05).length;
const insert = (screen: ScreenKind, state: number, p: V3, yaw = 0) => <Phone3D p={p} r={[-0.12, yaw, 0]} screen={screen} state={state} light={1.2} />;
const insertCam = (p: V3, yaw = 0, d = 0.3) => aim([p[0] + Math.sin(yaw) * d + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * d], p, 38, 0.47);
const CP: V3 = [0.15, 0, 0.8];
const RP: V3 = [0.2, 0, 0.3];
const PH: V3 = [0.2, 1.25, 0.6];

export const EP02: Plan = {
  accent: ["चालीस", "हज़ार", "बारह", "सौ", "पैंतीस", "ज़ीरो", "EMI", "बचत", "ब्याज", "सुरक्षा", "दस", "प्रतिशत", "छह", "इमरजेंसी"],
  shots: [
    {
      at: "रात",
      mood: "night",
      cam: aim([-0.4, 1.35, -0.35], sh(CP), 46, 0.4),
      beats: [["रात", "PUSH", { frac: 0.2, dur: 0.6 }], ["अस्पताल", "DOLLY_R", { side: 0.4 }]],
      focus: sh(CP),
      blur: 1.8,
      lightAt: sh(CP),
      tag: "रात 2 बजे",
      scene: (c) => (
        <>
          <Counter billText="₹40,000 जमा करें" />
          <Character3D {...SHARMA} position={CP} yaw={PI} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} pose={{ armL: [10, 20], armR: [24, 70], armRFwd: 40 }} faceCamera={c.cam.pos} faceCameraAmount={0.15} />
          <Character3D {...CLERK} position={[0.75, 0, -0.65]} yaw={-0.2} t={c.t} face={{ eyes: "half", mouth: "flat" }} pose={{ armL: [10, 10], armR: [30, 60], armRFwd: 50 }} />
        </>
      ),
    },
    {
      at: "चालीस",
      mood: "night",
      cam: aim([0.15, 1.42, 0.45], [0.1, 1.103, 0.12], 40, 0.5),
      beats: [["चालीस", "PUNCH", { frac: 0.2 }], ["जमा", "SHAKE"]],
      focus: [0.1, 1.103, 0.12],
      blur: 2.6,
      scene: () => <Counter billText="₹40,000 जमा करें" />,
    },
    {
      at: "शर्मा",
      mood: "night",
      cam: aim([0.6, 1.55, 1.9], sh(CP), 40, 0.4),
      beats: [["शर्मा", "PUSH", { frac: 0.15 }], ["थे", "ORBIT_L", { deg: 14 }]],
      focus: sh(CP),
      blur: 2.2,
      lightAt: sh(CP),
      scene: (c) => (
        <>
          <Counter billText="₹40,000 जमा करें" />
          <WithPhone p={CP} yaw={0.2} t={c.t} face={{ eyes: "wide", mouth: "frown", brows: "worried", sweat: true }} glow={4} />
        </>
      ),
    },
    {
      at: "सिर्फ़",
      mood: "night",
      cam: insertCam(PH),
      beats: [["सिर्फ़", "PUSH", { frac: 0.12 }], ["बारह", "PUNCH", { frac: 0.12 }], ["रुपये", "SHAKE"]],
      focus: PH,
      blur: 3.0,
      scene: () => (
        <>
          <Counter billText="₹40,000 जमा करें" />
          {insert("balance", 0, PH)}
        </>
      ),
    },
    {
      at: "कहानी",
      mood: "golden",
      cam: aim([0.9, 1.5, 2.0], sh(RP), 44, 0.4),
      beats: [["कहानी", "PULL", { frac: -0.15, dur: 0.8 }], ["सैलरी", "PUSH", { frac: 0.25 }]],
      focus: sh(RP),
      blur: 1.6,
      lightAt: sh(RP),
      tag: "3 महीने पहले",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <WithPhone p={RP} yaw={0.2} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} glow={2} />
        </>
      ),
    },
    {
      at: "पैंतीस",
      mood: "golden",
      cam: insertCam([0.2, 1.25, 0.2], 0.15),
      beats: [["पैंतीस", "PUNCH", { frac: 0.12 }], ["आख़िर", "PUSH", { frac: 0.15 }], ["ज़ीरो", "SHAKE"]],
      focus: [0.2, 1.25, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("balance", c.t >= c.at("आख़िर") ? 1 : 2, [0.2, 1.25, 0.2], 0.15)}
        </>
      ),
    },
    {
      at: "नया",
      mood: "golden",
      cam: aim([0.3, 1.5, 1.6], sh(RP), 42, 0.4),
      beats: [["नया", "ORBIT_R", { deg: 20, dur: 1.0 }], ["EMI", "PUNCH", { frac: 0.1 }]],
      focus: sh(RP),
      blur: 2.0,
      lightAt: sh(RP),
      tag: "नया फ़ोन · EMI",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <WithPhone p={RP} yaw={-0.1} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} glow={2} />
        </>
      ),
    },
    {
      at: "हर",
      mood: "dusk",
      sky: true,
      cam: aim([1.6, 1.5, -0.2], [0.3, 1.0, -3.0], 50, 0.42),
      beats: [["हर", "DOLLY_L", { side: 0.8, dur: 1.2 }], ["खाना", "PUSH", { frac: 0.12 }]],
      focus: [0.3, 1.1, -3.0],
      blur: 1.2,
      tag: "हर वीकेंड बाहर",
      scene: (c) => (
        <>
          <Street shopSign="होटल · HOTEL" lamp={1} />
          <Table p={[0.3, 0.16, -3.0]} w={1.2} d={0.8} c="#c8452e" />
          <Plates p={[0.3, 0.92, -3.0]} />
          <Character3D {...SHARMA} position={[0.3, 0.16, -3.75]} yaw={0} t={c.t} face={{ eyes: "squint", mouth: "grin", brows: "raised" }} pose={{ armL: [30, 80], armLFwd: 50, armR: [30, 80], armRFwd: 50, bob: Math.sin(c.t * 5) * 3 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "सेल",
      mood: "day",
      sky: true,
      cam: aim([-0.6, 0.9, 0.2], sh([0.4, 0.16, -2.6]), 50, 0.36),
      beats: [["सेल", "ORBIT_L", { deg: 22, dur: 1.0 }], ["शॉपिंग", "PUSH", { frac: 0.15 }]],
      focus: sh([0.4, 0.16, -2.6]),
      blur: 1.4,
      lightAt: sh([0.4, 0.16, -2.6]),
      tag: "SALE 50%",
      scene: (c) => (
        <>
          <Street shopSign="SALE 50% OFF" />
          <Character3D {...SHARMA} position={[0.4, 0.16, -2.6]} yaw={0.3} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} pose={{ armL: [14, 6], armR: [14, 6], walk: c.t * 6 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Bag p={[0.05, 0.3, -2.5]} c="#e8a030" yaw={0.3} text="SALE" />
          <Bag p={[0.8, 0.3, -2.75]} c="#3d5fbf" yaw={0.3} text="50%" />
        </>
      ),
    },
    {
      at: "बचत",
      mood: "lamp",
      cam: aim([0.55, 1.95, -1.45], [0.2, 1.72, -2.0], 40, 0.5),
      beats: [["बचत", "PUSH", { frac: 0.2 }], ["अगले", "ORBIT_R", { deg: 16 }]],
      focus: [0.2, 1.72, -2.0],
      blur: 2.2,
      tag: "बचत?",
      notes: [["अगले", "\"अगले महीने से…\""]],
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          <Jar p={[0.2, 1.62, -2.0]} label="बचत" />
        </>
      ),
    },
    {
      at: "फिर",
      mood: "night",
      cam: aim([-0.4, 1.7, 1.0], [-1.3, 0.75, -0.7], 46, 0.45),
      beats: [["फिर", "CRANE_DOWN", { up: 0.5, dur: 0.9 }], ["बुख़ार", "PUSH", { frac: 0.2 }]],
      focus: [-1.3, 0.75, -0.9],
      blur: 1.8,
      lightAt: sh([-0.6, 0, -0.4]),
      tag: "तेज़ बुख़ार",
      scene: (c) => (
        <>
          <ChawlRoom lamp={0.5} />
          <group position={[-1.3, 0.5, 0.05]} rotation={[-PI / 2 + 0.12, 0, 0]}>
            <Character3D {...MUNNI} position={[0, 0, 0]} yaw={0} t={c.t} face={{ eyes: "closed", mouth: "frown", brows: "worried", flush: 0.8, sweat: true }} pose={{ armL: [8, 10], armR: [8, 10] }} />
          </group>
          <Character3D {...SHARMA} position={[-0.6, 0, -0.4]} yaw={-PI / 2 - 0.4} t={c.t} face={{ eyes: "wide", mouth: "frown", brows: "worried" }} pose={{ armL: [20, 40], armR: [40, 60], armRFwd: 40, lean: 10 }} />
          <Character3D {...MAA} position={[-1.9, 0, -1.7]} yaw={0.6} t={c.t} face={{ eyes: "open", mouth: "frown", brows: "worried" }} pose={{ armL: [30, 90], armR: [30, 90], armLFwd: 60, armRFwd: 60 }} />
        </>
      ),
    },
    {
      at: "पैसे",
      mood: "night",
      cam: aim([0.2, 1.55, 1.3], sh([-0.2, 0, 0]), 40, 0.4),
      beats: [["पैसे", "PUSH", { frac: 0.15 }], ["थे#2", "SHAKE"]],
      focus: sh([-0.2, 0, 0]),
      blur: 2.4,
      lightAt: sh([-0.2, 0, 0]),
      scene: (c) => (
        <>
          <ChawlRoom lamp={0.5} />
          <WithPhone p={[-0.2, 0, 0]} yaw={0.1} t={c.t} face={{ eyes: "wide", mouth: "frown", brows: "worried", sweat: true }} glow={3} />
        </>
      ),
    },
    {
      at: "शर्मा#2",
      mood: "night",
      sky: true,
      cam: aim([2.2, 1.3, -0.6], [0.6, 1.4, -2.7], 46, 0.4),
      beats: [["शर्मा#2", "DOLLY_L", { side: 0.8, dur: 1.0 }], ["ब्याज", "PUNCH", { frac: 0.12 }]],
      focus: [0.6, 1.4, -2.7],
      blur: 1.4,
      tag: "भारी ब्याज",
      scene: (c) => (
        <>
          <Street shopSign="ब्याज पर पैसा" lamp={1} />
          <Character3D {...SHARMA} position={[0.0, 0.16, -2.6]} yaw={PI / 2 - 0.3} t={c.t} face={{ eyes: "half", mouth: "frown", brows: "worried" }} pose={{ armL: [10, 10], armR: [40, 50], armRFwd: 60, headNod: 10 }} />
          <Character3D {...LALA} position={[1.2, 0.16, -2.8]} yaw={-PI / 2 + 0.4} t={c.t} face={{ eyes: "squint", mouth: "smirk", brows: "angry" }} pose={{ armL: [10, 10], armR: [50, 40], armRFwd: 60 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Note500 p={[0.6, 1.12, -2.7]} yaw={0.2} tilt={0.3} />
          <Note500 p={[0.62, 1.125, -2.68]} yaw={0.5} tilt={0.3} />
        </>
      ),
    },
    {
      at: "जो",
      mood: "lamp",
      cam: aim([-0.5, 1.75, -1.2], [-0.9, 1.7, -2.1], 44, 0.45),
      beats: [["जो", "PUSH", { frac: 0.15 }], ["साल", "ORBIT_R", { deg: 16 }]],
      focus: [-0.9, 1.75, -2.1],
      blur: 1.6,
      scene: (c) => {
        const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        const k = Math.min(11, Math.max(0, Math.floor((c.t - c.start) * 7)));
        return (
          <>
            <ChawlRoom lamp={1} />
            <Label text={`${months[k]} · ब्याज ₹4,000`} p={[-0.9, 1.75, -2.09]} w={0.6} h={0.2} fg="#c8302a" bg="#f4ead6" font={0.5} />
          </>
        );
      },
      tag: "पूरे 1 साल",
    },
    {
      at: "उस",
      mood: "golden",
      cam: aim([0.3, 1.0, 1.4], sh([0, 0, 0]), 44, 0.36),
      beats: [["उस", "PUSH", { frac: 0.18, dur: 0.8 }], ["सुरक्षा", "PUNCH", { frac: 0.1 }]],
      focus: sh([0, 0, 0]),
      blur: 2.0,
      lightAt: sh([0, 0, 0]),
      tag: "बचत = सुरक्षा",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <Character3D {...SHARMA} position={[0, 0, 0]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "raised" }} pose={{ armL: [12, 60], armR: [12, 60], armLFwd: 30, armRFwd: 30, headTilt: -4 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "अब",
      mood: "golden",
      cam: insertCam([0.2, 1.25, 0.2]),
      beats: [["अब", "PUSH", { frac: 0.12 }], ["दस", "PUNCH", { frac: 0.12 }], ["ख़र्च", "ORBIT_L", { deg: 12 }]],
      focus: [0.2, 1.25, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("rule", passed(c, ["ख़र्च"]), [0.2, 1.25, 0.2])}
        </>
      ),
    },
    {
      at: "और#4",
      mood: "golden",
      cam: aim([0.62, 1.05, -0.2], [0.4, 0.9, -0.55], 42, 0.5),
      beats: [["और#4", "PUSH", { frac: 0.18 }], ["इमरजेंसी", "ORBIT_R", { deg: 20, dur: 1.0 }], ["फ़ंड", "PUNCH", { frac: 0.08 }]],
      focus: [0.4, 0.9, -0.55],
      blur: 2.4,
      tag: "3–6 महीने का ख़र्च",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <Jar p={[0.4, 0.77, -0.55]} label="इमरजेंसी फ़ंड" fill={Math.min(1, Math.max(0.1, (c.t - c.start) / 3))} s={1.2} />
          <Note500 p={[0.15, 0.768, -0.45]} yaw={0.4} />
          <Note500 p={[0.66, 0.768, -0.4]} yaw={-0.3} />
        </>
      ),
    },
    {
      at: "जिसे",
      mood: "golden",
      cam: aim([0.3, 1.45, 1.4], [-0.1, 1.25, 0], 46, 0.4),
      beats: [["जिसे", "PULL", { frac: -0.2, dur: 1.2 }], ["इमरजेंसी#2", "CRANE_UP", { up: 0.4, dur: 1.4 }]],
      focus: [-0.1, 1.25, 0],
      blur: 1.2,
      lightAt: sh([0.3, 0, 0]),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <Character3D {...SHARMA} position={[0.3, 0, 0]} yaw={-0.3} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "raised" }} pose={{ armL: [40, 40], armLFwd: 40, armR: [12, 20] }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Character3D {...MUNNI} position={[-0.35, 0, 0.1]} yaw={0.4} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} pose={{ armR: [120, 20], armL: [12, 20], bob: Math.sin(c.t * 4) * 4 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Jar p={[0.4, 0.77, -0.55]} label="इमरजेंसी फ़ंड" fill={0.9} s={1.2} />
        </>
      ),
    },
  ],
};
