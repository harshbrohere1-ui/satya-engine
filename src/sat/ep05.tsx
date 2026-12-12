// #05 Digital arrest — shot plan anchored to film/public/vo/ep05_digital_arrest.words.json
import React from "react";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import { Label } from "../inkbeat/core/kit";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { BUNTY, SHARMA, YADAV } from "./cast";
import type { Plan } from "./Episode";
import type { ScreenKind } from "./screens";
import { ChawlRoom, CyberCell, FakeStation, Phone3D } from "./sets";

const PI = Math.PI;
const FAKECOP = { ...YADAV, look: { ...YADAV.look, skin: "#b77a52", beard: false, face: { nose: "hook" as const, brow: 1.6, eyeColor: "#1a1010" }, seed: 131 } };
const talk = (t: number) => (Math.sin(t * 26) + Math.sin(t * 17) > 0.2 ? "open" : "flat");
const SP: V3 = [0, 0, -1.2];
const sh = headOf(SP, SHARMA.height, SHARMA.build);
const PHONE: V3 = [0.05, 1.2, -0.65];
const fc = headOf([0, 0, -1.6], FAKECOP.height, FAKECOP.build);
const yh = headOf([0, 0, -1.3], YADAV.height, YADAV.build);
const insert = (screen: ScreenKind, state: number, p: V3, yaw = 0) => <Phone3D p={p} r={[-0.12, yaw, 0]} screen={screen} state={state} light={1.2} />;
const insertCam = (p: V3, yaw = 0, d = 0.3) => aim([p[0] + Math.sin(yaw) * d + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * d], p, 38, 0.47);
/** Sharma stiff in front of the phone on a stand (screen faces him) */
const Room18: React.FC<{ t: number; face: React.ComponentProps<typeof Character3D>["face"]; bunty?: number; red?: number }> = ({ t, face, bunty = -1, red = 0 }) => (
  <>
    <ChawlRoom lamp={0.25} red={red} />
    <group position={PHONE}>
      <Phone3D p={[0, 0, 0]} r={[0, PI, 0]} screen="vcall" state={0} light={2.2} lightColor="#ffe8c0" />
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.42, 8]} />
        <meshToonMaterial color="#1a1a22" />
      </mesh>
    </group>
    <Label text="18 घंटे" p={[-0.9, 1.75, -2.1]} w={0.36} h={0.2} fg="#e8262e" bg="#f4ead6" font={0.6} />
    <Character3D {...SHARMA} position={SP} yaw={0} t={t} face={face} pose={{ armL: [6, 10], armR: [6, 10], headNod: 4 }} />
    {bunty >= 0 ? <Character3D {...BUNTY} position={[1.6 - bunty * 1.0, 0, -0.6 - bunty * 0.3]} yaw={-PI / 2 + 0.3} t={t} face={{ eyes: "wide", mouth: bunty > 0.9 ? "yell" : "o", brows: "angry" }} pose={bunty < 0.9 ? { walk: t * 10 } : { armR: [80, 20], armRFwd: 60, armL: [20, 30] }} /> : null}
  </>
);

export const EP05: Plan = {
  accent: ["अठारह", "घंटे", "क्राइम", "ड्रग्स", "डिजिटल", "अरेस्ट", "जेल", "लाख", "बंटी", "क़ानून", "उन्नीस", "सौ", "तीस", "पुलिस"],
  shots: [
    {
      at: "अठारह",
      mood: "night",
      cam: aim([0.45, 1.5, 0.4], sh, 40, 0.38),
      beats: [["अठारह", "PUSH", { frac: 0.2, dur: 0.8 }], ["बंद", "ORBIT_L", { deg: 12 }]],
      focus: sh,
      blur: 2.0,
      lightAt: sh,
      tag: "18 घंटे क़ैद",
      scene: (c) => <Room18 t={c.t} face={{ eyes: "wide", mouth: "flat", brows: "worried", sweat: true }} />,
    },
    {
      at: "कैमरे",
      mood: "night",
      cam: aim([0.05, 1.27, -0.95], PHONE, 40, 0.47),
      beats: [["कैमरे", "PUSH", { frac: 0.15 }], ["हिले", "PUNCH", { frac: 0.08 }]],
      focus: PHONE,
      blur: 2.4,
      scene: (c) => <Room18 t={c.t} face={{ eyes: "wide", mouth: "flat", brows: "worried" }} />,
    },
    {
      at: "ये",
      mood: "night",
      cam: insertCam([0.2, 1.25, 0.6]),
      beats: [["ये", "PUSH", { frac: 0.12 }], ["कॉल", "PUNCH", { frac: 0.1 }], ["क्राइम", "PUNCH", { frac: 0.1 }]],
      focus: [0.2, 1.25, 0.6],
      blur: 3.0,
      tag: "एक कॉल से शुरू",
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("crime", 0, [0.2, 1.25, 0.6])}
        </>
      ),
    },
    {
      at: "आपके",
      mood: "dusk",
      cam: aim([0.5, 1.55, 0.2], fc, 42, 0.4),
      beats: [["आपके", "PUSH", { frac: 0.15 }], ["पार्सल", "ORBIT_R", { deg: 12 }]],
      focus: fc,
      blur: 2.0,
      lightAt: fc,
      scene: (c) => (
        <>
          <FakeStation />
          <Character3D {...FAKECOP} position={[0, 0, -1.6]} yaw={0.1} t={c.t} face={{ eyes: "squint", mouth: talk(c.t), brows: "angry" }} pose={{ armR: [150, 150], armRFwd: 30, armL: [14, 30], headTilt: 8 }} hold="phone" faceCamera={c.cam.pos} faceCameraAmount={0.2} />
        </>
      ),
    },
    {
      at: "ड्रग्स",
      mood: "night",
      cam: insertCam([0.2, 1.25, 0.6]),
      beats: [["ड्रग्स", "PUNCH", { frac: 0.15 }], ["ड्रग्स", "SHAKE"]],
      focus: [0.2, 1.25, 0.6],
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={0.3} red={0.6} />
          {insert("parcel", 0, [0.2, 1.25, 0.6])}
        </>
      ),
    },
    {
      at: "फिर",
      mood: "night",
      cam: insertCam([0.2, 1.25, 0.6], 0.15),
      beats: [["फिर", "PUSH", { frac: 0.15 }], ["वीडियो", "PUNCH", { frac: 0.08 }]],
      focus: [0.2, 1.25, 0.6],
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={0.3} />
          {insert("vcall", 0, [0.2, 1.25, 0.6], 0.15)}
        </>
      ),
    },
    {
      at: "वर्दी",
      mood: "dusk",
      cam: aim([1.4, 1.7, 1.2], [0, 1.2, -1.4], 50, 0.42),
      beats: [["वर्दी", "ORBIT_L", { deg: 22, dur: 1.2 }], ["पुलिस", "PUSH", { frac: 0.12 }], ["मुहर", "PUNCH", { frac: 0.1 }]],
      focus: fc,
      blur: 1.4,
      lightAt: fc,
      tag: "वर्दी · स्टेशन · मुहर",
      scene: (c) => (
        <>
          <FakeStation />
          <Character3D {...FAKECOP} position={[0, 0, -1.6]} yaw={0.1} t={c.t} face={{ eyes: "squint", mouth: "smirk", brows: "angry" }} pose={{ armL: [14, 30], armR: [30, 70], armRFwd: 60 }} faceCamera={c.cam.pos} faceCameraAmount={0.2} />
        </>
      ),
    },
    {
      at: "आप",
      mood: "dusk",
      cam: aim([-0.3, 1.6, 0.0], fc, 38, 0.4),
      beats: [["आप", "PUSH", { frac: 0.18 }], ["अरेस्ट", "PUNCH", { frac: 0.12 }], ["अरेस्ट", "SHAKE"]],
      focus: fc,
      blur: 2.4,
      lightAt: fc,
      tag: "DIGITAL ARREST?!",
      scene: (c) => (
        <>
          <FakeStation />
          <Character3D {...FAKECOP} position={[0, 0, -1.6]} yaw={0.1} t={c.t} face={{ eyes: "angry", mouth: talk(c.t) === "open" ? "yell" : "flat", brows: "angry" }} pose={{ armL: [14, 30], armR: [80, 20], armRFwd: 70 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "कैमरा",
      mood: "night",
      cam: aim([0.35, 1.55, -0.2], sh, 40, 0.4),
      beats: [["कैमरा", "PUSH", { frac: 0.15 }], ["जेल", "PUNCH", { frac: 0.12 }], ["जेल", "SHAKE"]],
      focus: sh,
      blur: 2.2,
      lightAt: sh,
      notes: [["जेल", "कैमरा बंद = सीधे जेल?!"]],
      scene: (c) => <Room18 t={c.t} face={{ eyes: "wide", mouth: "o", brows: "worried", sweat: true }} />,
    },
    {
      at: "फिर#2",
      mood: "night",
      cam: insertCam([0.2, 1.25, 0.6]),
      beats: [["फिर#2", "PUSH", { frac: 0.12 }], ["लाख", "PUNCH", { frac: 0.15 }], ["भेजिए", "SHAKE"]],
      focus: [0.2, 1.25, 0.6],
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={0.3} red={0.5} />
          {insert("demand", 0, [0.2, 1.25, 0.6])}
        </>
      ),
    },
    {
      at: "तभी",
      mood: "lamp",
      cam: aim([1.2, 1.55, 1.0], [0.3, 1.2, -1.0], 50, 0.42),
      beats: [["तभी", "DOLLY_R", { side: 0.4 }], ["खटखटाया", "SHAKE"], ["पूरी", "PUSH", { frac: 0.15 }], ["काट", "PUNCH", { frac: 0.12 }]],
      focus: [0.4, 1.3, -1.0],
      blur: 1.4,
      lightAt: headOf([0.6, 0, -0.9], BUNTY.height, BUNTY.build),
      scene: (c) => <Room18 t={c.t} face={{ eyes: "wide", mouth: "o", brows: "raised", look: 0.6 }} bunty={Math.min(1, Math.max(0, (c.t - c.start) / 1.2))} />,
    },
    {
      at: "दिया",
      mood: "lamp",
      cam: insertCam([0.2, 1.25, 0.6]),
      beats: [["दिया", "PUNCH", { frac: 0.12 }]],
      focus: [0.2, 1.25, 0.6],
      blur: 3.0,
      scene: () => (
        <>
          <ChawlRoom lamp={1} />
          {insert("crime", 2, [0.2, 1.25, 0.6])}
        </>
      ),
    },
    {
      at: "साइबर",
      mood: "day",
      cam: aim([-0.6, 1.45, 1.5], yh, 46, 0.38),
      beats: [["साइबर", "PUSH", { frac: 0.14, dur: 0.8 }], ["कहा", "ORBIT_R", { deg: 12 }]],
      focus: yh,
      blur: 1.6,
      lightAt: yh,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[0, 0, -1.3]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} pose={{ armL: [12, 20], armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          <Character3D {...SHARMA} position={[0.75, 0, 0.6]} yaw={PI + 0.5} t={c.t} face={{ eyes: "open", mouth: "flat" }} pose={{ armL: [10, 20], armR: [10, 20] }} />
        </>
      ),
    },
    {
      at: "डिजिटल#2",
      mood: "day",
      cam: insertCam([0.1, 1.3, 0.2]),
      beats: [["डिजिटल#2", "PUSH", { frac: 0.12 }], ["क़ानून", "PUNCH", { frac: 0.15 }], ["नहीं", "SHAKE"]],
      focus: [0.1, 1.3, 0.2],
      blur: 3.0,
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          {insert("nolaw", 0, [0.1, 1.3, 0.2])}
        </>
      ),
    },
    {
      at: "याद",
      mood: "day",
      cam: aim([0.6, 1.5, 1.2], yh, 44, 0.38),
      beats: [["याद", "PUSH", { frac: 0.15 }], ["गिरफ़्तार", "PUNCH", { frac: 0.08 }], ["माँगती", "ORBIT_L", { deg: 12 }]],
      focus: yh,
      blur: 1.8,
      lightAt: yh,
      tag: "पुलिस कभी वीडियो कॉल पर गिरफ़्तार नहीं करती",
      scene: (c) => (
        <>
          <CyberCell t={c.t} />
          <Character3D {...YADAV} position={[0, 0, -1.3]} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "angry" }} pose={{ armL: [12, 20], armR: [90, 30], armRFwd: 40 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
        </>
      ),
    },
    {
      at: "ऐसा",
      mood: "day",
      cam: aim([0.55, 1.65, 0.4], [0, 1.85, -2.4], 46, 0.42),
      minView: 1.6,
      beats: [["ऐसा", "PUSH", { frac: 0.15 }], ["तीस", "PUNCH", { frac: 0.12 }]],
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
