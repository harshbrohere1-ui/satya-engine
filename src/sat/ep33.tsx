// #33 Matrimonial romance scam — anchored to film/public/vo/ep33_matrimonial.words.json
import { BUNTY, PINKY } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const chat = (c: ShotCtx): ScreenSpec => ({ theme: "chat", head: "राहुल ❤️", lines: [["शादी: 14 फ़रवरी 💍", 42], ["Good night jaan 🌙", 34]], stamp: passed(c, ["नहीं"]) ? "नक़ली प्रोफ़ाइल" : undefined });

export const EP33: Plan = {
  accent: ["शादी", "नहीं", "इंजीनियर", "वीडियो", "बहाना", "एयरपोर्ट", "पचास", "हज़ार", "मॉडल", "दिल", "ठगी"],
  shots: [
    phoneShot({ at: "तीन", mood: "lamp", set: room, holder: { spec: PINKY, face: (c) => (passed(c, ["नहीं"]) ? { eyes: "wide", mouth: "o", brows: "worried" } : { eyes: "squint", mouth: "smile", brows: "raised" }) }, screen: chat, beats: [["तीन", "MACRO", { frac: 0.2, dur: 0.5 }], ["शादी", "PUNCH", { frac: 0.1 }], ["नहीं", "SHAKE"]] }),
    phoneShot({ at: "मैट्रिमोनियल", mood: "golden", set: room, screen: { theme: "light", head: "मैट्रिमोनियल · प्रोफ़ाइल", lines: [["राहुल, 31", 46], ["इंजीनियर · विदेश", 38, "#1a5ab8"], ["अच्छा परिवार ✓", 36], ["[शानदार फ़ोटो]", 32]] }, beats: [["मैट्रिमोनियल", "PUSH", { frac: 0.12 }], ["इंजीनियर", "PUNCH", { frac: 0.1 }]], tag: "3 महीने पहले", yaw: 0.15 }),
    charShot({ at: "रोज़", mood: "lamp", set: room, spec: PINKY, phone: true, face: { eyes: "half", mouth: "smile", brows: "raised" }, beats: [["रोज़", "PUSH", { frac: 0.12 }], ["इज़्ज़त", "ORBIT_L", { deg: 12 }]], tag: "रोज़ घंटों बात ❤️" }),
    phoneShot({ at: "पर", mood: "lamp", set: room, screen: { theme: "dark", head: "वीडियो कॉल? ✗", lines: [["\"कैमरा ख़राब है\"", 42, "#ffd34a"], ["\"नेटवर्क कमज़ोर है\"", 42, "#ffd34a"]], stamp: "हमेशा बहाना" }, beats: [["पर", "PUSH", { frac: 0.12 }], ["बहाना", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    phoneShot({ at: "फिर", mood: "lamp", set: room, holder: { spec: PINKY, side: -1, face: { eyes: "wide", mouth: "frown", brows: "worried" } }, screen: { theme: "chat", head: "राहुल ❤️", lines: [["एयरपोर्ट पर फँस गया 😟", 38], ["डॉलर बदलने को", 36], ["अभी ₹50,000 चाहिए", 42, "#e8262e"]] }, beats: [["फिर", "PUSH", { frac: 0.12 }], ["एयरपोर्ट", "PUNCH", { frac: 0.08 }], ["पचास", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "बंटी", mood: "lamp", set: room, spec: BUNTY, phone: true, face: { eyes: "squint", mouth: "flat", brows: "angry" }, beats: [["बंटी", "PUSH", { frac: 0.12 }], ["खोजी", "PUNCH", { frac: 0.1 }]], tag: "फ़ोटो की खोज 🔍" }),
    phoneShot({ at: "वो#3", mood: "lamp", set: room, screen: { theme: "light", head: "फ़ोटो खोज नतीजा", lines: [["एक मॉडल की फ़ोटो", 44, "#e8262e"], ["100+ वेबसाइटों पर", 36]], stamp: "चोरी की फ़ोटो" }, beats: [["वो#3", "PUSH", { frac: 0.12 }], ["मॉडल", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "दीदी#3", mood: "dusk", set: () => <ChawlRoom lamp={0.5} />, spec: PINKY, face: { eyes: "half", mouth: "frown", brows: "worried" }, side: -25, beats: [["दीदी#3", "PUSH", { frac: 0.1, dur: 0.9 }], ["दिल", "ORBIT_R", { deg: 10 }]], tag: "पैसे बचे… दिल टूटा 💔" }),
    yadavShot({ at: "याद", guest: PINKY, tag: "मिलने से पहले पैसे माँगे = ठगी", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ठगी", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "वीडियो#2", mood: "day", set: cell, screen: { theme: "green", head: "सबसे पहले", lines: [["वीडियो कॉल ✓", 46, "#6ae08a"], ["परिवार से मुलाक़ात ✓", 42, "#6ae08a"]] }, beats: [["वीडियो#2", "PUSH", { frac: 0.12 }], ["मुलाक़ात", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
