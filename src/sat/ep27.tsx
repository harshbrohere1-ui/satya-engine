// #27 AI voice-clone "Maa, I'm in trouble" — anchored to film/public/vo/ep27_voice_clone.words.json
import { MAA, MUNNI, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CallDen, ChawlRoom, Counter, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={0.8} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP27: Plan = {
  accent: ["बचा", "पुलिस", "पचास", "हज़ार", "वही", "वीडियो", "आराम", "AI", "सेकंड", "कोड", "सीधे"],
  shots: [
    charShot({ at: "माँ", mood: "night", set: room, spec: MAA, call: true, face: { eyes: "wide", mouth: "o", brows: "worried" }, beats: [["माँ", "MACRO", { frac: 0.2, dur: 0.5 }], ["बचा", "PUNCH", { frac: 0.1 }], ["पुलिस", "PUNCH", { frac: 0.1 }]], notes: [["बिल्कुल", "📞 रवि (बेटा) · कॉल चालू"]] }),
    charShot({ at: "फिर", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["पचास", "PUNCH", { frac: 0.1 }]], tag: "\"₹50,000 भेजो, केस बंद\"" }),
    charShot({ at: "माँ#2", mood: "night", set: room, spec: MAA, call: true, face: { eyes: "wide", mouth: "frown", brows: "worried" }, side: -25, beats: [["माँ#2", "PUSH", { frac: 0.12 }], ["गिरते-गिरते", "SHAKE"], ["रोना", "ORBIT_R", { deg: 12 }]], tag: "आवाज़ वही · रोना भी वही" }),
    phoneShot({ at: "पर", mood: "night", set: room, holder: { spec: MUNNI, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "dark", head: "वीडियो कॉल", box: { text: "रवि भैया", sub: "जुड़ रहा है…", color: "#1a8a3a" } }, beats: [["पर", "PUSH", { frac: 0.12 }], ["वीडियो", "PUNCH", { frac: 0.1 }]], tag: "उसी समय…" }),
    charShot({ at: "रवि#3", mood: "day", set: () => <Counter bill={false} sign="ACCOUNTS · ऑफ़िस" />, spec: RAVI, p: [0.4, 0, -0.65], yaw: 0.05, phone: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["रवि#3", "PUSH", { frac: 0.12 }], ["आराम", "ORBIT_L", { deg: 12 }]], tag: "रवि: ऑफ़िस में, आराम से ☕" }),
    phoneShot({ at: "असल", mood: "day", set: cell, screen: { theme: "red", head: "रवि का सोशल मीडिया वीडियो", lines: [["🎙 आवाज़ कॉपी", 44], ["→ AI से नक़ली कॉल", 44, "#ffd34a"]], stamp: "AI नक़ल" }, beats: [["असल", "PUSH", { frac: 0.12 }], ["AI", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
    phoneShot({ at: "आजकल", mood: "day", set: cell, screen: { theme: "dark", head: "आवाज़ की नक़ल के लिए", box: { text: "कुछ सेकंड", sub: "बस इतनी रिकॉर्डिंग", color: "#e8262e" } }, beats: [["आजकल", "PUSH", { frac: 0.12 }], ["सेकंड", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2], yaw: 0.15 }),
    yadavShot({ at: "याद", guest: MAA, tag: "परिवार का सीक्रेट कोड वर्ड रखो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कोड", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "मुसीबत", mood: "day", set: cell, screen: { theme: "green", head: "मुसीबत वाला कॉल?", lines: [["1. कोड वर्ड पूछो", 44, "#6ae08a"], ["2. सीधे उसी को कॉल", 44, "#6ae08a"], ["3. फिर पैसे की बात", 38]] }, beats: [["मुसीबत", "PUSH", { frac: 0.12 }], ["कोड#2", "PUNCH", { frac: 0.08 }], ["सीधे", "PUNCH", { frac: 0.08 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
