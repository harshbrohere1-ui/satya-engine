// #03 KYC call (quiz) — shot plan anchored to film/public/vo/ep03_kyc_call.words.json
import React from "react";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import { holdInFront } from "../inkbeat/core/ik";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { Street } from "../demo/Street";
import { PINKY, SHARMA, YADAV } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenKind } from "./screens";
import { CallDen, ChawlRoom, Counter, CyberCell, Headset, Phone3D } from "./sets";

const PI = Math.PI;
const SCAMMER = { height: 1.74, build: { torso: "block" as const, torsoWidth: 1.0 }, look: { skin: "#d39a72", outfit: "sweater" as const, colors: { top: "#2b2d35", inner: "#3b3d46", bottom: "#26232b", shoes: "#1a1a1a", accent: "#3b3d46" }, hair: "crop" as const, hairColor: "#26232b", face: { nose: "hook" as const, brow: 1.4 }, seed: 81 } };
const MANAGER = { ...SHARMA, look: { ...SHARMA.look, hair: "crop" as const, hairColor: "#26232b", outfit: "jacket" as const, colors: { top: "#2f3a5a", inner: "#efe6d2", bottom: "#2f3a5a", shoes: "#1a1a1a", accent: "#c8302a" }, mustache: false, glasses: true, seed: 91 } };
type Face = React.ComponentProps<typeof Character3D>["face"];
const ph = (p: V3) => headOf(p, PINKY.height, PINKY.build);
const sc = (p: V3) => headOf(p, SCAMMER.height, SCAMMER.build);
const talk = (t: number) => (Math.sin(t * 26) + Math.sin(t * 17) > 0.2 ? "open" : "smirk");
/** Pinky with the phone at her ear (right hand up) */
const PinkyCall: React.FC<{ p: V3; yaw: number; t: number; face: Face; shake?: boolean }> = ({ p, yaw, t, face, shake }) => (
  <Character3D {...PINKY} position={p} yaw={yaw} t={t} face={face} pose={{ armR: [150 + (shake ? Math.sin(t * 11) * 3 : 0), 150], armRFwd: 30, armL: [14, 30], headTilt: 8 }} hold="phone" />
);
const PinkyPhone: React.FC<{ p: V3; yaw: number; t: number; face: Face }> = ({ p, yaw, t, face }) => {
  const h = holdInFront({ position: p, yaw, height: PINKY.height, side: "R", forward: 0.22, up: 0.5, out: 0.05, build: PINKY.build });
  return (
    <>
      <Character3D {...PINKY} position={p} yaw={yaw} t={t} face={face} pose={{ ...h.pose, headNod: 8 }} hold="phone" />
      <pointLight position={[h.hand[0] + Math.sin(yaw) * 0.1, h.hand[1] + 0.05, h.hand[2] + Math.cos(yaw) * 0.1]} color="#9ab8ff" intensity={3} distance={1.6} decay={2} />
    </>
  );
};
const passed = (c: ShotCtx, a: string[]) => a.filter((x) => c.t >= c.at(x) - 0.05).length;
const insert = (screen: ScreenKind, state: number, p: V3, yaw = 0) => <Phone3D p={p} r={[-0.12, yaw, 0]} screen={screen} state={state} light={1.2} />;
const insertCam = (p: V3, yaw = 0, d = 0.3) => aim([p[0] + Math.sin(yaw) * d + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * d], p, 38, 0.47);
const PP: V3 = [0, 0, 0.2];
const SP: V3 = [0, 0, -0.55];
const IP: V3 = [0.2, 1.25, 0.6];

const Scammer: React.FC<{ t: number; face: Face; cam: V3 }> = ({ t, face, cam }) => (
  <>
    <Character3D {...SCAMMER} position={SP} yaw={0} t={t} face={face} pose={{ armL: [30, 90], armLFwd: 60, armR: [40, 100], armRFwd: 50 }} faceCamera={cam} faceCameraAmount={0.2} />
    <Headset head={sc(SP)} yaw={0} s={SCAMMER.height / 1.7} />
  </>
);

export const EP03: Plan = {
  accent: ["बारह", "बंद", "OTP", "KYC", "शेयर", "A", "B", "कमेंट", "पिन", "कार्ड", "फ़्रॉड", "उन्नीस", "सौ", "तीस"],
  shots: [
    {
      at: "मैडम",
      mood: "lamp",
      cam: insertCam(IP),
      beats: [["मैडम", "MACRO", { frac: 0.25, dur: 0.5 }], ["अकाउंट", "ORBIT_L", { deg: 14 }]],
      focus: IP,
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("call", 0, IP)}
        </>
      ),
    },
    {
      at: "बारह",
      mood: "night",
      cam: aim([0.5, 1.5, 0.7], sc(SP), 40, 0.4),
      beats: [["बारह", "PUNCH", { frac: 0.18 }], ["बंद", "PUSH", { frac: 0.12 }], ["जाएगा", "SHAKE"]],
      focus: sc(SP),
      blur: 2.2,
      lightAt: sc(SP),
      tag: "रात 12 बजे बंद!",
      scene: (c) => (
        <>
          <CallDen />
          <Scammer t={c.t} face={{ eyes: "squint", mouth: talk(c.t), brows: "angry" }} cam={c.cam.pos} />
        </>
      ),
    },
    {
      at: "पिंकी",
      mood: "lamp",
      cam: aim([0.5, 1.5, 1.6], ph(PP), 40, 0.4),
      beats: [["पिंकी", "PUSH", { frac: 0.2, dur: 0.7 }], ["काँप", "SHAKE"]],
      focus: ph(PP),
      blur: 2.2,
      lightAt: ph(PP),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <PinkyCall p={PP} yaw={0.15} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} shake />
        </>
      ),
    },
    {
      at: "कॉलर",
      mood: "night",
      cam: aim([-1.6, 1.8, 1.4], [0, 1.1, -0.8], 50, 0.42),
      beats: [["कॉलर", "ORBIT_R", { deg: 26, dur: 1.4 }], ["बैंक#2", "PUSH", { frac: 0.15 }]],
      focus: sc(SP),
      blur: 1.4,
      tag: "आवाज़ बैंक जैसी",
      scene: (c) => (
        <>
          <CallDen />
          <Scammer t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} cam={c.cam.pos} />
        </>
      ),
    },
    {
      at: "उसे",
      mood: "lamp",
      cam: insertCam(IP, 0.15),
      beats: [["उसे", "PUSH", { frac: 0.12 }], ["चार", "PUNCH", { frac: 0.12 }]],
      focus: IP,
      blur: 3.0,
      tag: "नाम + आख़िरी 4 नंबर",
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("call", 1, IP, 0.15)}
        </>
      ),
    },
    {
      at: "बस",
      mood: "night",
      cam: aim([-0.35, 1.55, 0.6], sc(SP), 38, 0.4),
      beats: [["बस", "PUSH", { frac: 0.15 }], ["OTP", "PUNCH", { frac: 0.12 }]],
      focus: sc(SP),
      blur: 2.4,
      lightAt: sc(SP),
      scene: (c) => (
        <>
          <CallDen />
          <Scammer t={c.t} face={{ eyes: "squint", mouth: talk(c.t), brows: "angry" }} cam={c.cam.pos} />
        </>
      ),
    },
    {
      at: "OTP#2",
      mood: "lamp",
      cam: insertCam(IP, -0.15),
      beats: [["OTP#2", "PUNCH", { frac: 0.12 }], ["इसे", "PUSH", { frac: 0.18 }], ["शेयर", "PUNCH", { frac: 0.08 }]],
      focus: IP,
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("otp", passed(c, ["इसे"]), IP, -0.15)}
        </>
      ),
    },
    {
      at: "अब",
      mood: "lamp",
      cam: aim([0.2, 1.0, 1.5], ph(PP), 44, 0.36),
      beats: [["अब", "PUSH", { frac: 0.2, dur: 0.8 }], ["करते", "PUNCH", { frac: 0.08 }]],
      focus: ph(PP),
      blur: 2.0,
      lightAt: ph(PP),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <PinkyPhone p={PP} yaw={0.1} t={c.t} face={{ eyes: "wide", mouth: "flat", brows: "worried", look: 0.4 }} />
        </>
      ),
    },
    {
      at: "A",
      mood: "lamp",
      cam: aim([1.0, 1.6, 1.9], ph(PP), 44, 0.42),
      beats: [["A", "ORBIT_L", { deg: 20, dur: 1.2 }], ["B", "ORBIT_R", { deg: 30, dur: 1.2 }]],
      focus: ph(PP),
      blur: 1.6,
      lightAt: ph(PP),
      notes: [["A", "A) OTP बता दें?"], ["B", "B) फ़ोन काट दें?"]],
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <PinkyPhone p={PP} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "worried", look: c.t > c.at("B") ? 0.5 : -0.5 }} />
        </>
      ),
    },
    {
      at: "कमेंट",
      mood: "lamp",
      cam: aim([0.3, 1.5, 1.2], ph(PP), 40, 0.4),
      beats: [["कमेंट", "PUNCH", { frac: 0.15 }]],
      focus: ph(PP),
      blur: 2.2,
      lightAt: ph(PP),
      tag: "कमेंट करो: A या B?",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <PinkyPhone p={PP} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "o", brows: "raised" }} />
        </>
      ),
    },
    {
      at: "पिंकी#2",
      mood: "lamp",
      cam: insertCam(IP),
      beats: [["पिंकी#2", "PUSH", { frac: 0.12 }], ["काटा", "PUNCH", { frac: 0.15 }]],
      focus: IP,
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("call", c.t >= c.at("काटा") ? 2 : 1, IP)}
        </>
      ),
    },
    {
      at: "सीधे",
      mood: "day",
      sky: true,
      cam: (c) => {
        const x = -1.6 + (c.t - c.start) * 1.1;
        return aim([x - 1.2, 0.7, -0.6], [x + 0.6, 1.5, -3.4], 54, 0.38);
      },
      focus: (c) => [-1.6 + (c.t - c.start) * 1.1, 1.5, -3.2],
      blur: 1.0,
      scene: (c) => (
        <>
          <Street shopSign="BANK · बैंक" />
          <Character3D {...PINKY} position={[-1.6 + (c.t - c.start) * 1.1, 0.16, -3.2]} yaw={PI / 2 - 0.25} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "angry" }} pose={{ walk: (c.t - c.start) * 9 }} />
        </>
      ),
    },
    {
      at: "मैनेजर",
      mood: "day",
      cam: aim([-0.35, 1.45, -0.3], ph([0.15, 0, 0.8]), 46, 0.42),
      beats: [["मैनेजर", "DOLLY_R", { side: 0.35, dur: 1.0 }], ["दीदी#3", "PUSH", { frac: 0.15 }]],
      focus: ph([0.15, 0, 0.8]),
      blur: 1.8,
      lightAt: ph([0.15, 0, 0.8]),
      scene: (c) => (
        <>
          <Counter bill={false} sign="BANK · ग्राहक सेवा" notice="बैंक कभी OTP · PIN नहीं माँगता" />
          <Character3D {...PINKY} position={[0.15, 0, 0.8]} yaw={PI} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "worried" }} pose={{ armL: [10, 20], armR: [24, 70], armRFwd: 40 }} faceCamera={c.cam.pos} faceCameraAmount={0.2} />
          <Character3D {...MANAGER} position={[0.6, 0, -0.65]} yaw={-0.2} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} pose={{ armL: [10, 10], armR: [60, 40], armRFwd: 50 }} />
        </>
      ),
    },
    {
      at: "बैंक#4",
      mood: "day",
      cam: aim([0.9, 1.75, 0.2], [1.7, 1.7, -2.43], 44, 0.45),
      beats: [["बैंक#4", "PUSH", { frac: 0.2, dur: 0.6 }], ["पिन", "PUNCH", { frac: 0.08 }], ["कार्ड", "PUNCH", { frac: 0.08 }]],
      focus: [1.7, 1.7, -2.43],
      blur: 1.2,
      tag: "OTP · PIN · कार्ड नंबर ✗",
      scene: () => <Counter bill={false} sign="BANK · ग्राहक सेवा" notice="बैंक कभी OTP · PIN नहीं माँगता" />,
    },
    {
      at: "आपका#2",
      mood: "golden",
      cam: aim([0.3, 1.55, 1.3], ph(PP), 40, 0.4),
      beats: [["आपका#2", "PUSH", { frac: 0.15 }], ["ठीक", "ORBIT_L", { deg: 14 }]],
      focus: ph(PP),
      blur: 2.0,
      lightAt: ph(PP),
      scene: (c) => (
        <>
          <Counter bill={false} sign="BANK · ग्राहक सेवा" />
          <Character3D {...PINKY} position={PP} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} pose={{ armL: [30, 110], armLFwd: 70, armR: [30, 110], armRFwd: 70 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "याद",
      mood: "day",
      cam: insertCam([0.1, 1.3, 0.2]),
      beats: [["याद", "PUSH", { frac: 0.12 }], ["फ़्रॉड", "PUNCH", { frac: 0.15 }], ["फ़्रॉड", "SHAKE"]],
      focus: [0.1, 1.3, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          {insert("fraud", 0, [0.1, 1.3, 0.2])}
        </>
      ),
    },
    {
      at: "फ़ोन#5",
      mood: "day",
      cam: aim([0.55, 1.65, 0.4], [0, 1.85, -2.4], 46, 0.42),
      minView: 1.6,
      beats: [["फ़ोन#5", "PUSH", { frac: 0.15 }], ["उन्नीस", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }], ["रिपोर्ट", "PULL", { frac: -0.2, dur: 1.0 }]],
      focus: [0, 1.87, -2.4],
      blur: 1.2,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[-0.9, 0, -1.6]} yaw={0.9} t={c.t} face={{ eyes: "open", mouth: talk(c.t) === "open" ? "open" : "flat", brows: "raised" }} pose={{ armL: [12, 20], armR: [110, 10], armRFwd: -30 }} />
        </>
      ),
    },
  ],
};
