// #19 SIM swap — anchored to film/public/vo/ep19_sim_swap.words.json
import { SCAMMER, SURESH } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, Counter, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const PI_ = Math.PI;
const room = () => <ChawlRoom lamp={1} />;
const den = () => <CallDen />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const noNet = (c: ShotCtx): ScreenSpec => (passed(c, ["शाम"]) ? { theme: "red", head: "शाम 7:10 · Bank", lines: [["खाते से कटे", 40]], box: { text: "₹3,00,000", sub: "3 बार में" } } : { theme: "dark", head: "दोपहर 3:00", lines: [["📶 ✗  No Service", 56, "#ff8a8a"], ["कॉल नहीं · SMS नहीं", 36]] });
const otps = (c: ShotCtx): ScreenSpec => ({ theme: "dark", head: "ठग का फ़ोन · अंकल का नंबर", lines: ([["OTP 482913 · Bank", 38, "#ffd34a"], ["OTP 771045 · UPI", 38, "#ffd34a"], ["Alert: ₹1,00,000 debited", 34, "#ff8a8a"]] as [string, number, string][]).slice(0, 1 + passed(c, ["सारे#2", "उसके"])) });

export const EP19: Plan = {
  accent: ["नेटवर्क", "ग़ायब", "तीन", "लाख", "सिम", "मुफ़्त", "फ़ॉरवर्ड", "कोड", "OTP", "देर", "तुरंत"],
  shots: [
    phoneShot({ at: "दोपहर", mood: "day", set: room, holder: { spec: SURESH, face: (c) => (passed(c, ["शाम"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "open", mouth: "flat", brows: "raised" }) }, screen: noNet, beats: [["दोपहर", "MACRO", { frac: 0.2, dur: 0.5 }], ["ग़ायब", "PUNCH", { frac: 0.1 }], ["तीन#2", "PUNCH", { frac: 0.12 }], ["लाख", "SHAKE"]] }),
    charShot({ at: "सुबह", mood: "golden", set: room, spec: SURESH, call: true, face: { eyes: "open", mouth: "smile", brows: "raised" }, beats: [["सुबह", "PUSH", { frac: 0.12 }], ["मुफ़्त", "PUNCH", { frac: 0.1 }]], tag: "उसी सुबह", notes: [["नया", "\"सर, नया 5G सिम मुफ़्त!\""]] }),
    phoneShot({ at: "अंकल#2", mood: "golden", set: room, holder: { spec: SURESH, side: -1, face: { eyes: "open", mouth: "flat", brows: "raised" } }, screen: (c) => ({ theme: "light", head: "मैसेज फ़ॉरवर्ड करें", lines: [["SIM 8991 0234 7716", 40], ["→ भेजें 121 पर", 40]], stamp: passed(c, ["कोड"]) ? "नया सिम कोड!" : undefined }), beats: [["अंकल#2", "PUSH", { frac: 0.12 }], ["कोड", "PUNCH", { frac: 0.12 }]] }),
    charShot({ at: "अब", mood: "night", set: den, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "angry" }, beats: [["अब", "ORBIT_L", { deg: 16 }], ["ठग", "PUNCH", { frac: 0.1 }]], tag: "अंकल का नंबर → ठग के सिम पर" }),
    phoneShot({ at: "बैंक", mood: "night", set: den, screen: otps, beats: [["बैंक", "PUSH", { frac: 0.12 }], ["सारे#2", "PUNCH", { frac: 0.08 }], ["उसके", "PUNCH", { frac: 0.08 }]], yaw: -0.15 }),
    charShot({ at: "अंकल#4", mood: "lamp", set: () => <ChawlRoom lamp={0.6} />, spec: SURESH, phone: true, face: { eyes: "half", mouth: "frown", brows: "raised" }, side: -20, beats: [["अंकल#4", "PUSH", { frac: 0.12 }], ["कल", "ORBIT_R", { deg: 12 }]], tag: "\"नेटवर्क ख़राब होगा…\"" }),
    charShot({ at: "अगले", mood: "day", set: () => <Counter bill={false} sign="BANK · बैंक" />, spec: SURESH, yaw: PI_, face: { eyes: "wide", mouth: "o", brows: "worried" }, pose: { armL: [60, 90], armLFwd: 40, armR: [60, 90], armRFwd: 40 }, side: 160, beats: [["अगले", "PUSH", { frac: 0.12 }], ["देर", "SHAKE"]], tag: "बहुत देर हो चुकी थी" }),
    yadavShot({ at: "याद", guest: SURESH, tag: "सिम के लिए मैसेज फ़ॉरवर्ड = कभी नहीं", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["फ़ॉरवर्ड#3", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "फ़ोन#2", mood: "day", set: cell, screen: { theme: "green", head: "अचानक नेटवर्क ग़ायब?", lines: [["तुरंत कॉल करो:", 44], ["1. मोबाइल कंपनी", 42, "#6ae08a"], ["2. अपना बैंक", 42, "#6ae08a"]] }, beats: [["फ़ोन#2", "PUSH", { frac: 0.12 }], ["तुरंत", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
