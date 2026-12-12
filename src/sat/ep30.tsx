// #30 One chai a day and compounding — anchored to film/public/vo/ep30_chai_compounding.words.json
import { BUNTY, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { Chai, ChawlRoom, Crate, CyberCell, Jar, Market } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const stall = () => <Market sign="चाय की टपरी" />;
const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const cup = () => (
  <>
    <Crate p={[0.45, 0, -0.35]} s={0.75} />
    <Chai p={[0.45, 0.6, -0.35]} s={1.3} />
  </>
);
const calc = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "शर्मा जी का हिसाब", lines: [["₹30 × 30 दिन", 56, "#ffffff"], ...(passed(c, ["नौ"]) ? ([["= ₹900 / महीना", 60, "#ffd34a"]] as [string, number, string][]) : [])] });
const grow = (c: ShotCtx): ScreenSpec => ({ theme: "green", head: "₹900 हर महीना · ब्याज पर ब्याज", lines: ([["10 साल ≈ ₹2 लाख", 42, "#6ae08a"], ["20 साल ≈ ₹8 लाख", 46, "#6ae08a"]] as [string, number, string][]).slice(0, 1 + passed(c, ["कंपाउंडिंग"])), foot: "अनुमान, ~12% सालाना · रिटर्न तय नहीं" });

export const EP30: Plan = {
  accent: ["बीस", "चाय", "तीस", "नौ", "सौ", "निवेश", "ब्याज", "कंपाउंडिंग", "लाखों", "आदत", "समय", "जादू"],
  shots: [
    charShot({ at: "रोज़", mood: "golden", set: stall, spec: BUNTY, sky: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armR: [100, 70], armRFwd: 60, armL: [12, 30] }, beats: [["रोज़", "MACRO", { frac: 0.2, dur: 0.5 }], ["चाय", "PUNCH", { frac: 0.1 }], ["कितने", "ORBIT_L", { deg: 12 }]], extra: cup }),
    charShot({ at: "बंटी", mood: "dusk", set: stall, spec: BUNTY, sky: true, face: { eyes: "squint", mouth: "grin", brows: "raised" }, side: -25, dist: 1.6, beats: [["बंटी", "PUSH", { frac: 0.12 }], ["तीस", "PUNCH", { frac: 0.1 }], ["गिनता", "ORBIT_R", { deg: 12 }]], tag: "रोज़ ₹30 · कौन गिनता है?", extra: cup }),
    phoneShot({ at: "एक", mood: "golden", set: room, holder: { spec: SHARMA, face: { eyes: "squint", mouth: "flat", brows: "raised" } }, screen: calc, beats: [["एक", "PUSH", { frac: 0.12 }], ["नौ", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "अगर", mood: "golden", set: room, spec: SHARMA, face: { eyes: "open", mouth: "smile", brows: "raised" }, pose: { armR: [70, 30], armRFwd: 60, armL: [12, 20] }, dist: 1.6, beats: [["अगर", "PUSH", { frac: 0.12 }], ["निवेश", "ORBIT_L", { deg: 12 }], ["बढ़ाता", "PUNCH", { frac: 0.1 }]], tag: "पैसा → पैसे को बढ़ाता है", extra: (c) => <Jar p={[0.4, 0.77, -0.55]} label="₹900/माह" fill={Math.min(1, Math.max(0.1, (c.t - c.start) / 4))} s={1.2} /> }),
    phoneShot({ at: "ब्याज", mood: "day", set: cell, screen: grow, beats: [["ब्याज", "PUSH", { frac: 0.12 }], ["चक्रवृद्धि", "PUNCH", { frac: 0.08 }], ["कंपाउंडिंग", "PUNCH", { frac: 0.08 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "लंबे#2", mood: "golden", set: room, spec: BUNTY, face: { eyes: "wide", mouth: "grin", brows: "raised" }, pose: { armL: [140, 30], armR: [140, 30] }, dist: 1.8, beats: [["लंबे#2", "PULL", { frac: -0.12, dur: 0.8 }], ["लाखों", "PUNCH", { frac: 0.12 }]], tag: "छोटी रक़म → लाखों (लंबे समय में)", extra: () => <Jar p={[0.4, 0.77, -0.55]} label="लाखों" fill={1} s={1.2} /> }),
    charShot({ at: "बंटी#2", mood: "golden", set: room, spec: BUNTY, face: { eyes: "squint", mouth: "smile", brows: "raised" }, pose: { armR: [100, 70], armRFwd: 60, armL: [12, 30] }, beats: [["बंटी#2", "ORBIT_L", { deg: 14 }], ["तीन", "PUNCH", { frac: 0.1 }]], tag: "हफ़्ते में 3 दिन घर की चाय ☕", extra: () => <Chai p={[0.4, 0.77, -0.5]} s={1.3} /> }),
    yadavShot({ at: "याद", guest: BUNTY, tag: "आदत + समय = सबसे बड़ा जादू", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["जादू", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "जितनी", mood: "day", set: cell, screen: { theme: "green", head: "कब शुरू करें?", box: { text: "आज ✓", sub: "जल्दी = बड़ा फ़ायदा", color: "#1a8a3a" } }, beats: [["जितनी", "PUSH", { frac: 0.12 }], ["फ़ायदा", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
