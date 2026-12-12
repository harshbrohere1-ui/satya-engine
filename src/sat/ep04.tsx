// #04 UPI collect request — shot plan anchored to film/public/vo/ep04_upi_collect.words.json
import React from "react";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import { holdInFront } from "../inkbeat/core/ik";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { BUNTY, MUNNI, YADAV } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenKind } from "./screens";
import { ChawlRoom, CyberCell, Phone3D } from "./sets";

type Face = React.ComponentProps<typeof Character3D>["face"];
const bh = (p: V3) => headOf(p, BUNTY.height, BUNTY.build);
const talk = (t: number) => (Math.sin(t * 26) + Math.sin(t * 17) > 0.2 ? "open" : "flat");
const BuntyPhone: React.FC<{ p: V3; yaw: number; t: number; face: Face; glow?: number }> = ({ p, yaw, t, face, glow = 3 }) => {
  const h = holdInFront({ position: p, yaw, height: BUNTY.height, side: "R", forward: 0.22, up: 0.5, out: 0.05, build: BUNTY.build });
  return (
    <>
      <Character3D {...BUNTY} position={p} yaw={yaw} t={t} face={face} pose={{ ...h.pose, headNod: 8 }} hold="phone" />
      <pointLight position={[h.hand[0] + Math.sin(yaw) * 0.1, h.hand[1] + 0.05, h.hand[2] + Math.cos(yaw) * 0.1]} color="#9ab8ff" intensity={glow} distance={1.6} decay={2} />
    </>
  );
};
const insert = (screen: ScreenKind, state: number, p: V3, yaw = 0) => <Phone3D p={p} r={[-0.12, yaw, 0]} screen={screen} state={state} light={1.2} />;
const insertCam = (p: V3, yaw = 0, d = 0.3) => aim([p[0] + Math.sin(yaw) * d + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * d], p, 38, 0.47);
/** a finger coming in to tap the screen (skin capsule), `u` 0 = away, 1 = touching */
const Finger: React.FC<{ p: V3; u: number }> = ({ p, u }) => (
  <mesh position={[p[0] + 0.02, p[1] - 0.03 - (1 - u) * 0.06, p[2] + 0.03 + (1 - u) * 0.12]} rotation={[1.1, 0, 0.3]}>
    <capsuleGeometry args={[0.009, 0.07, 6, 12]} />
    <meshToonMaterial color="#c98a62" />
  </mesh>
);
const BP: V3 = [0, 0, 0.2];
const IP: V3 = [0.2, 1.25, 0.6];
const u01 = (v: number) => Math.min(1, Math.max(0, v));
const _p = (c: ShotCtx) => c;
void _p;

export const EP04: Plan = {
  accent: ["UPI", "पिन", "आठ", "हज़ार", "PAY", "RECEIVE", "कलेक्ट", "भैया", "QR", "उन्नीस", "सौ", "तीस", "गया"],
  shots: [
    {
      at: "बंटी",
      mood: "lamp",
      cam: insertCam(IP),
      beats: [["बंटी", "MACRO", { frac: 0.25, dur: 0.5 }], ["आख़िरी", "PUSH", { frac: 0.1 }], ["थी", "SHAKE"]],
      focus: IP,
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("upi", 1, IP)}
          <Finger p={IP} u={u01((c.t - 0.3) / 1.6)} />
        </>
      ),
    },
    {
      at: "और",
      mood: "lamp",
      cam: aim([0.3, 1.5, 1.4], bh(BP), 40, 0.4),
      beats: [["और", "PUSH", { frac: 0.18 }], ["आठ", "PUNCH", { frac: 0.1 }], ["जाने", "ORBIT_L", { deg: 14 }]],
      focus: bh(BP),
      blur: 2.2,
      lightAt: bh(BP),
      tag: "₹8,000",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <BuntyPhone p={BP} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "grin", brows: "raised" }} />
        </>
      ),
    },
    {
      at: "दो",
      mood: "golden",
      cam: aim([1.0, 1.55, 2.1], bh(BP), 44, 0.4),
      beats: [["दो", "PULL", { frac: -0.15, dur: 0.8 }], ["पुराना", "PUSH", { frac: 0.2 }]],
      focus: bh(BP),
      blur: 1.6,
      lightAt: bh(BP),
      tag: "2 दिन पहले",
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <BuntyPhone p={BP} yaw={0.3} t={c.t} face={{ eyes: "squint", mouth: "smile", brows: "raised" }} glow={1.5} />
        </>
      ),
    },
    {
      at: "ऑनलाइन",
      mood: "golden",
      cam: insertCam(IP, 0.15),
      beats: [["ऑनलाइन", "PUSH", { frac: 0.15 }], ["डाला", "PUNCH", { frac: 0.08 }]],
      focus: IP,
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("listing", 0, IP, 0.15)}
        </>
      ),
    },
    {
      at: "एक",
      mood: "golden",
      cam: insertCam(IP, -0.15),
      beats: [["एक", "PUSH", { frac: 0.12 }], ["पसंद", "PUNCH", { frac: 0.08 }], ["पेमेंट", "ORBIT_L", { deg: 12 }]],
      focus: IP,
      blur: 3.0,
      tag: "ख़रीदार का मैसेज",
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("chat", 0, IP, -0.15)}
        </>
      ),
    },
    {
      at: "फिर",
      mood: "lamp",
      cam: aim([-0.4, 1.55, 1.2], bh(BP), 40, 0.4),
      beats: [["फिर", "ORBIT_R", { deg: 18, dur: 1.0 }], ["रिक्वेस्ट", "PUSH", { frac: 0.15 }]],
      focus: bh(BP),
      blur: 2.2,
      lightAt: bh(BP),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <BuntyPhone p={BP} yaw={-0.1} t={c.t} face={{ eyes: "wide", mouth: "grin", brows: "raised" }} glow={4} />
        </>
      ),
    },
    {
      at: "आठ#2",
      mood: "lamp",
      cam: insertCam(IP),
      beats: [["आठ#2", "PUNCH", { frac: 0.12 }], ["पिन#2", "PUSH", { frac: 0.15 }]],
      focus: IP,
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("upi", 0, IP)}
        </>
      ),
    },
    {
      at: "बंटी#3",
      mood: "lamp",
      cam: aim([0.6, 1.5, 1.5], bh(BP), 42, 0.4),
      beats: [["बंटी#3", "ORBIT_L", { deg: 22, dur: 1.4 }], ["डालना", "PUSH", { frac: 0.15 }]],
      focus: bh(BP),
      blur: 2.0,
      lightAt: bh(BP),
      notes: [["सोचा", "\"पैसे आ रहे हैं… PIN तो डालना पड़ेगा?\""]],
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <BuntyPhone p={BP} yaw={0.2} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "raised", look: 0.4 }} />
        </>
      ),
    },
    {
      at: "तभी",
      mood: "lamp",
      cam: aim([1.3, 1.4, 2.0], [-0.2, 1.0, -0.2], 50, 0.42),
      beats: [["तभी", "DOLLY_L", { side: 0.6, dur: 1.0 }], ["चिल्लाई", "PUNCH", { frac: 0.15 }], ["चिल्लाई", "SHAKE"]],
      focus: [-0.3, 1.0, 0.0],
      blur: 1.4,
      lightAt: headOf([-0.6, 0, 0.3], MUNNI.height, MUNNI.build),
      scene: (c) => {
        const run = u01((c.t - c.start) / 1.0);
        const mp: V3 = [-1.6 + run * 1.0, 0, -0.4 + run * 0.7];
        return (
          <>
            <ChawlRoom lamp={1} />
            <BuntyPhone p={[0.3, 0, 0.1]} yaw={-0.4} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "neutral" }} />
            <Character3D {...MUNNI} position={mp} yaw={0.9} t={c.t} face={c.t > c.at("चिल्लाई") ? { eyes: "wide", mouth: "yell", brows: "angry" } : { eyes: "wide", mouth: "o", brows: "raised" }} pose={c.t > c.at("चिल्लाई") ? { armR: [130, 10], armRFwd: 40, armL: [20, 30] } : { walk: (c.t - c.start) * 12 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          </>
        );
      },
    },
    {
      at: "भैया",
      mood: "lamp",
      cam: insertCam(IP),
      beats: [["भैया", "PUNCH", { frac: 0.15 }], ["PAY", "PUSH", { frac: 0.15 }], ["नहीं", "SHAKE"]],
      focus: IP,
      blur: 3.0,
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          {insert("upi", c.t >= c.at("PAY") - 0.1 ? 2 : 0, IP)}
        </>
      ),
    },
    {
      at: "वो",
      mood: "night",
      cam: aim([0.25, 1.0, 1.4], bh(BP), 44, 0.36),
      beats: [["वो", "PUSH", { frac: 0.2, dur: 0.6 }], ["भेजने", "PUNCH", { frac: 0.1 }], ["नहीं#2", "SHAKE"]],
      focus: bh(BP),
      blur: 2.0,
      lightAt: bh(BP),
      tag: "COLLECT = पैसे जाएँगे",
      scene: (c) => (
        <>
          <ChawlRoom lamp={0.6} />
          <BuntyPhone p={BP} yaw={0.1} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} glow={4} />
        </>
      ),
    },
    {
      at: "याद",
      mood: "day",
      cam: aim([-0.6, 1.45, 1.5], headOf([0, 0, -1.3], YADAV.height, YADAV.build), 46, 0.38),
      beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }], ["QR", "ORBIT_R", { deg: 14 }]],
      focus: headOf([0, 0, -1.3], YADAV.height, YADAV.build),
      blur: 1.6,
      lightAt: headOf([0, 0, -1.3], YADAV.height, YADAV.build),
      tag: "पैसे लेने पर PIN नहीं",
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[0, 0, -1.3]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "angry" }} pose={{ armL: [12, 20], armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "पिन#5",
      mood: "day",
      cam: insertCam([0.1, 1.3, 0.2]),
      beats: [["पिन#5", "PUSH", { frac: 0.15 }], ["गया", "PUNCH", { frac: 0.15 }], ["गया", "SHAKE"]],
      focus: [0.1, 1.3, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          {insert("upi", 3, [0.1, 1.3, 0.2])}
        </>
      ),
    },
    {
      at: "शक",
      mood: "day",
      cam: aim([0.55, 1.65, 0.4], [0, 1.85, -2.4], 46, 0.42),
      minView: 1.6,
      beats: [["शक", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }]],
      focus: [0, 1.87, -2.4],
      blur: 1.2,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[-0.9, 0, -1.6]} yaw={0.9} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} pose={{ armL: [12, 20], armR: [110, 10], armRFwd: -30 }} />
        </>
      ),
    },
  ],
};
