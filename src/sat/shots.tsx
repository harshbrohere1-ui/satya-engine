// Shot builders shared by every episode: phone inserts, character shots, the Yadav lesson, the 1930 board, a walk-up.
import React from "react";
import { Character3D, headOf } from "../inkbeat/char/Character3D";
import type { CharacterSpec } from "../inkbeat/char/Character3D";
import { holdInFront } from "../inkbeat/core/ik";
import type { BeatPrm } from "../inkbeat/core/rig";
import { aim } from "../inkbeat/core/rig";
import type { V3 } from "../inkbeat/types";
import { Street } from "../demo/Street";
import { YADAV } from "./cast";
import type { ShotCtx, ShotDef } from "./Episode";
import type { ScreenKind, ScreenSpec } from "./screens";
import { CyberCell, Phone3D } from "./sets";

const PI = Math.PI;
export type Face = React.ComponentProps<typeof Character3D>["face"];
export type Pose = React.ComponentProps<typeof Character3D>["pose"];
export type Beats = [string, string, BeatPrm?][];
export const talk = (t: number, closed: "flat" | "smirk" | "smile" = "flat") => (Math.sin(t * 26) + Math.sin(t * 17) > 0.2 ? "open" : closed);
export const passed = (c: ShotCtx, a: string[]) => a.filter((x) => c.t >= c.at(x) - 0.05).length;
export const headAt = (sp: CharacterSpec, p: V3) => headOf(p, sp.height, sp.build);

/** a character holding a phone in front of the chest, with the screen glow on the face */
export const WithPhone: React.FC<{ spec: CharacterSpec; p: V3; yaw: number; t: number; face: Face; glow?: number; glowColor?: string }> = ({ spec, p, yaw, t, face, glow = 1.4, glowColor = "#9ab8ff" }) => {
  const h = holdInFront({ position: p, yaw, height: spec.height, side: "R", forward: 0.22, up: 0.5, out: 0.05, build: spec.build });
  return (
    <>
      <Character3D {...spec} position={p} yaw={yaw} t={t} face={face} pose={{ ...h.pose, headNod: 8 }} hold="phone" holdSide="R" />
      {glow > 0 ? <pointLight position={[h.hand[0] + Math.sin(yaw) * 0.1, h.hand[1] + 0.05, h.hand[2] + Math.cos(yaw) * 0.1]} color={glowColor} intensity={glow} distance={1.6} decay={2} /> : null}
    </>
  );
};
/** a character with the phone at the ear */
export const OnCall: React.FC<{ spec: CharacterSpec; p: V3; yaw: number; t: number; face: Face; shake?: boolean }> = ({ spec, p, yaw, t, face, shake }) => (
  <Character3D {...spec} position={p} yaw={yaw} t={t} face={face} pose={{ armR: [150 + (shake ? Math.sin(t * 11) * 3 : 0), 150], armRFwd: 30, armL: [14, 30], headTilt: 8 }} hold="phone" />
);

const IP: V3 = [0.2, 1.25, 0.6];
type Screen = ScreenKind | ScreenSpec;
/** a phone insert: the phone held up in a set, the lens close on the screen, the set soft behind */
export type Holder = { spec: CharacterSpec; p?: V3; yaw?: number; face?: Face | ((c: ShotCtx) => Face); side?: 1 | -1 };
const screenNode = (sc: Screen, st: number, p: V3, r: V3) => (typeof sc === "string" ? <Phone3D p={p} r={r} screen={sc} state={st} light={1.0} /> : <Phone3D p={p} r={r} spec={sc} light={1.0} />);
/** the holder shows the phone to the viewer: phone big and sharp in the hand, the face soft above it.
 * (true over-the-shoulder kept putting the lens inside the head or behind the arm once the camera moved) */
const otsShot = (o: { at: string; set: (c: ShotCtx) => React.ReactNode; screen: Screen | ((c: ShotCtx) => Screen); state?: number | ((c: ShotCtx) => number); mood?: string; beats?: Beats; tag?: string; notes?: [string, string][]; holder: Holder; sky?: boolean }): ShotDef => {
  const hd = o.holder;
  const p = hd.p ?? [0, 0, 0.2];
  const yaw = hd.yaw ?? 0;
  const k = hd.side ?? 1;
  // hand insert: the phone in the hand fills the upper frame (readable, above the captions), the body soft behind it,
  // the head kept fully out of frame. (Over-the-shoulder clipped the head; framing face + phone made the phone tiny.)
  const h = holdInFront({ position: p, yaw, height: hd.spec.height, side: "R", forward: 0.3, up: 0.5, out: -0.1, build: hd.spec.build });
  const f: V3 = [Math.sin(yaw), 0, Math.cos(yaw)];
  const r: V3 = [Math.cos(yaw), 0, -Math.sin(yaw)];
  // the phone sits in front of the fist, the hand gripping its lower edge (not covering the screen)
  const ph: V3 = [h.hand[0] + f[0] * 0.05, h.hand[1] + 0.1, h.hand[2] + f[2] * 0.05];
  // lens a little above the phone looking down at it: the chin stays above the frame edge
  const from: V3 = [ph[0] + f[0] * 0.6 + r[0] * 0.04 * k, ph[1] + 0.08, ph[2] + f[2] * 0.6 + r[2] * 0.04 * k];
  const look: V3 = [ph[0], ph[1] - 0.025, ph[2]];
  return {
    at: o.at,
    mood: o.mood ?? "lamp",
    sky: o.sky,
    cam: { pos: from, look, fov: 34, roll: 0 },
    beats: o.beats ?? [[o.at, "PUSH", { frac: 0.08 }]],
    focus: ph,
    blur: 2.6,
    minView: 0.24,
    tag: o.tag,
    notes: o.notes,
    scene: (c) => {
      const sc = typeof o.screen === "function" ? o.screen(c) : o.screen;
      const st = typeof o.state === "function" ? o.state(c) : o.state ?? 0;
      return (
        <>
          {o.set(c)}
          <Character3D {...hd.spec} position={p} yaw={yaw} t={c.t} face={(typeof hd.face === "function" ? hd.face(c) : hd.face) ?? { eyes: "open", mouth: "flat", brows: "raised" }} pose={{ ...h.pose, headNod: 6 }} faceCamera={c.cam.pos} faceCameraAmount={0.25} />
          <group position={ph} rotation={[0, yaw, 0]}>
            {screenNode(sc, st, [0, 0, 0.012], [-0.06, 0, 0])}
          </group>
        </>
      );
    },
  };
};
export const phoneShot = (o: { at: string; set: (c: ShotCtx) => React.ReactNode; screen: Screen | ((c: ShotCtx) => Screen); state?: number | ((c: ShotCtx) => number); mood?: string; beats?: Beats; tag?: string; notes?: [string, string][]; yaw?: number; p?: V3; holder?: Holder; sky?: boolean }): ShotDef => {
  if (o.holder) return otsShot({ ...o, holder: o.holder });
  const p = o.p ?? IP;
  const yaw = o.yaw ?? 0;
  return {
    at: o.at,
    mood: o.mood ?? "lamp",
    sky: o.sky,
    cam: aim([p[0] + Math.sin(yaw) * 0.3 + 0.03, p[1] + 0.05, p[2] + Math.cos(yaw) * 0.3], p, 38, 0.47),
    beats: o.beats ?? [[o.at, "PUSH", { frac: 0.12 }]],
    focus: p,
    blur: 3.0,
    tag: o.tag,
    notes: o.notes,
    scene: (c) => {
      const sc = typeof o.screen === "function" ? o.screen(c) : o.screen;
      const st = typeof o.state === "function" ? o.state(c) : o.state ?? 0;
      return (
        <>
          {o.set(c)}
          {typeof sc === "string" ? <Phone3D p={p} r={[-0.12, yaw, 0]} screen={sc} state={st} light={1.2} /> : <Phone3D p={p} r={[-0.12, yaw, 0]} spec={sc} light={1.2} />}
        </>
      );
    },
  };
};

/** a character shot: the lens `dist` m from the head, `side` deg round from the face, `up` m above/below eye line */
export const charShot = (o: {
  at: string;
  set: (c: ShotCtx) => React.ReactNode;
  spec: CharacterSpec;
  p?: V3;
  yaw?: number;
  face: Face | ((c: ShotCtx) => Face);
  pose?: Pose | ((c: ShotCtx) => Pose);
  phone?: boolean;
  call?: boolean;
  glow?: number;
  glowColor?: string;
  mood?: string;
  dist?: number;
  side?: number;
  up?: number;
  fov?: number;
  beats?: Beats;
  tag?: string;
  notes?: [string, string][];
  extra?: (c: ShotCtx) => React.ReactNode;
  sky?: boolean;
}): ShotDef => {
  const p = o.p ?? [0, 0, 0.2];
  const yaw = o.yaw ?? 0.1;
  const h = headAt(o.spec, p);
  const a = yaw + ((o.side ?? 20) * PI) / 180;
  const d = o.dist ?? 1.3;
  const from: V3 = [h[0] + Math.sin(a) * d, h[1] + (o.up ?? -0.05), h[2] + Math.cos(a) * d];
  return {
    at: o.at,
    mood: o.mood ?? "lamp",
    sky: o.sky,
    cam: aim(from, h, o.fov ?? 40, 0.4),
    beats: o.beats ?? [[o.at, "PUSH", { frac: 0.12 }]],
    focus: h,
    blur: d > 2 ? 1.4 : 2.2,
    lightAt: h,
    tag: o.tag,
    notes: o.notes,
    scene: (c) => {
      const face = typeof o.face === "function" ? o.face(c) : o.face;
      const pose = typeof o.pose === "function" ? o.pose(c) : o.pose;
      return (
        <>
          {o.set(c)}
          {o.phone ? (
            <WithPhone spec={o.spec} p={p} yaw={yaw} t={c.t} face={face} glow={o.glow ?? 1.4} glowColor={o.glowColor} />
          ) : o.call ? (
            <OnCall spec={o.spec} p={p} yaw={yaw} t={c.t} face={face} shake />
          ) : (
            <Character3D {...o.spec} position={p} yaw={yaw} t={c.t} face={face} pose={pose ?? { armL: [12, 30], armR: [12, 30] }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
          )}
          {o.extra ? o.extra(c) : null}
        </>
      );
    },
  };
};

const YP: V3 = [0, 0, -1.3];
const yh = headAt(YADAV, YP);
/** Inspector Yadav at his desk, talking (the lesson) */
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
/** three setups so the lesson never looks the same twice in a row: low 3/4, over the guest's shoulder, high wide */
const YCAMS = [aim([-0.6, 1.45, 1.5], yh, 46, 0.38), aim([0.55, 2.05, 1.3], yh, 40, 0.36), aim([-1.3, 1.1, 1.0], yh, 44, 0.34)];
export const yadavShot = (o: { at: string; beats?: Beats; tag?: string; guest?: CharacterSpec; close?: boolean; notes?: [string, string][]; v?: number }): ShotDef => ({
  at: o.at,
  mood: "day",
  cam: o.close ? aim([0.6, 1.5, 0.2], yh, 40, 0.38) : YCAMS[(o.v ?? hash(o.at + (o.tag ?? ""))) % 3],
  beats: o.beats ?? [[o.at, "PUSH", { frac: 0.14, dur: 0.8 }]],
  focus: yh,
  blur: 1.6,
  lightAt: yh,
  tag: o.tag,
  notes: o.notes,
  scene: (c) => (
    <>
      <CyberCell t={c.t} />
      <Character3D {...YADAV} position={YP} yaw={0.1} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "angry" }} pose={{ armL: [12, 20], armR: [70 + Math.sin(c.t * 2) * 8, 40], armRFwd: 50 }} faceCamera={c.cam.pos} faceCameraAmount={0.3} />
      {o.guest ? <Character3D {...o.guest} position={[1.05, 0, 0.55]} yaw={PI + 0.6} t={c.t} face={{ eyes: "open", mouth: "flat" }} pose={{ armL: [10, 20], armR: [10, 20] }} /> : null}
    </>
  ),
});

/** the 1930 / cybercrime.gov.in board, Yadav pointing */
export const boardShot = (o: { at: string; beats?: Beats }): ShotDef => ({
  at: o.at,
  mood: "day",
  cam: aim([0.55, 1.65, 0.4], [0, 1.85, -2.4], 46, 0.42),
  beats: o.beats ?? [[o.at, "PUSH", { frac: 0.1 }]],
  focus: [0, 1.87, -2.4],
  blur: 1.2,
  minView: 1.6,
  scene: (c) => (
    <>
      <CyberCell t={c.t} />
      <Character3D {...YADAV} position={[-0.9, 0, -1.6]} yaw={0.9} t={c.t} face={{ eyes: "open", mouth: talk(c.t), brows: "raised" }} pose={{ armL: [12, 20], armR: [110, 10], armRFwd: -30 }} />
    </>
  ),
});

/** a low tracking shot: a character walks along the street to a sign */
export const walkShot = (o: { at: string; spec: CharacterSpec; sign: string; mood?: string; face?: Face; beats?: Beats; tag?: string }): ShotDef => ({
  at: o.at,
  mood: o.mood ?? "day",
  sky: true,
  cam: (c) => {
    const x = -1.6 + (c.t - c.start) * 1.1;
    return aim([x - 1.2, 0.7, -0.6], [x + 0.6, 1.5, -3.4], 54, 0.38);
  },
  beats: o.beats ?? [],
  focus: (c) => [-1.6 + (c.t - c.start) * 1.1, 1.5, -3.2],
  blur: 1.0,
  minView: 1.6,
  tag: o.tag,
  scene: (c) => (
    <>
      <Street shopSign={o.sign} lamp={o.mood === "night" ? 1 : 0} />
      <Character3D {...o.spec} position={[-1.6 + (c.t - c.start) * 1.1, 0.16, -3.2]} yaw={PI / 2 - 0.25} t={c.t} face={o.face ?? { eyes: "open", mouth: "flat", brows: "angry" }} pose={{ walk: (c.t - c.start) * 9 }} />
    </>
  ),
});
