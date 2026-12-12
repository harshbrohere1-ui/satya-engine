// One satya.lessons episode: shots anchored to the ElevenLabs word timings (public/vo/<id>.words.json), a beat camera
// that never stops, a punch-in on every cut, Hindi captions at 70%, the hook line on screen for the first seconds,
// story tags and notification banners for sound-off viewers, an end card that asks for the follow.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import type { CalculateMetadataFunction } from "remotion";
import { CastLight } from "../inkbeat/core/castLight";
import { useFonts } from "../inkbeat/core/frame";
import { moodOf } from "../inkbeat/core/moods";
import { poseAt, withShake } from "../inkbeat/core/rig";
import type { Beat, BeatPrm, Cam } from "../inkbeat/core/rig";
import { View } from "../inkbeat/core/View";
import type { V3 } from "../inkbeat/types";
import { PLANS } from "./plans";

export type W = { w: string; s: number; e: number };
export type EpisodeProps = { id: string; words: W[]; hook: string; n: number; muted?: boolean };
export const FPS = 30;
export const TAIL = 1.7;

export type At = (anchor: string, d?: number) => number;
export type ShotCtx = { t: number; at: At; start: number; cam: Cam };
export type ShotDef = {
  /** the word that starts this shot: "word" or "word#2" (2nd occurrence) */
  at: string;
  mood: string;
  sky?: boolean;
  cam: Cam | ((c: { t: number; at: At; start: number }) => Cam);
  /** [anchor word, move, params] — the move starts ~6 frames before the word */
  beats?: [string, string, BeatPrm?][];
  focus?: V3 | ((c: ShotCtx) => V3);
  blur?: number;
  exposure?: number;
  /** the head CastLight goes to */
  lightAt?: V3;
  /** framing guard: the smallest visible frame height (m) around the subject; default 0.85 with a character, 0.2 for inserts */
  minView?: number;
  scene: (c: ShotCtx) => React.ReactNode;
  /** a 1–3 word story tag painted over the picture (sound-off readability) */
  tag?: string;
  /** notification banners [anchor, text] */
  notes?: [string, string][];
};
export type Plan = { shots: ShotDef[]; accent: string[] };

export const normW = (s: string) => s.replace(/[…।,.!?—"'“”‘’:;]/g, "").trim();
export const makeAt = (words: W[]): At => (anchor, d = 0) => {
  const [w, occ] = anchor.split("#");
  const k = Number(occ ?? 1);
  let n = 0;
  for (const x of words) if (normW(x.w) === w && ++n === k) return x.s + d;
  throw new Error(`anchor not found: ${anchor}`);
};

export const calcEpisode: CalculateMetadataFunction<EpisodeProps> = async ({ props }) => {
  const words = props.words.length ? props.words : ((await (await fetch(staticFile(`vo/${props.id}.words.json`))).json()).words as W[]);
  let hook = props.hook;
  let n = props.n;
  if (!hook) {
    try {
      const ep = await (await fetch(staticFile(`episodes/${props.id}.json`))).json();
      hook = ep.hook ?? "";
      n = Number(ep.n) || n;
    } catch {
      hook = "";
    }
  }
  if (!n) n = parseInt(props.id.slice(2, 4), 10) || 0;
  const dur = words[words.length - 1].e + TAIL;
  return { durationInFrames: Math.ceil(dur * FPS), props: { ...props, words, hook, n } };
};

/** a gentle move every ~1.2 s between the planned beats (snapped to the nearest word onset) */
const AUTO: [string, Record<string, number>][] = [["ORBIT_L", { deg: 15 }], ["PUSH", { frac: 0.1 }], ["ORBIT_R", { deg: 15 }], ["CRANE_UP", { up: 0.14 }], ["DOLLY_L", { side: 0.14 }], ["PUSH", { frac: 0.09 }], ["DOLLY_R", { side: 0.14 }], ["CRANE_DOWN", { up: 0.12 }]];
const GAP = 1.2;
const fillBeats = (planned: Beat[], prms: (BeatPrm | undefined)[], start: number, end: number, words: W[]) => {
  const items = planned.map((b, i) => ({ b, p: prms[i] })).filter((x) => x.b.move !== "SHAKE");
  const shakes = planned.map((b, i) => ({ b, p: prms[i] })).filter((x) => x.b.move === "SHAKE");
  const times = [start, ...items.map((x) => x.b.t), end].sort((a, b) => a - b);
  const extra: { b: Beat; p: BeatPrm }[] = [];
  let k = Math.floor(start * 7) % AUTO.length;
  for (let i = 0; i + 1 < times.length; i++) {
    let t = times[i] + GAP;
    while (times[i + 1] - t > 0.55) {
      const w = words.find((x) => x.s - 0.2 >= t - 0.3 && x.s - 0.2 <= t + 0.3);
      const at = w ? w.s - 0.2 : t;
      const [move, prm] = AUTO[k++ % AUTO.length];
      extra.push({ b: { t: at, move, dur: 0.6 }, p: prm as BeatPrm });
      t = at + GAP;
    }
  }
  const all = [...items, ...extra].sort((a, b) => a.b.t - b.b.t);
  // a move never starts before the previous one ends
  for (let i = 1; i < all.length; i++) {
    const prev = all[i - 1];
    const d = prev.p?.dur ?? (prev.b.move === "PUNCH" ? 0.2 : prev.b.dur);
    if (all[i].b.t < prev.b.t + d) all[i] = { ...all[i], b: { ...all[i].b, t: prev.b.t + d } };
  }
  const out = [...all, ...shakes];
  return { beats: out.map((x) => x.b), prms: out.map((x) => x.p) };
};

type C = { pos: V3; look: V3; fov: number; roll?: number; shake?: number };
const vsub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vlen = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** keep the subject in frame: never closer than minView fits, and never further than 30% of the fov off-axis */
const guard = <T extends C>(p: T, subject: V3 | undefined, minView: number): T => {
  if (!subject) return p;
  const half = ((p.fov * Math.PI) / 180) / 2;
  const minD = minView / 2 / Math.tan(half);
  let pos = p.pos;
  const toS = vsub(subject, pos);
  const d = vlen(toS);
  if (d < minD) {
    const k = minD / Math.max(d, 1e-4);
    pos = [subject[0] - toS[0] * k, subject[1] - toS[1] * k, subject[2] - toS[2] * k];
  }
  const v = vsub(p.look, pos);
  const s = vsub(subject, pos);
  const cos = (v[0] * s[0] + v[1] * s[1] + v[2] * s[2]) / (vlen(v) * vlen(s) || 1);
  const ang = Math.acos(Math.min(1, Math.max(-1, cos)));
  const lim = half * 0.33;
  let look = p.look;
  if (ang > lim) {
    const u = (ang - lim) / ang;
    const L = vlen(v);
    const sn: V3 = [(s[0] / vlen(s)) * L, (s[1] / vlen(s)) * L, (s[2] / vlen(s)) * L];
    look = [pos[0] + v[0] + (sn[0] - v[0]) * u, pos[1] + v[1] + (sn[1] - v[1]) * u, pos[2] + v[2] + (sn[2] - v[2]) * u];
  }
  return { ...p, pos, look };
};

const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const STROKE = (px: number) => ({ WebkitTextStroke: `${px}px #120a10`, paintOrder: "stroke fill" as const });
const FONT = "Poppins, Deva, sans-serif";

const Captions: React.FC<{ words: W[]; t: number; accent: Set<string> }> = ({ words, t, accent }) => {
  // chunks of 1–2 words, shown 2 frames early, held until the next chunk
  const chunks: { ws: string[]; a: number }[] = [];
  for (let i = 0; i < words.length; ) {
    const a = normW(words[i].w);
    const b = words[i + 1] ? normW(words[i + 1].w) : "";
    const end = /[।.!?…—]$/.test(words[i].w.trim());
    const two = !!b && !end && a.length + b.length <= 9;
    chunks.push({ ws: two ? [words[i].w, words[i + 1].w] : [words[i].w], a: words[i].s - 2 / FPS });
    i += two ? 2 : 1;
  }
  const last = words[words.length - 1].e + 0.3;
  if (t > last) return null;
  let c = null as null | (typeof chunks)[number];
  for (const x of chunks) if (t >= x.a) c = x;
  if (!c) return null;
  const pop = clamp((t - c.a) / 0.07);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1920 * 0.7 - 80, height: 160, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}>
      {c.ws.map((w, i) => {
        const key = accent.has(normW(w));
        return (
          <span key={i} style={{ fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.25, color: key ? "#ffd34a" : "#ffffff", ...STROKE(16), textShadow: "0 8px 18px rgba(0,0,0,0.6)", transform: `scale(${0.92 + 0.08 * pop})`, display: "inline-block" }}>
            {w.replace(/[।,]$/, "")}
          </span>
        );
      })}
    </div>
  );
};

const Hook: React.FC<{ text: string; t: number }> = ({ text, t }) => {
  if (!text || t > 3.0) return null;
  const inn = clamp(t / 0.18);
  const out = clamp((3.0 - t) / 0.2);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 190, display: "flex", justifyContent: "center", opacity: Math.min(inn, out) }}>
      <div style={{ background: "#e8262e", borderRadius: 26, padding: "18px 34px", transform: `rotate(-2deg) scale(${0.85 + 0.15 * ease(inn)})`, boxShadow: "0 14px 30px rgba(0,0,0,0.45)" }}>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, lineHeight: 1.3, color: "#ffffff", textAlign: "center", display: "block" }}>{text}</span>
      </div>
    </div>
  );
};

const Tag: React.FC<{ text: string; age: number }> = ({ text, age }) => {
  const u = ease(clamp(age / 0.22));
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 330, display: "flex", justifyContent: "center", textAlign: "center", opacity: u }}>
      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: text.length > 30 ? 60 : text.length > 20 ? 70 : 84, lineHeight: 1.25, color: "#ffd34a", ...STROKE(14), transform: `translateY(${(1 - u) * -30}px)`, display: "inline-block" }}>{text}</span>
    </div>
  );
};

const Note: React.FC<{ text: string; age: number; idx: number }> = ({ text, age, idx }) => {
  const u = ease(clamp(age / 0.25));
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 330 + idx * 150, transform: `translateY(${(1 - u) * -220}px)`, background: "rgba(250,250,255,0.96)", borderRadius: 30, padding: "22px 30px", display: "flex", gap: 22, alignItems: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
      <div style={{ width: 72, height: 72, borderRadius: 18, background: "#25b04a", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: "#fff" }}>✆</div>
      <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 44, color: "#1a1a22" }}>{text}</span>
    </div>
  );
};

const EndCard: React.FC<{ age: number; n: number }> = ({ age, n }) => {
  if (age < 0) return null;
  const u = ease(clamp(age / 0.3));
  return (
    <AbsoluteFill style={{ background: `rgba(10,8,20,${0.55 * u})`, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
      <div style={{ transform: `scale(${0.8 + 0.2 * u})`, opacity: u, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 88, color: "#ffffff", ...STROKE(14) }}>ठगी से बचना है?</span>
        <div style={{ background: "#e8262e", borderRadius: 60, padding: "26px 70px" }}>
          <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 84, color: "#ffffff" }}>FOLLOW करो</span>
        </div>
        <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: "#ffd34a", ...STROKE(10) }}>@satya.lessons</span>
        <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 46, color: "#ffffff", ...STROKE(8) }}>{`रोज़ एक नई कहानी · #${String(n + 1).padStart(2, "0")} कल`}</span>
      </div>
    </AbsoluteFill>
  );
};

export const Episode: React.FC<EpisodeProps> = ({ id, words, hook, n, muted }) => {
  const ready = useFonts();
  const f = useCurrentFrame();
  if (!ready || !words.length) return <AbsoluteFill style={{ background: "#0a0810" }} />;
  const plan = PLANS[id];
  const t = f / FPS;
  const at = makeAt(words);
  const starts = plan.shots.map((s, i) => (i === 0 ? 0 : at(s.at) - 0.1));
  let k = 0;
  for (let i = 0; i < starts.length; i++) if (t >= starts[i]) k = i;
  const s = plan.shots[k];
  const start = starts[k];
  const base = typeof s.cam === "function" ? s.cam({ t, at, start }) : s.cam;
  const end = k + 1 < starts.length ? starts[k + 1] : words[words.length - 1].e + TAIL;
  const planned: Beat[] = (s.beats ?? []).map(([a, move]) => ({ t: Math.max(start, at(a) - 0.2), move, dur: 0.63 }));
  const { beats, prms } = fillBeats(planned, (s.beats ?? []).map((b) => b[2]), start, end, words);
  const focus0 = typeof s.focus === "function" ? s.focus({ t, at, start, cam: base }) : s.focus;
  const p = guard(poseAt(base, beats, start, t, prms), s.lightAt ?? focus0, s.minView ?? (s.lightAt ? 1.3 : 0.22));
  const cam = withShake(p, p.shake);
  const ctx: ShotCtx = { t, at, start, cam };
  const m = moodOf(s.mood);
  const focus = typeof s.focus === "function" ? s.focus(ctx) : s.focus;
  // punch-in on the cut: the frame starts 7% big and settles in 0.28 s (editor's "zoom cut")
  const age = t - start;
  const punch = 1 + 0.04 * (1 - ease(clamp(age / 0.28)));
  const flash = k > 0 ? clamp(1 - age / 0.08) * 0.35 : clamp(1 - t / 0.25);
  const lastEnd = words[words.length - 1].e;
  const notes = (s.notes ?? []).map(([a, txt]) => ({ a: at(a) - 0.1, txt })).filter((x) => t >= x.a);
  return (
    <AbsoluteFill style={{ background: "#0a0810", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${punch})` }}>
        <View mood={m} cam={cam} t={t} focus={focus} blur={s.blur ?? 1.4} sky={s.sky ?? false} exposure={s.exposure ?? 0}>
          {s.scene(ctx)}
          {s.lightAt ? <CastLight at={s.lightAt} cam={cam.pos} mood={m} k={0.6} /> : null}
        </View>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: k === 0 ? "#000" : "#fff", opacity: flash }} />
      {notes.map((x, i) => (
        <Note key={i} text={x.txt} age={t - x.a} idx={i} />
      ))}
      {s.tag && notes.length === 0 && t > 3.1 ? <Tag text={s.tag} age={Math.min(age, t - 3.1)} /> : null}
      <Hook text={hook} t={t} />
      <Captions words={words} t={t} accent={new Set(plan.accent)} />
      {/* progress bar: viewers see the end is near and stay */}
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 10, width: `${(100 * t) / (lastEnd + TAIL)}%`, background: "#ffd34a" }} />
      <EndCard age={t - lastEnd - 0.15} n={n} />
      {muted ? null : <Audio src={staticFile(`vo/${id}.mp3`)} />}
    </AbsoluteFill>
  );
};
