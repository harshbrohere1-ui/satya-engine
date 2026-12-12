// satya.lessons sets and props: chawl room, hospital ward / billing counter / corridor, cyber cell office.
// Real scale (meters), painted textures, walls never share a face, every set dressed in depth.
import React from "react";
import { boxG, coneG, coreMat, cylG, Label, M, sphG, torG } from "../inkbeat/core/kit";
import type { V3 } from "../inkbeat/types";
import { screenMat, specMat } from "./screens";
import type { ScreenKind, ScreenSpec } from "./screens";

const PI = Math.PI;

/** a phone: upright in local space (screen faces +z), 7.5 × 15.5 cm */
export const Phone3D: React.FC<{ p: V3; r?: V3; s?: number; screen?: ScreenKind; spec?: ScreenSpec; state?: number; glow?: number; light?: number; lightColor?: string }> = ({ p, r, s = 1, screen = "home", spec, state = 0, glow = 0.95, light = 0, lightColor = "#9ab8ff" }) => (
  <group position={p} rotation={r} scale={s}>
    <M g={boxG(0.078, 0.158, 0.009)} c="#1a1c24" tex="metal" />
    <mesh geometry={boxG(0.07, 0.146, 0.001)} material={spec ? specMat(spec, glow) : screenMat(screen, state, glow)} position={[0, 0, 0.0051]} userData={{ outline: false }} />
    <mesh geometry={sphG(0.0032, 10)} material={coreMat("#0a0a10", 1)} position={[0, 0.07, 0.0056]} />
    {light > 0 ? <pointLight position={[0, 0, 0.12]} color={lightColor} intensity={light} distance={2.2} decay={2} /> : null}
  </group>
);

export const Note500: React.FC<{ p: V3; yaw?: number; tilt?: number }> = ({ p, yaw = 0, tilt = 0 }) => (
  <group position={p} rotation={[tilt, yaw, 0]}>
    <M g={boxG(0.15, 0.002, 0.066)} c="#b9a3bd" tex="fabric" />
    <Label text="₹500" p={[0.02, 0.0016, 0]} r={[-PI / 2, 0, 0]} w={0.08} h={0.04} fg="#4a3a5a" bg="none" font={0.8} />
  </group>
);

export const Table: React.FC<{ p: V3; w?: number; d?: number; h?: number; c?: string; yaw?: number }> = ({ p, w = 1.1, d = 0.65, h = 0.76, c = "#8a5a32", yaw = 0 }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <M g={boxG(w, 0.05, d)} c={c} tex="wood" p={[0, h - 0.025, 0]} />
    {[-1, 1].map((sx) => [-1, 1].map((sz) => <M key={`${sx}${sz}`} g={boxG(0.05, h - 0.05, 0.05)} c={c} tex="wood" p={[sx * (w / 2 - 0.06), (h - 0.05) / 2, sz * (d / 2 - 0.06)]} />))}
  </group>
);

const Bulb: React.FC<{ p: V3; on?: number; color?: string }> = ({ p, on = 1, color = "#ffc070" }) => (
  <group position={p}>
    <M g={cylG(0.005, 0.005, 0.5, 6)} c="#222" p={[0, 0.25, 0]} cast={false} />
    <mesh geometry={sphG(0.05, 14)} material={coreMat(color, 0.4 + 0.6 * on)} />
    <pointLight color={color} intensity={5 * on} distance={6} decay={2} />
  </group>
);

const Steel: React.FC<{ p: V3; r?: number; h?: number }> = ({ p, r = 0.09, h = 0.12 }) => <M g={cylG(r, r * 0.85, h, 18)} c="#c8ccd4" tex="metal" p={p} />;

const Room: React.FC<{ w: number; d: number; h?: number; wall: string; wall2?: string; floor: string; floorTex?: "stone" | "planks" | "plaster"; ceiling?: boolean }> = ({ w, d, h = 2.9, wall, wall2, floor, floorTex = "stone", ceiling = true }) => (
  <group>
    <M g={boxG(w + 0.4, 0.1, d + 0.4)} c={floor} tex={floorTex} ts={1.2} p={[0, -0.05, 0]} cast={false} />
    <M g={boxG(w, h, 0.12)} c={wall} tex="plaster" p={[0, h / 2, -d / 2 - 0.06]} cast={false} />
    <M g={boxG(0.12, h, d)} c={wall2 ?? wall} tex="plaster" p={[-w / 2 - 0.07, h / 2, 0]} cast={false} />
    <M g={boxG(0.12, h, d)} c={wall2 ?? wall} tex="plaster" p={[w / 2 + 0.07, h / 2, 0]} cast={false} />
    {/* skirting stripe (a chawl wall: darker paint below 1 m) */}
    <M g={boxG(w - 0.02, 1.0, 0.02)} c="#000000" op={0.12} p={[0, 0.5, -d / 2 + 0.015]} cast={false} />
    {ceiling ? <M g={boxG(w + 0.4, 0.1, d + 0.4)} c="#e8e0d0" tex="plaster" p={[0, h + 0.05, 0]} cast={false} /> : null}
  </group>
);

/** Ravi's one-room chawl home. `red` floods it in threat light, `lamp` = the bulb. Table top at (0.4, 0.76, -0.55). */
export const ChawlRoom: React.FC<{ lamp?: number; red?: number; t?: number }> = ({ lamp = 1, red = 0 }) => (
  <group>
    <Room w={4.2} d={4.2} wall="#5aa0a8" wall2="#4a8a96" floor="#9a7a6a" />
    {/* window on the right wall: night city */}
    <group position={[2.06, 1.55, -0.6]} rotation={[0, -PI / 2, 0]}>
      <mesh geometry={boxG(1.0, 1.1, 0.02)} material={coreMat(red ? "#6a1a2a" : "#2a3a8a", 0.8)} />
      {[[-0.25, 0.2], [0.2, -0.1], [0.05, 0.3], [-0.3, -0.3]].map(([x, y], i) => (
        <mesh key={i} geometry={boxG(0.06, 0.08, 0.01)} material={coreMat("#ffd38a", 0.9)} position={[x, y, 0.02]} />
      ))}
      {[-0.3, -0.1, 0.1, 0.3].map((x) => <M key={x} g={boxG(0.025, 1.1, 0.04)} c="#3a3a48" tex="metal" p={[x, 0, 0.03]} />)}
      <M g={boxG(1.12, 0.08, 0.08)} c="#e8dcc8" p={[0, 0.6, 0.03]} />
      <M g={boxG(1.12, 0.08, 0.14)} c="#e8dcc8" p={[0, -0.6, 0.05]} />
    </group>
    <Table p={[0.4, 0, -0.55]} />
    {/* steel glass + plate on the table */}
    <Steel p={[0.75, 0.82, -0.7]} r={0.035} h={0.1} />
    <M g={cylG(0.11, 0.1, 0.015, 24)} c="#d0d4dc" tex="metal" p={[0.05, 0.775, -0.75]} />
    {/* cot (charpai) */}
    <group position={[-1.3, 0, -0.9]}>
      <M g={boxG(0.95, 0.08, 1.9)} c="#c8a060" tex="fabric" p={[0, 0.45, 0]} />
      {[-1, 1].map((sx) => [-1, 1].map((sz) => <M key={`${sx}${sz}`} g={boxG(0.07, 0.45, 0.07)} c="#6a4022" tex="wood" p={[sx * 0.44, 0.225, sz * 0.92]} />))}
      <M g={boxG(0.85, 0.12, 0.4)} c="#e8eef4" tex="fabric" p={[0, 0.55, -0.7]} />
      <M g={boxG(0.9, 0.05, 0.9)} c="#c8452e" tex="fabric" p={[0, 0.515, 0.35]} />
    </group>
    {/* shelf with steel utensils */}
    <group position={[0.2, 1.6, -2.03]}>
      <M g={boxG(1.4, 0.04, 0.28)} c="#7a4a2a" tex="wood" />
      {[-0.5, -0.25, 0, 0.3, 0.52].map((x, i) => <Steel key={x} p={[x, 0.08 + (i % 2) * 0.02, 0]} r={0.06 + (i % 3) * 0.015} h={0.12 + (i % 2) * 0.06} />)}
    </group>
    {/* steel trunk + bucket */}
    <M g={boxG(0.8, 0.45, 0.5)} c="#4a6a9a" tex="metal" p={[1.5, 0.225, -1.7]} />
    <M g={cylG(0.16, 0.13, 0.32, 20)} c="#3a7ac8" tex="metal" p={[1.7, 0.16, 0.8]} />
    {/* calendar + god poster on the back wall */}
    <Label text="2026" p={[-0.9, 1.75, -2.105]} w={0.36} h={0.5} fg="#c8302a" bg="#f4ead6" font={0.3} />
    <M g={boxG(0.45, 0.55, 0.02)} c="#e8a030" p={[1.3, 1.85, -2.1]} />
    {/* clothes line */}
    <M g={cylG(0.004, 0.004, 4.0, 6)} c="#ddd" p={[0, 2.35, -1.6]} r={[0, 0, PI / 2]} cast={false} />
    {[-1.2, -0.7, 0.9].map((x, i) => <M key={x} g={boxG(0.4, 0.55, 0.015)} c={["#d6a137", "#7c9868", "#c46a78"][i]} tex="fabric" p={[x, 2.07, -1.6]} />)}
    <Bulb p={[0.3, 2.3, -0.3]} on={lamp} color={red ? "#ff4040" : "#ffc070"} />
    {red ? <pointLight position={[1.5, 1.2, 1.0]} color="#ff2a2a" intensity={14 * red} distance={8} decay={2} /> : null}
  </group>
);

/** hospital ward: Maa's bed along z (head at -z) centred at x=0; drip, monitor, a second bed, curtains */
export const Ward: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={6} d={5} wall="#cfe6e4" wall2="#b8d8d8" floor="#c8d4d8" />
    <Bed p={[0, 0, -0.5]} />
    <Bed p={[-2.2, 0, -0.5]} empty />
    {/* curtain between beds */}
    <M g={boxG(0.03, 2.0, 2.0)} c="#7ab0c8" tex="fabric" p={[-1.1, 1.1, -0.6]} />
    <M g={cylG(0.012, 0.012, 2.4, 8)} c="#aab" tex="metal" p={[-1.1, 2.12, -0.6]} r={[PI / 2, 0, 0]} />
    {/* drip stand */}
    <group position={[0.65, 0, -1.25]}>
      <M g={cylG(0.015, 0.015, 1.9, 8)} c="#c8ccd4" tex="metal" p={[0, 0.95, 0]} />
      <M g={cylG(0.25, 0.25, 0.03, 5)} c="#c8ccd4" tex="metal" p={[0, 0.02, 0]} />
      <M g={boxG(0.12, 0.2, 0.04)} c="#d8f0ff" op={0.8} p={[0, 1.75, 0]} />
      <M g={cylG(0.003, 0.003, 1.1, 5)} c="#eef" p={[-0.2, 1.2, 0.35]} r={[0.6, 0, 0.3]} cast={false} />
    </group>
    {/* monitor with a moving pulse */}
    <group position={[-0.75, 1.3, -1.6]} rotation={[0, 0.5, 0]}>
      <M g={boxG(0.42, 0.32, 0.12)} c="#d8dce4" tex="metal" />
      <mesh geometry={boxG(0.36, 0.25, 0.01)} material={coreMat("#0a2a1a", 1)} position={[0, 0, 0.062]} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = -0.16 + i * 0.04;
        const ph = (t * 1.3 - i / 9) % 1;
        const y = ph > 0 && ph < 0.12 ? 0.07 * Math.sin((ph / 0.12) * PI * 2) : 0;
        return <mesh key={i} geometry={boxG(0.03, 0.008, 0.004)} material={coreMat("#4aff8a", 1)} position={[x, y, 0.07]} />;
      })}
      <M g={cylG(0.02, 0.02, 0.5, 8)} c="#aab" tex="metal" p={[0, -0.4, -0.02]} />
    </group>
    <Label text="WARD 3 · वार्ड" p={[1.5, 2.2, -2.43]} w={1.2} h={0.3} fg="#ffffff" bg="#2e8a86" font={0.6} />
    {/* window with day light */}
    <group position={[2.94, 1.6, -0.5]} rotation={[0, -PI / 2, 0]}>
      <mesh geometry={boxG(1.4, 1.1, 0.02)} material={coreMat("#bfe4ff", 0.95)} />
      <M g={boxG(1.5, 0.07, 0.08)} c="#ffffff" p={[0, 0.58, 0.03]} />
      <M g={boxG(1.5, 0.07, 0.08)} c="#ffffff" p={[0, -0.58, 0.03]} />
      <M g={boxG(0.05, 1.1, 0.05)} c="#ffffff" p={[0, 0, 0.03]} />
    </group>
    <mesh geometry={boxG(1.2, 0.05, 0.15)} material={coreMat("#f4fbff", 1)} position={[0, 2.86, -0.5]} />
  </group>
);

export const Bed: React.FC<{ p: V3; empty?: boolean }> = ({ p, empty }) => (
  <group position={p}>
    <M g={boxG(0.95, 0.16, 2.05)} c="#e8f2f6" tex="fabric" p={[0, 0.58, 0]} />
    <M g={boxG(1.0, 0.06, 2.1)} c="#9aa4b4" tex="metal" p={[0, 0.47, 0]} />
    {[-1, 1].map((sx) => [-1, 1].map((sz) => <M key={`${sx}${sz}`} g={cylG(0.025, 0.025, 0.47, 8)} c="#9aa4b4" tex="metal" p={[sx * 0.46, 0.235, sz * 1.0]} />))}
    <M g={boxG(1.0, 0.55, 0.05)} c="#9aa4b4" tex="metal" p={[0, 0.8, -1.06]} />
    <M g={boxG(1.0, 0.3, 0.05)} c="#9aa4b4" tex="metal" p={[0, 0.66, 1.06]} />
    <M g={boxG(0.6, 0.14, 0.4)} c="#ffffff" tex="fabric" p={[0, 0.72, -0.78]} r={[-0.35, 0, 0]} />
    {empty ? <M g={boxG(0.9, 0.06, 1.2)} c="#7ab0c8" tex="fabric" p={[0, 0.69, 0.35]} /> : null}
  </group>
);

/** billing counter: counter along x at z=0 (customer side +z), clerk behind */
export const Counter: React.FC<{ bill?: boolean; billText?: string; sign?: string; notice?: string }> = ({ bill = true, billText = "₹5,000 जमा करें", sign = "BILLING · बिल जमा करें", notice }) => (
  <group>
    <Room w={6} d={5} wall="#e4dccb" wall2="#d4ccb8" floor="#c8d4d8" />
    <M g={boxG(3.6, 1.05, 0.6)} c="#7a8aa0" tex="planks" p={[0, 0.525, 0]} />
    <M g={boxG(3.7, 0.05, 0.7)} c="#e8e4dc" tex="stone" p={[0, 1.075, 0]} />
    {/* glass partition frame */}
    {[-1.75, -0.6, 0.6, 1.75].map((x) => <M key={x} g={boxG(0.04, 0.9, 0.04)} c="#aab4c0" tex="metal" p={[x, 1.55, -0.2]} />)}
    <M g={boxG(3.6, 0.04, 0.04)} c="#aab4c0" tex="metal" p={[0, 2.02, -0.2]} />
    <Label text={sign} p={[0, 2.35, -0.2]} w={2.4} h={0.34} fg="#ffffff" bg="#c8302a" font={0.6} />
    {bill ? <Label text={billText} p={[0.1, 1.103, 0.12]} r={[-PI / 2, 0, 0.1]} w={0.3} h={0.21} fg="#c8302a" bg="#fbf7ee" font={0.32} /> : null}
    {/* files, a stamp, a computer behind */}
    {[0, 1, 2, 3].map((i) => <M key={i} g={boxG(0.3, 0.04, 0.22)} c={["#d6a137", "#7ab0c8", "#c46a78", "#7c9868"][i]} tex="fabric" p={[-1.2, 1.12 + i * 0.045, -0.05]} />)}
    <M g={boxG(0.45, 0.32, 0.05)} c="#2a2d35" tex="metal" p={[0.9, 1.35, -0.25]} />
    <M g={boxG(0.06, 0.18, 0.06)} c="#2a2d35" tex="metal" p={[0.9, 1.15, -0.25]} />
    {/* queue rope posts */}
    {[-1.2, 0.0, 1.2].map((x) => <M key={x} g={cylG(0.03, 0.05, 0.95, 10)} c="#c99f4b" tex="metal" p={[x, 0.475, 1.6]} />)}
    <M g={boxG(2.4, 0.04, 0.04)} c="#b0303a" tex="fabric" p={[0, 0.88, 1.6]} />
    <M g={boxG(6, 2.9, 0.12)} c="#d4ccb8" tex="plaster" p={[0, 1.45, 2.56]} cast={false} />
    <Label text="बाहर · EXIT" p={[-1.6, 2.2, 2.49]} r={[0, PI, 0]} w={1.0} h={0.3} fg="#ffffff" bg="#1a8a3a" font={0.6} />
    <M g={boxG(1.0, 2.1, 0.05)} c="#7a5a3a" tex="planks" p={[-1.6, 1.05, 2.48]} />
    {notice ? <Label text={notice} p={[1.7, 1.7, -2.43]} w={1.8} h={0.7} fg="#ffffff" bg="#c8302a" font={0.22} /> : null}
    <Label text="CASH" p={[-2.2, 1.6, -2.43]} w={0.7} h={0.3} fg="#ffffff" bg="#2e8a86" font={0.6} />
    <mesh geometry={boxG(1.2, 0.05, 0.15)} material={coreMat("#f4fbff", 1)} position={[0, 2.86, 0]} />
  </group>
);

/** night corridor: a bench along x at z=-1 against the back wall */
export const Corridor: React.FC = () => (
  <group>
    <Room w={7} d={4} wall="#b8d8d8" wall2="#a8c8cc" floor="#a8b4bc" />
    <group position={[0, 0, -1.4]}>
      <M g={boxG(2.2, 0.06, 0.45)} c="#8a5a32" tex="wood" p={[0, 0.46, 0]} />
      <M g={boxG(2.2, 0.4, 0.05)} c="#8a5a32" tex="wood" p={[0, 0.75, -0.22]} r={[-0.1, 0, 0]} />
      {[-1, 1].map((sx) => <M key={sx} g={boxG(0.05, 0.46, 0.4)} c="#3a3a48" tex="metal" p={[sx * 1.0, 0.23, 0]} />)}
    </group>
    <Label text="ICU · शांति रखें" p={[-1.8, 2.1, -1.93]} w={1.1} h={0.3} fg="#ffffff" bg="#2e8a86" font={0.6} />
    <group position={[1.9, 2.0, -1.93]}>
      <M g={cylG(0.18, 0.18, 0.04, 24)} c="#ffffff" p={[0, 0, 0]} r={[PI / 2, 0, 0]} />
      <M g={boxG(0.015, 0.13, 0.01)} c="#1a1a22" p={[0, 0.05, 0.03]} />
      <M g={boxG(0.1, 0.015, 0.01)} c="#1a1a22" p={[0.04, 0, 0.03]} r={[0, 0, 0.5]} />
    </group>
    <M g={cylG(0.25, 0.22, 0.9, 18)} c="#3a8a5a" tex="metal" p={[-3.0, 0.45, -1.4]} />
    <M g={sphG(0.42, 14)} c="#4a8a4a" p={[-3.0, 1.2, -1.4]} />
    <mesh geometry={boxG(1.2, 0.05, 0.15)} material={coreMat("#cfe8ff", 0.7)} position={[0, 2.86, -1.0]} />
    <pointLight position={[0, 2.6, -0.8]} color="#bfe0ff" intensity={4} distance={6} decay={2} />
  </group>
);

/** cyber cell office: desk along x at z=-0.6 (officer behind it, visitor side +z), board on the back wall */
export const CyberCell: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <Room w={6} d={5} wall="#e8d8b0" wall2="#d8c498" floor="#9a8a7a" />
    <Table p={[0, 0, -0.6]} w={1.8} d={0.85} c="#6a4022" />
    {[0, 1, 2, 3, 4].map((i) => <M key={i} g={boxG(0.32, 0.05, 0.24)} c={["#d6a137", "#c46a78", "#7ab0c8", "#e8dcc8", "#7c9868"][i]} tex="fabric" p={[-0.65, 0.79 + i * 0.05, -0.7]} r={[0, i * 0.1, 0]} />)}
    <M g={boxG(0.5, 0.34, 0.04)} c="#2a2d35" tex="metal" p={[0.5, 1.0, -0.85]} r={[0, -0.3, 0]} />
    <mesh geometry={boxG(0.44, 0.28, 0.005)} material={coreMat("#3a6ad0", 0.8)} position={[0.505, 1.0, -0.825]} rotation={[0, -0.3, 0]} />
    <M g={cylG(0.05, 0.06, 0.05, 12)} c="#2a2d35" p={[0.5, 0.8, -0.85]} />
    {/* board */}
    <group position={[0, 1.85, -2.43]}>
      <M g={boxG(2.2, 1.1, 0.04)} c="#1e3a6a" tex="planks" />
      <Label text="CYBER CELL · साइबर सेल" p={[0, 0.38, 0.025]} w={2.0} h={0.24} fg="#ffd34a" bg="none" font={0.75} />
      <Label text="1930" p={[0, 0.02, 0.025]} w={1.4} h={0.5} fg="#ffffff" bg="none" font={0.95} />
      <Label text="cybercrime.gov.in" p={[0, -0.38, 0.025]} w={1.8} h={0.2} fg="#9ae0ff" bg="none" font={0.8} />
    </group>
    {/* cabinet, fan, chair */}
    <M g={boxG(0.6, 1.8, 0.5)} c="#5a6a7a" tex="metal" p={[-2.4, 0.9, -2.1]} />
    {[0.4, 0.9, 1.4].map((y) => <M key={y} g={boxG(0.15, 0.03, 0.02)} c="#c8ccd4" tex="metal" p={[-2.4, y, -1.84]} />)}
    <group position={[0, 2.75, 0]} rotation={[0, t * 1.6, 0]}>
      <M g={cylG(0.08, 0.1, 0.1, 14)} c="#e8e4dc" p={[0, 0, 0]} />
      {[0, 1, 2].map((i) => <M key={i} g={boxG(0.6, 0.01, 0.1)} c="#e8e4dc" p={[Math.cos((i * 2 * PI) / 3) * 0.35, -0.02, Math.sin((i * 2 * PI) / 3) * 0.35]} r={[0, -(i * 2 * PI) / 3, 0]} />)}
    </group>
    <M g={cylG(0.01, 0.01, 0.2, 6)} c="#444" p={[0, 2.85, 0]} />
    <M g={boxG(0.5, 0.06, 0.5)} c="#3a2a22" tex="wood" p={[0, 0.48, 0.55]} />
    <M g={boxG(0.5, 0.5, 0.06)} c="#3a2a22" tex="wood" p={[0, 0.75, 0.78]} />
    <Label text="1930" p={[2.2, 1.6, -2.43]} w={0.8} h={0.35} fg="#ffffff" bg="#c8302a" font={0.7} />
    <M g={torG(0.16, 0.02)} c="#c99f4b" p={[1.5, 2.2, -2.42]} />
    <mesh geometry={boxG(1.2, 0.05, 0.15)} material={coreMat("#fff4dc", 1)} position={[0, 2.86, -1.0]} />
  </group>
);

/** a glass savings jar with a label; `fill` 0..1 = notes inside */
export const Jar: React.FC<{ p: V3; fill?: number; label?: string; s?: number }> = ({ p, fill = 0, label = "बचत", s = 1 }) => (
  <group position={p} scale={s}>
    <M g={cylG(0.12, 0.12, 0.3, 24)} c="#cfe8f0" op={0.45} p={[0, 0.15, 0]} />
    <M g={cylG(0.09, 0.09, 0.05, 24)} c="#c99f4b" tex="metal" p={[0, 0.325, 0]} />
    {fill > 0 ? <M g={cylG(0.11, 0.11, 0.28 * fill, 20)} c="#b9a3bd" tex="fabric" p={[0, 0.005 + 0.14 * fill, 0]} /> : null}
    <Label text={label} p={[0, 0.15, 0.123]} w={0.2} h={0.08} fg="#1a1a22" bg="#f4ead6" font={0.55} />
  </group>
);

export const Bag: React.FC<{ p: V3; c: string; yaw?: number; text?: string }> = ({ p, c, yaw = 0, text }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <M g={boxG(0.3, 0.34, 0.12)} c={c} tex="paper" p={[0, 0.17, 0]} />
    <M g={torG(0.07, 0.008, Math.PI)} c="#2a2a2a" p={[0, 0.34, 0]} />
    {text ? <Label text={text} p={[0, 0.17, 0.061]} w={0.24} h={0.1} fg="#ffffff" bg="none" font={0.7} /> : null}
  </group>
);

export const Plates: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    {[[-0.25, 0], [0.25, 0.05], [0, -0.2]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <M g={cylG(0.13, 0.11, 0.02, 24)} c="#e8e4dc" tex="metal" p={[0, 0.01, 0]} />
        <M g={sphG(0.07, 14)} c={["#e8a030", "#c8452e", "#f0d070"][i]} p={[0, 0.03, 0]} s={[1, 0.4, 1]} />
      </group>
    ))}
    <M g={cylG(0.035, 0.03, 0.12, 14)} c="#c8ccd4" tex="metal" p={[0.4, 0.06, -0.1]} />
  </group>
);

/** a dark scam call room: desks with blue monitors, a red wall glow */
export const CallDen: React.FC = () => (
  <group>
    <Room w={6} d={5} wall="#2a2a3a" wall2="#22222e" floor="#3a3440" />
    {[-1.6, 0, 1.6].map((x, i) => (
      <group key={x} position={[x, 0, -1.2 - (i % 2) * 0.4]}>
        <Table p={[0, 0, 0]} w={1.2} d={0.6} c="#3a3a48" />
        <M g={boxG(0.55, 0.36, 0.04)} c="#1a1a22" tex="metal" p={[0, 1.0, -0.15]} />
        <mesh geometry={boxG(0.5, 0.31, 0.005)} material={coreMat(i === 1 ? "#3a8aff" : "#2a5ad0", 0.9)} position={[0, 1.0, -0.128]} />
        <pointLight position={[0, 1.0, 0.2]} color="#4a8aff" intensity={2.5} distance={2.5} decay={2} />
      </group>
    ))}
    <Label text="TARGET: 50 KYC / दिन" p={[0, 2.0, -2.43]} w={1.8} h={0.35} fg="#ff5a5a" bg="none" font={0.6} />
    <pointLight position={[2.5, 1.5, -1.5]} color="#ff3a5a" intensity={5} distance={6} decay={2} />
  </group>
);

/** a headset on a head (head center + yaw) */
export const Headset: React.FC<{ head: V3; yaw: number; s?: number }> = ({ head, yaw, s = 1 }) => (
  <group position={head} rotation={[0, yaw, 0]} scale={s}>
    <M g={torG(0.125, 0.012, Math.PI)} c="#1a1a22" p={[0, 0.02, 0]} r={[0, PI / 2, 0]} />
    {[-1, 1].map((k) => <M key={k} g={cylG(0.045, 0.045, 0.03, 16)} c="#1a1a22" p={[k * 0.125, -0.02, 0]} r={[0, 0, PI / 2]} />)}
    <M g={cylG(0.006, 0.006, 0.14, 6)} c="#1a1a22" p={[0.1, -0.08, 0.07]} r={[0.9, 0, 0.3]} />
    <M g={sphG(0.014, 8)} c="#e83a3a" p={[0.05, -0.12, 0.12]} />
  </group>
);

/** a fake "police station" video-call set: a printed backdrop, a desk with a "seal", a ring light */
export const FakeStation: React.FC = () => (
  <group>
    <Room w={6} d={5} wall="#5a5048" wall2="#4a4038" floor="#6a5a4a" />
    <M g={boxG(2.6, 1.9, 0.03)} c="#c8b890" tex="paper" p={[0, 1.45, -2.4]} />
    <Label text="POLICE STATION" p={[0, 2.15, -2.38]} w={1.8} h={0.3} fg="#3a2a1a" bg="none" font={0.7} />
    <Label text="CRIME BRANCH" p={[0, 1.85, -2.38]} w={1.2} h={0.2} fg="#7a2a1a" bg="none" font={0.7} />
    <Table p={[0, 0, -1.0]} w={1.6} d={0.8} c="#5a3a22" />
    <M g={cylG(0.05, 0.06, 0.1, 16)} c="#3a2a6a" p={[0.4, 0.81, -0.9]} />
    <Label text="सरकारी मुहर" p={[0.1, 0.765, -0.75]} r={[-PI / 2, 0, 0.2]} w={0.3} h={0.18} fg="#3a2a6a" bg="#f4ead6" font={0.3} stamp />
    {/* the ring light + tripod: the giveaway that this is a set */}
    <group position={[1.6, 0, -0.2]}>
      <M g={cylG(0.015, 0.015, 1.6, 8)} c="#1a1a22" tex="metal" p={[0, 0.8, 0]} />
      <mesh geometry={torG(0.22, 0.025)} material={coreMat("#fff4e4", 1)} position={[0, 1.7, 0]} rotation={[0, -0.6, 0]} />
      <pointLight position={[0, 1.7, 0.1]} color="#fff4e4" intensity={3} distance={4} decay={2} />
    </group>
    <M g={boxG(0.06, 0.06, 2.0)} c="#2a2a2a" tex="metal" p={[-2.0, 0.03, 0.4]} />
  </group>
);

/** a busy market lane (day): stalls with awnings both sides, crates of fruit, a scooter, hanging lights. Hero ground at z≈-2. */
export const Market: React.FC<{ sign?: string; lamp?: number }> = ({ sign = "सब्ज़ी मंडी", lamp = 0 }) => (
  <group>
    <M g={boxG(60, 0.2, 60)} c="#8a8290" tex="stone" ts={1.5} p={[0, -0.1, 0]} cast={false} />
    {[-1, 1].map((side) =>
      [0, 1, 2].map((i) => {
        const x = side * 2.6;
        const z = -1.5 - i * 2.6;
        const cols = ["#c83a3a", "#3a8a5a", "#e8a030", "#3d5fbf", "#c8452e", "#7c9868"];
        const col = cols[(i * 2 + (side > 0 ? 1 : 0)) % cols.length];
        return (
          <group key={`${side}${i}`} position={[x, 0, z]} rotation={[0, side > 0 ? -PI / 2 : PI / 2, 0]}>
            <M g={boxG(2.2, 2.6, 0.1)} c="#e8dcc8" tex="plaster" p={[0, 1.3, -0.9]} />
            <M g={boxG(2.0, 0.8, 0.8)} c="#8a5a32" tex="planks" p={[0, 0.4, -0.3]} />
            {[-0.6, 0, 0.6].map((dx, k) => (
              <M key={k} g={sphG(0.22, 12)} c={["#e8452e", "#f0d040", "#5aa04a"][(k + i) % 3]} p={[dx, 0.92, -0.3]} s={[1, 0.6, 1]} />
            ))}
            {Array.from({ length: 6 }, (_, k) => (
              <M key={k} g={boxG(2.2 / 6, 0.04, 1.0)} c={k % 2 ? "#f4ead6" : col} tex="fabric" p={[-1.1 + (k + 0.5) * (2.2 / 6), 2.3, 0.1]} r={[0.35, 0, 0]} />
            ))}
            <mesh geometry={sphG(0.06, 10)} material={coreMat("#ffd890", 0.5 + 0.5 * lamp)} position={[0, 2.1, 0.3]} />
          </group>
        );
      }),
    )}
    <Label text={sign} p={[0, 3.2, -8.5]} w={2.6} h={0.5} fg="#ffffff" bg="#c8302a" font={0.6} />
    <M g={boxG(5.6, 0.12, 0.12)} c="#3a3a48" tex="metal" p={[0, 3.6, -8.5]} />
    {/* scooter */}
    <group position={[1.3, 0, -4.5]} rotation={[0, 0.3, 0]}>
      <M g={boxG(0.35, 0.45, 1.2)} c="#3d8ad0" tex="metal" p={[0, 0.5, 0]} />
      {[-0.5, 0.5].map((z) => <M key={z} g={cylG(0.22, 0.22, 0.1, 18)} c="#1a1a22" p={[0, 0.22, z]} r={[0, 0, PI / 2]} />)}
      <M g={cylG(0.02, 0.02, 0.6, 8)} c="#c8ccd4" tex="metal" p={[0, 1.0, 0.55]} r={[0, 0, PI / 2]} />
    </group>
    <Crate p={[-1.4, 0, -3.2]} s={0.5} yaw={0.3} />
    <Crate p={[-1.2, 0, -3.8]} s={0.4} yaw={-0.2} />
    {lamp ? <pointLight position={[0, 2.5, -3]} color="#ffb860" intensity={5 * lamp} distance={9} decay={2} /> : null}
  </group>
);

export const Crate: React.FC<{ p: V3; s?: number; yaw?: number }> = ({ p, s = 0.6, yaw = 0 }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <M g={boxG(s, s, s)} c="#c8945a" tex="planks" p={[0, s / 2, 0]} />
    <M g={boxG(s + 0.02, 0.06, s + 0.02)} c="#8a5a32" p={[0, s * 0.82, 0]} />
  </group>
);

/** three budget boxes on a table top (50 / 30 / 20): notes stacked inside, a label on each front; `hot` lifts one */
export const Bins: React.FC<{ p: V3; hot?: number; fill?: [number, number, number]; labels?: [string, string, string] }> = ({ p, hot = -1, fill = [0.5, 0.3, 0.2], labels = ["50% ज़रूरतें", "30% इच्छाएँ", "20% बचत"] }) => (
  <group position={p}>
    {[0, 1, 2].map((i) => {
      const x = (i - 1) * 0.34;
      const lift = hot === i ? 0.04 : 0;
      const col = ["#3d5fbf", "#e8a030", "#1a8a3a"][i];
      return (
        <group key={i} position={[x, lift, 0]}>
          <M g={boxG(0.3, 0.2, 0.26)} c={col} tex="paper" p={[0, 0.1, 0]} />
          <M g={boxG(0.26, Math.max(0.01, 0.17 * fill[i]), 0.22)} c="#b9a3bd" tex="fabric" p={[0, 0.03 + 0.085 * fill[i], 0]} />
          <Label text={labels[i]} p={[0, 0.1, 0.131]} w={0.28} h={0.08} fg="#ffffff" bg="none" font={0.6} />
        </group>
      );
    })}
  </group>
);

/** a chawl gallery outside a flat: blue wall, a wooden door at x=0 on z=-1.5, rail at the front; `locked` hangs a big padlock */
export const DoorGallery: React.FC<{ locked?: boolean; open?: number; lamp?: number; label?: string }> = ({ locked = true, open = 0, lamp = 0.6, label = "अंकल · कमेटी" }) => (
  <group>
    <Room w={8} d={4} wall="#6a8ab8" wall2="#5a7aa8" floor="#9a8a7a" />
    <group position={[0, 0, -1.48]}>
      <M g={boxG(1.15, 2.2, 0.08)} c="#5a3420" tex="wood" p={[0, 1.1, 0]} />
      <M g={boxG(0.95, 2.0, 0.02)} c="#7a4a2a" tex="wood" p={[0, 1.05, 0.05 + open * 0]} />
      {[0.55, 1.45].map((y) => <M key={y} g={boxG(0.8, 0.06, 0.02)} c="#6a3c22" tex="wood" p={[0, y, 0.07]} />)}
      <M g={boxG(0.16, 0.04, 0.03)} c="#9a9aa8" tex="metal" p={[0.32, 1.05, 0.08]} />
      {locked ? (
        <group position={[0.32, 0.95, 0.12]}>
          <M g={torG(0.045, 0.012, PI)} c="#c0c0cc" tex="metal" p={[0, 0.05, 0]} />
          <M g={boxG(0.13, 0.11, 0.05)} c="#c89a2a" tex="metal" p={[0, -0.01, 0]} />
        </group>
      ) : null}
      <Label text={label} p={[0, 2.35, 0.05]} w={0.9} h={0.2} fg="#ffffff" bg="#8a2a2a" font={0.6} />
    </group>
    {[-2.4, 2.4].map((x) => <M key={x} g={boxG(0.9, 1.3, 0.04)} c="#3a4a6a" tex="wood" p={[x, 1.5, -1.95]} />)}
    <M g={boxG(0.8, 0.04, 0.3)} c="#c8452e" tex="fabric" p={[-1.6, 1.9, -1.8]} />
    <M g={cylG(0.18, 0.15, 0.4, 14)} c="#3a8a5a" tex="metal" p={[1.4, 0.2, -1.6]} />
    <M g={sphG(0.3, 12)} c="#4a8a4a" p={[1.4, 0.65, -1.6]} />
    <M g={boxG(8, 0.9, 0.05)} c="#4a4a58" tex="metal" p={[0, 0.45, 1.9]} cast={false} />
    <mesh geometry={boxG(0.5, 0.05, 0.12)} material={coreMat("#ffe0a8", 0.8)} position={[-1.2, 2.86, -1.2]} />
    <pointLight position={[-1.2, 2.6, -1.0]} color="#ffd8a0" intensity={4 * lamp} distance={6} decay={2} />
  </group>
);

/** a thick ledger lying open */
export const Ledger: React.FC<{ p: V3; yaw?: number }> = ({ p, yaw = 0 }) => (
  <group position={p} rotation={[0, yaw, 0]}>
    <M g={boxG(0.42, 0.05, 0.3)} c="#7a1a1a" tex="fabric" p={[0, 0.025, 0]} />
    <M g={boxG(0.19, 0.012, 0.27)} c="#efe6d2" tex="paper" p={[-0.1, 0.056, 0]} r={[0, 0, 0.06]} />
    <M g={boxG(0.19, 0.012, 0.27)} c="#efe6d2" tex="paper" p={[0.1, 0.056, 0]} r={[0, 0, -0.06]} />
    <Label text="हिसाब" p={[-0.1, 0.064, 0]} w={0.16} h={0.06} fg="#2a2a2a" bg="none" font={0.6} r={[-PI / 2, 0, 0]} />
  </group>
);

/** a small glass of cutting chai on a saucer */
export const Chai: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <M g={cylG(0.06, 0.06, 0.008, 18)} c="#efe6d2" tex="paper" p={[0, 0.004, 0]} />
    <M g={cylG(0.032, 0.026, 0.08, 14)} c="#c8e0f0" op={0.7} p={[0, 0.048, 0]} />
    <M g={cylG(0.029, 0.025, 0.06, 14)} c="#b0703a" p={[0, 0.038, 0]} />
  </group>
);

/** a red LPG cylinder */
export const GasCyl: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => (
  <group position={p} scale={s}>
    <M g={cylG(0.15, 0.15, 0.5, 20)} c="#c8302a" tex="metal" p={[0, 0.3, 0]} />
    <M g={sphG(0.15, 16)} c="#c8302a" tex="metal" p={[0, 0.55, 0]} s={[1, 0.45, 1]} />
    <M g={cylG(0.13, 0.15, 0.06, 18)} c="#8a2a22" tex="metal" p={[0, 0.03, 0]} />
    <M g={torG(0.06, 0.012)} c="#3a3a48" tex="metal" p={[0, 0.66, 0]} r={[PI / 2, 0, 0]} />
    <Label text="LPG" p={[0, 0.32, 0.152]} w={0.16} h={0.08} fg="#ffffff" bg="none" font={0.6} />
  </group>
);

/** an empty plot at the end of a hill road: dirt, a wire fence, a "plot for sale" board, pines behind */
export const EmptyPlot: React.FC = () => (
  <group>
    <M g={boxG(40, 0.2, 40)} c="#7a6a58" tex="stone" ts={1.5} p={[0, -0.1, 0]} cast={false} />
    {[-2, -1, 0, 1, 2].map((i) => <M key={i} g={cylG(0.04, 0.05, 1.1, 8)} c="#6a4a32" tex="wood" p={[i * 1.1, 0.55, -2.4]} />)}
    {[0.45, 0.85].map((y) => <M key={y} g={boxG(4.6, 0.012, 0.012)} c="#9a9aa8" tex="metal" p={[0, y, -2.4]} cast={false} />)}
    <group position={[1.3, 0, -2.0]}>
      <M g={cylG(0.04, 0.04, 1.6, 8)} c="#5a4a3a" tex="wood" p={[0, 0.8, 0]} />
      <Label text="प्लॉट बिक्री के लिए" p={[0, 1.55, 0.03]} w={0.9} h={0.32} fg="#ffffff" bg="#8a2a2a" font={0.55} />
    </group>
    {[-3.2, -1.6, 0.4, 2.4, 3.6].map((x, i) => (
      <group key={x} position={[x, 0, -5 - (i % 2) * 1.2]}>
        <M g={cylG(0.08, 0.1, 0.8, 8)} c="#4a3426" tex="wood" p={[0, 0.4, 0]} />
        <M g={coneG(0.7, 1.8, 10)} c="#2e5a3e" p={[0, 1.6, 0]} />
      </group>
    ))}
    {[-0.6, 0.3].map((x) => <M key={x} g={sphG(0.3, 10)} c="#8a7a68" tex="stone" p={[x, 0.08, -1.2]} s={[1, 0.4, 0.8]} />)}
  </group>
);
