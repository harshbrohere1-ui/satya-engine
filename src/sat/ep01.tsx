// #01 Loan app — shot plan anchored to the ElevenLabs VO (film/public/vo/ep01_loan_app.words.json). See ep01_PLAN.md.
import React from "react";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import { holdInFront } from "../inkbeat/core/ik";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { Street } from "../demo/Street";
import { CLERK, MAA, PINKY, RAVI, SHARMA, YADAV } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { ChawlRoom, Corridor, Counter, CyberCell, Note500, Phone3D, Ward } from "./sets";
import type { ScreenKind } from "./screens";
import { Label } from "../inkbeat/core/kit";

const PI = Math.PI;
type Spec = typeof RAVI | typeof MAA | typeof YADAV | typeof PINKY | typeof SHARMA | typeof CLERK;
type Face = React.ComponentProps<typeof Character3D>["face"];

/** a character holding a phone in front of the chest, optional glow on the face */
const WithPhone: React.FC<{ spec: Spec; p: V3; yaw: number; t: number; face: Face; glow?: number; glowColor?: string; side?: "L" | "R"; up?: number }> = ({ spec, p, yaw, t, face, glow = 0, glowColor = "#8ab0ff", side = "R", up = 0.5 }) => {
  const h = holdInFront({ position: p, yaw, height: spec.height, side, forward: 0.22, up, out: 0.05, build: spec.build });
  return (
    <>
      <Character3D {...spec} position={p} yaw={yaw} t={t} face={face} pose={{ ...h.pose, headNod: 8 }} hold="phone" holdSide={side} />
      {glow > 0 ? <pointLight position={[h.hand[0] + Math.sin(yaw) * 0.1, h.hand[1] + 0.05, h.hand[2] + Math.cos(yaw) * 0.1]} color={glowColor} intensity={glow} distance={1.6} decay={2} /> : null}
    </>
  );
};

const talk = (t: number, on: boolean) => (on && Math.sin(t * 26) + Math.sin(t * 17) > 0.2 ? "open" : "flat");
/** a step function of the anchors: how many of them have been passed */
const passed = (c: ShotCtx, anchors: string[]) => anchors.filter((a) => c.t >= c.at(a) - 0.05).length;

// ---- shared placements
const TABLE_PHONE: V3 = [0.4, 0.766, -0.45];
const RAVI_ROOM: V3 = [0, 0, 0.2];
const raviHead = (p: V3) => headOf(p, RAVI.height, RAVI.build);
/** a phone insert: a phone held up in a set, the camera close on its screen, the set soft behind */
const insert = (screen: ScreenKind, state: number, p: V3, yaw = 0, light = 1.2): React.ReactNode => <Phone3D p={p} r={[-0.12, yaw, 0]} screen={screen} state={state} light={light} />;
const insertCam = (p: V3, yaw = 0, d = 0.3) => aim([p[0] + Math.sin(yaw) * d + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * d], p, 38, 0.47);
const tablePhoneCam = aim([0.43, 1.06, -0.18], TABLE_PHONE, 42, 0.45);

const MAA_FEET: V3 = [0, 0.66, 0.42];
const LANE = [-1.6, 0, 1.6];

export const EP01: Plan = {
  accent: ["फ़ोटो", "पाँच", "हज़ार", "बारह", "लोन", "allow", "फ़ीस", "उन्नीस", "सौ", "तीस", "साइबर", "सेल", "ग़ैरक़ानूनी", "कॉन्टैक्ट्स", "रुक"],
  shots: [
    // HOOK 0.0 — macro on the phone: Ravi's photo sent to 247 contacts
    {
      at: "रवि",
      mood: "night",
      cam: tablePhoneCam,
      beats: [["रवि", "MACRO", { frac: 0.28, dur: 0.5 }], ["फ़ोटो", "ORBIT_L", { deg: 14 }]],
      focus: TABLE_PHONE,
      blur: 2.6,
      scene: (c) => (
        <>
          <ChawlRoom lamp={0.15} />
          <Phone3D p={TABLE_PHONE} r={[-PI / 2, 0.1, 0]} screen="leak" state={c.t > 0.4 ? 1 : 0} light={1.5} lightColor="#ff6a6a" />
          <Note500 p={[0.66, 0.768, -0.35]} yaw={0.5} />
        </>
      ),
    },
    // 1.3 — relatives in the lane: phones light up one by one
    {
      at: "उसके",
      mood: "night",
      sky: true,
      cam: aim([-3.0, 1.45, 0.6], [-1.6, 1.35, -2.6], 46, 0.38),
      beats: [["उसके", "DOLLY_R", { side: 3.4, dur: 1.5 }], ["फ़ोन", "PUSH", { frac: 0.1 }]],
      focus: [0, 1.4, -2.6],
      blur: 1.2,
      notes: [["सारे", "रवि ने लोन लिया है ⚠"], ["फ़ोन", "रवि की फ़ोटो देखी?"]],
      scene: (c) => {
        const lit = [c.at("उसके", 0.15), c.at("रिश्तेदारों", 0.25), c.at("के")].map((x) => c.t >= x);
        const specs = [MAA, PINKY, SHARMA];
        return (
          <>
            <Street shopSign="किराना स्टोर" lamp={1} />
            {specs.map((sp, i) => (
              <WithPhone key={i} spec={sp} p={[LANE[i], 0.16, -2.6 - (i % 2) * 0.3]} yaw={0.15 - i * 0.15} t={c.t + i} face={lit[i] ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "open", mouth: "flat" }} glow={lit[i] ? 3 : 0} glowColor="#ff7a7a" />
            ))}
          </>
        );
      },
    },
    // 2.98 — crash push onto Ravi's face, phone glow from below
    {
      at: "पहुँच",
      mood: "night",
      cam: aim([0.35, 1.62, 1.25], raviHead(RAVI_ROOM), 42, 0.4),
      beats: [["पहुँच", "PUNCH", { frac: 0.35, dur: 0.25 }], ["पहुँच", "SHAKE"]],
      focus: raviHead(RAVI_ROOM),
      blur: 2.4,
      lightAt: raviHead(RAVI_ROOM),
      scene: (c) => (
        <>
          <ChawlRoom lamp={0.2} />
          <WithPhone spec={RAVI} p={RAVI_ROOM} yaw={0.1} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} glow={4} up={0.55} />
        </>
      ),
    },
    // 4.05 — "it all started with just 5,000": notes on the table
    {
      at: "और",
      mood: "lamp",
      cam: aim([0.78, 1.08, -0.15], [0.4, 0.77, -0.55], 44, 0.5),
      beats: [["और", "ORBIT_L", { deg: 28, dur: 1.2 }], ["पाँच", "PUSH", { frac: 0.22 }]],
      focus: [0.4, 0.77, -0.55],
      blur: 2.6,
      tag: "₹5,000",
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {Array.from({ length: 10 }, (_, i) => (
            <Note500 key={i} p={[0.2 + (i % 5) * 0.08, 0.768 + i * 0.0025, -0.65 + Math.floor(i / 5) * 0.12 + ((i * 37) % 5) * 0.01]} yaw={(i * 1.7) % 1.2} />
          ))}
        </>
      ),
    },
    // 6.97 — 7 days earlier: Maa in hospital
    {
      at: "सात",
      mood: "cold",
      cam: aim([0.9, 2.1, 1.9], [0.15, 1.0, -0.6], 44, 0.42),
      beats: [["सात", "CRANE_DOWN", { up: 0.6, dur: 1.0 }], ["अस्पताल", "PUSH", { frac: 0.18 }]],
      focus: [0.4, 1.3, -0.5],
      blur: 1.4,
      tag: "7 दिन पहले",
      lightAt: raviHead([0.85, 0, -0.4]),
      scene: (c) => (
        <>
          <Ward t={c.t} />
          <group position={MAA_FEET} rotation={[-PI / 2 + 0.3, 0, 0]}>
            <Character3D {...MAA} position={[0, 0, 0]} yaw={PI} t={c.t} face={{ eyes: "half", mouth: "flat", brows: "worried" }} pose={{ armL: [8, 20], armR: [8, 20] }} />
          </group>
          <group position={MAA_FEET} rotation={[-PI / 2 + 0.3, 0, 0]}>
            <mesh position={[0, 0.45, -0.1]}>
              <boxGeometry args={[0.7, 0.95, 0.22]} />
              <meshToonMaterial color="#7ab0c8" />
            </mesh>
          </group>
          <Character3D {...RAVI} position={[0.85, 0, -0.4]} yaw={-PI / 2 - 0.3} t={c.t} face={{ eyes: "open", mouth: "frown", brows: "worried", look: -0.3 }} pose={{ armL: [10, 30], armR: [12, 40], headNod: 12, lean: 4 }} faceCamera={c.cam.pos} faceCameraAmount={0.2} />
        </>
      ),
    },
    // 10.06 — billing counter: the bill
    {
      at: "तुरंत",
      mood: "cold",
      cam: aim([-0.35, 1.32, -0.3], [0.15, 1.35, 0.8], 46, 0.42),
      beats: [["तुरंत", "DOLLY_R", { side: 0.35, dur: 1.0 }], ["चाहिए", "PUSH", { frac: 0.15 }]],
      focus: raviHead([0.15, 0, 0.8]),
      blur: 1.8,
      lightAt: raviHead([0.15, 0, 0.8]),
      scene: (c) => (
        <>
          <Counter />
          <Character3D {...RAVI} position={[0.15, 0, 0.8]} yaw={PI} t={c.t} face={{ eyes: "wide", mouth: "frown", brows: "worried", look: 0.2 }} pose={{ armL: [10, 20], armR: [24, 70], armRFwd: 40, headNod: 6 }} faceCamera={c.cam.pos} faceCameraAmount={0.15} />
          <Character3D {...CLERK} position={[0.75, 0, -0.65]} yaw={-0.2} t={c.t} face={{ eyes: "half", mouth: "flat" }} pose={{ armL: [10, 10], armR: [30, 60], armRFwd: 50 }} />
        </>
      ),
    },
    // 11.56 — night corridor, the phone lights his face
    {
      at: "रात",
      mood: "night",
      cam: aim([-0.9, 1.5, 1.4], raviHead([0.2, 0, -0.6]), 44, 0.4),
      beats: [["रात", "ORBIT_R", { deg: 16, dur: 0.9 }], ["चमका", "PUSH", { frac: 0.3, dur: 0.45 }]],
      focus: raviHead([0.2, 0, -0.6]),
      blur: 2.0,
      lightAt: raviHead([0.2, 0, -0.6]),
      scene: (c) => (
        <>
          <Corridor />
          <WithPhone spec={RAVI} p={[0.2, 0, -0.6]} yaw={0.2} t={c.t} face={c.t > c.at("चमका") ? { eyes: "wide", mouth: "o", brows: "raised" } : { eyes: "half", mouth: "frown", brows: "worried" }} glow={c.t > c.at("चमका") ? 5 : 1.5} />
        </>
      ),
    },
    // 13.61 — insert: the SMS ad
    {
      at: "बिना",
      mood: "night",
      cam: insertCam([0.2, 1.25, -0.3]),
      beats: [["बिना", "PUSH", { frac: 0.12 }], ["पाँच#2", "PUNCH", { frac: 0.1 }], ["लोन", "PUNCH", { frac: 0.1 }]],
      focus: [0.2, 1.25, -0.3],
      blur: 3.0,
      scene: (c) => (
        <>
          <Corridor />
          {insert("sms", c.t > c.at("लोन") ? 1 : 0, [0.2, 1.25, -0.3])}
        </>
      ),
    },
    // 15.86 — Ravi downloads (hopeful)
    {
      at: "रवि#3",
      mood: "night",
      cam: aim([0.6, 1.55, 0.7], raviHead([0.2, 0, -0.6]), 40, 0.4),
      beats: [["रवि#3", "ORBIT_L", { deg: 20, dur: 1.4 }], ["डाउनलोड", "PUSH", { frac: 0.12 }]],
      focus: raviHead([0.2, 0, -0.6]),
      blur: 2.4,
      lightAt: raviHead([0.2, 0, -0.6]),
      scene: (c) => (
        <>
          <Corridor />
          <WithPhone spec={RAVI} p={[0.2, 0, -0.6]} yaw={0.3} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "raised" }} glow={4} />
        </>
      ),
    },
    // 18.49 — ALLOW × 3
    {
      at: "allow",
      mood: "night",
      cam: insertCam([0.2, 1.25, -0.3], 0.15),
      beats: [["allow", "PUNCH", { frac: 0.12 }], ["कॉन्टैक्ट्स", "PUNCH", { frac: 0.1 }], ["गैलरी", "PUNCH", { frac: 0.1 }], ["सब#3", "SHAKE"]],
      focus: [0.2, 1.25, -0.3],
      blur: 3.0,
      tag: "बिना पढ़े ALLOW",
      scene: (c) => (
        <>
          <Corridor />
          {insert("allow", passed(c, ["allow", "कॉन्टैक्ट्स", "गैलरी"]), [0.2, 1.25, -0.3], 0.15)}
        </>
      ),
    },
    // 21.29 — money arrives: ₹3,500 credited
    {
      at: "पैसे#2",
      mood: "night",
      cam: insertCam([0.2, 1.25, -0.3], -0.15),
      beats: [["पैसे#2", "PUSH", { frac: 0.14 }], ["नहीं", "ORBIT_R", { deg: 12 }]],
      focus: [0.2, 1.25, -0.3],
      blur: 3.0,
      scene: () => (
        <>
          <Corridor />
          {insert("credit", 0, [0.2, 1.25, -0.3], -0.15)}
        </>
      ),
    },
    // 23.31 — Ravi frowns: only 3,500
    {
      at: "सिर्फ़#2",
      mood: "night",
      cam: aim([-0.45, 1.6, 0.6], raviHead([0.2, 0, -0.6]), 38, 0.4),
      beats: [["सिर्फ़#2", "PUSH", { frac: 0.2 }], ["तीन", "PUNCH", { frac: 0.08 }]],
      focus: raviHead([0.2, 0, -0.6]),
      blur: 2.4,
      lightAt: raviHead([0.2, 0, -0.6]),
      scene: (c) => (
        <>
          <Corridor />
          <WithPhone spec={RAVI} p={[0.2, 0, -0.6]} yaw={-0.2} t={c.t} face={{ eyes: "squint", mouth: "frown", brows: "angry" }} glow={4} />
        </>
      ),
    },
    // 24.75 — the fee
    {
      at: "बाक़ी",
      mood: "night",
      cam: insertCam([0.2, 1.25, -0.3]),
      beats: [["बाक़ी", "PUNCH", { frac: 0.12 }], ["कट", "SHAKE"]],
      focus: [0.2, 1.25, -0.3],
      blur: 3.0,
      scene: () => (
        <>
          <Corridor />
          {insert("fee", 0, [0.2, 1.25, -0.3])}
        </>
      ),
    },
    // 26.62 — day 7: the phone buzzes on the table, red light
    {
      at: "सातवें",
      mood: "night",
      cam: aim([1.2, 2.2, 1.0], TABLE_PHONE, 48, 0.5),
      beats: [["सातवें", "CRANE_DOWN", { up: 0.7, dur: 0.9 }], ["बजा", "PUSH", { frac: 0.35, dur: 0.4 }], ["बजा", "SHAKE"]],
      focus: TABLE_PHONE,
      blur: 1.6,
      scene: (c) => {
        const buzz = c.t > c.at("बजा") - 0.1 ? Math.sin(c.t * 60) * 0.004 : 0;
        return (
          <>
            <ChawlRoom lamp={0} red={1} />
            <Phone3D p={[TABLE_PHONE[0] + buzz, TABLE_PHONE[1], TABLE_PHONE[2]]} r={[-PI / 2, 0.1 + buzz * 5, 0]} screen="threat" state={0} light={2} lightColor="#ff4a4a" />
            <Character3D {...RAVI} position={[-1.2, 0, -0.3]} yaw={0.7} t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} pose={{ armL: [20, 40], armR: [20, 40] }} />
          </>
        );
      },
    },
    // 28.35 — the threat
    {
      at: "बारह",
      mood: "night",
      cam: aim([0.42, 1.02, -0.22], TABLE_PHONE, 40, 0.45),
      beats: [["बारह", "PUSH", { frac: 0.15 }], ["वरना", "ORBIT_R", { deg: 14 }], ["फ़ोटो#2", "PUNCH", { frac: 0.14 }], ["फ़ोटो#2", "SHAKE"]],
      focus: TABLE_PHONE,
      blur: 2.6,
      scene: (c) => (
        <>
          <ChawlRoom lamp={0} red={1} />
          <Phone3D p={TABLE_PHONE} r={[-PI / 2, 0.1, 0]} screen="threat" state={passed(c, ["वरना", "फ़ोटो#2"])} light={2} lightColor="#ff4a4a" />
        </>
      ),
    },
    // 31.47 — Ravi is not afraid
    {
      at: "रवि#4",
      mood: "dusk",
      cam: aim([0.25, 0.95, 1.4], raviHead(RAVI_ROOM), 44, 0.36),
      beats: [["रवि#4", "PUSH", { frac: 0.2, dur: 0.8 }], ["नहीं#2", "PUNCH", { frac: 0.08 }]],
      focus: raviHead(RAVI_ROOM),
      blur: 2.0,
      lightAt: raviHead(RAVI_ROOM),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <Character3D {...RAVI} position={RAVI_ROOM} yaw={0.15} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "angry" }} pose={{ armL: [12, 60], armR: [12, 60], armLFwd: 30, armRFwd: 30, headTilt: -3 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    // 32.52 — he walks to the cyber cell (day street, low tracking)
    {
      at: "वो",
      mood: "day",
      sky: true,
      cam: (c) => {
        const x = -1.6 + (c.t - c.start) * 1.1;
        return aim([x - 1.2, 0.7, -0.6], [x + 0.6, 1.5, -3.4], 54, 0.38);
      },
      beats: [["पहुँचा", "PUSH", { frac: 0.12 }]],
      focus: (c) => [-1.6 + (c.t - c.start) * 1.1, 1.6, -3.2],
      blur: 1.0,
      scene: (c) => {
        const x = -1.6 + (c.t - c.start) * 1.1;
        return (
          <>
            <Street shopSign="CYBER CELL · 1930" />
            <Character3D {...RAVI} position={[x, 0.16, -3.2]} yaw={PI / 2 - 0.25} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "angry" }} pose={{ walk: (c.t - c.start) * 9 }} />
          </>
        );
      },
    },
    // 34.17 — Inspector Yadav: "remember"
    {
      at: "याद",
      mood: "day",
      cam: aim([-0.6, 1.45, 1.5], headOf([0, 0, -1.3], YADAV.height, YADAV.build), 46, 0.38),
      beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ग़ैरक़ानूनी", "PUNCH", { frac: 0.08 }], ["ग़ैरक़ानूनी", "ORBIT_R", { deg: 12 }]],
      focus: headOf([0, 0, -1.3], YADAV.height, YADAV.build),
      blur: 1.6,
      lightAt: headOf([0, 0, -1.3], YADAV.height, YADAV.build),
      tag: "ग़ैरक़ानूनी ऐप",
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[0, 0, -1.3]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t, true), brows: "angry" }} pose={{ armL: [12, 20], armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Character3D {...RAVI} position={[0.75, 0, 0.6]} yaw={PI + 0.5} t={c.t} face={{ eyes: "open", mouth: "flat" }} pose={{ armL: [10, 20], armR: [10, 20] }} />
        </>
      ),
    },
    // 36.88 — screenshots on the desk
    {
      at: "स्क्रीनशॉट",
      mood: "day",
      cam: aim([0.12, 1.08, -0.05], [0.1, 0.766, -0.38], 42, 0.45),
      beats: [["स्क्रीनशॉट", "PUSH", { frac: 0.15 }], ["रखो#2", "ORBIT_L", { deg: 16 }]],
      focus: [0.1, 0.766, -0.38],
      blur: 2.6,
      tag: "SCREENSHOT रखो",
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Phone3D p={[0.1, 0.766, -0.38]} r={[-PI / 2, -0.2, 0]} screen="threat" state={2} light={1} />
          <Character3D {...YADAV} position={[0, 0, -1.3]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: "flat", brows: "neutral" }} pose={{ armL: [12, 20], armR: [30, 70], armRFwd: 60 }} />
        </>
      ),
    },
    // 38.21 — 1930 on the board
    {
      at: "उन्नीस",
      mood: "day",
      cam: aim([0.35, 1.75, -0.6], [0, 1.87, -2.4], 46, 0.45),
      beats: [["उन्नीस", "PUSH", { frac: 0.2, dur: 0.6 }], ["तीस", "PUNCH", { frac: 0.12 }], ["शिकायत", "DOLLY_L", { side: 0.3 }]],
      focus: [0, 1.87, -2.4],
      blur: 1.2,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[-0.9, 0, -1.6]} yaw={0.9} t={c.t} face={{ eyes: "open", mouth: talk(c.t, true), brows: "raised" }} pose={{ armL: [12, 20], armR: [110, 10], armRFwd: -30 }} />
        </>
      ),
    },
    // 40.21 — any loan app asking for contacts: STOP
    {
      at: "कोई",
      mood: "day",
      cam: insertCam([0.1, 1.3, 0.2]),
      beats: [["कोई", "PUSH", { frac: 0.15 }], ["माँगे", "PUNCH", { frac: 0.12 }], ["माँगे", "SHAKE"]],
      focus: [0.1, 1.3, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          {insert("stop", 0, [0.1, 1.3, 0.2])}
        </>
      ),
    },
    // 41.99 — "stop right there": Ravi and Maa, safe, golden light
    {
      at: "तो",
      mood: "golden",
      cam: aim([0.3, 1.5, 1.3], [-0.05, 1.35, 0.0], 44, 0.38),
      beats: [["तो", "PULL", { frac: -0.25, dur: 1.2 }], ["जाओ", "CRANE_UP", { up: 0.4, dur: 1.4 }]],
      focus: [-0.05, 1.35, 0.0],
      blur: 1.2,
      lightAt: raviHead([0.3, 0, 0]),
      scene: (c) => (
        <>
          <ChawlRoom lamp={1} />
          <WithPhone spec={RAVI} p={[0.3, 0, 0]} yaw={-0.2} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "raised" }} glow={1.5} glowColor="#8aff9a" />
          <Character3D {...MAA} position={[-0.45, 0, -0.1]} yaw={0.4} t={c.t} face={{ eyes: "open", mouth: "smile", brows: "raised" }} pose={{ armL: [10, 20], armR: [40, 60], armRFwd: 40 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Label text="APP DELETED ✓" p={[0.4, 2.15, -2.1]} w={1.6} h={0.32} fg="#ffffff" bg="#1a8a3a" font={0.6} />
        </>
      ),
    },
  ],
};
