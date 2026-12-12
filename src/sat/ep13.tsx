// #13 Screen-share "refund" scam — anchored to film/public/vo/ep13_screen_share.words.json
import { SCAMMER, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { Bag, CallDen, ChawlRoom, CyberCell, Headset } from "./sets";
import { charShot, headAt, phoneShot, talk, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const dim = () => <ChawlRoom lamp={0.4} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const SP: [number, number, number] = [0, 0, -0.55];
const headset = () => <Headset head={headAt(SCAMMER, SP)} yaw={0} s={SCAMMER.height / 1.7} />;
const apps = ["WhatsApp खुला…", "Gallery खुली…", "Bank App खुला…"];

export const EP13: Plan = {
  accent: ["अपने", "मिक्सर", "रिफ़ंड", "हेल्प", "ऐप", "कोड", "स्क्रीन", "OTP", "इंटरनेट", "ब्लॉक", "शेयरिंग", "कभी"],
  shots: [
    phoneShot({ at: "शर्मा", mood: "night", set: dim, holder: { spec: SHARMA, face: { eyes: "wide", mouth: "o", brows: "worried", sweat: true } }, screen: { theme: "dark", head: "REMOTE CONTROL", lines: [["फ़ोन अपने आप चल रहा…", 36, "#ff8a8a"]] }, beats: [["शर्मा", "MACRO", { frac: 0.2, dur: 0.5 }], ["अपने#2", "PUNCH", { frac: 0.1 }]], tag: "फ़ोन अपने आप चल रहा!" }),
    phoneShot({ at: "ऐप", mood: "night", set: dim, screen: (c) => ({ theme: "red", head: "REMOTE ACCESS", lines: [[apps[Math.floor((c.t - c.start) * 2.2) % 3], 46], ["मैसेज पढ़े जा रहे…", 36]] }), beats: [["ऐप", "PUSH", { frac: 0.12 }], ["मैसेज", "PUNCH", { frac: 0.08 }]] }),
    charShot({ at: "आधा", mood: "golden", set: room, spec: SHARMA, face: { eyes: "squint", mouth: "frown", brows: "angry" }, pose: { armL: [40, 100], armLFwd: 60, armR: [12, 30] }, dist: 1.8, beats: [["आधा", "PULL", { frac: -0.12, dur: 0.8 }], ["ख़राब", "PUSH", { frac: 0.12 }]], tag: "आधा घंटा पहले · मिक्सर ख़राब", extra: () => <Bag p={[0.4, 0.77, -0.55]} c="#c8302a" text="MIXER" /> }),
    charShot({ at: "रिफ़ंड", mood: "golden", set: room, spec: SHARMA, call: true, face: { eyes: "open", mouth: "smile", brows: "raised" }, side: -20, beats: [["रिफ़ंड", "PUSH", { frac: 0.12 }], ["कंपनी", "ORBIT_R", { deg: 12 }]], notes: [["सर", "\"मैं कंपनी के सपोर्ट से बोल रहा हूँ\""]] }),
    charShot({ at: "रिफ़ंड#2", mood: "night", set: () => <CallDen />, spec: SCAMMER, p: SP, yaw: 0, face: (c) => ({ eyes: "squint", mouth: talk(c.t, "smirk"), brows: "raised" }), pose: { armL: [30, 90], armLFwd: 60, armR: [40, 100], armRFwd: 50 }, beats: [["रिफ़ंड#2", "PUSH", { frac: 0.12 }], ["हेल्प", "PUNCH", { frac: 0.1 }]], tag: "\"बस एक हेल्प ऐप…\"", extra: headset }),
    phoneShot({ at: "ऐप#3", mood: "lamp", set: room, holder: { spec: SHARMA, side: -1, face: { eyes: "open", mouth: "flat", brows: "raised" } }, screen: { theme: "light", head: "HELP DESK ऐप", lines: [["आपका कोड:", 34, "#5a5f70"], ["482 917", 64]], box: { text: "SHARE SCREEN", color: "#1a73e8" } }, beats: [["ऐप#3", "PUSH", { frac: 0.12 }], ["कोड", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "अब", mood: "night", set: () => <CallDen />, spec: SCAMMER, p: SP, yaw: 0, face: { eyes: "squint", mouth: "grin", brows: "angry" }, pose: { armL: [30, 90], armLFwd: 60, armR: [40, 100], armRFwd: 50 }, side: 35, beats: [["अब", "ORBIT_L", { deg: 18 }], ["कंप्यूटर", "PUSH", { frac: 0.12 }]], tag: "पूरी स्क्रीन उसके कंप्यूटर पर", extra: headset }),
    phoneShot({ at: "वो", mood: "night", set: dim, screen: { theme: "red", head: "BANK APP", lines: [["OTP: 573920 (पढ़ लिया)", 32]], box: { text: "−₹40,000", sub: "निकाल रहा है…" } }, beats: [["वो", "PUSH", { frac: 0.12 }], ["OTP", "PUNCH", { frac: 0.08 }], ["पैसे", "SHAKE"]] }),
    charShot({ at: "शर्मा#3", mood: "night", set: dim, spec: SHARMA, phone: true, glow: 4, face: { eyes: "angry", mouth: "yell", brows: "angry" }, side: 30, beats: [["शर्मा#3", "PUSH", { frac: 0.15 }], ["इंटरनेट", "PUNCH", { frac: 0.12 }], ["बैंक#2", "ORBIT_R", { deg: 14 }]], tag: "इंटरनेट बंद · बैंक को कॉल" }),
    phoneShot({ at: "समय", mood: "lamp", set: room, holder: { spec: SHARMA, face: { eyes: "half", mouth: "smile", brows: "worried" } }, screen: { theme: "green", head: "BANK", lines: [["खाता ब्लॉक ✓", 54, "#6ae08a"], ["बड़ा नुक़सान बचा", 40]] }, beats: [["समय", "PUSH", { frac: 0.12 }], ["ब्लॉक", "PUNCH", { frac: 0.1 }]] }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "स्क्रीन शेयरिंग ऐप — कभी मत डालो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["शेयरिंग", "PUNCH", { frac: 0.08 }], ["कभी", "ORBIT_R", { deg: 12 }]] }),
    phoneShot({ at: "असली", mood: "day", set: cell, screen: { theme: "red", head: "\"रिफ़ंड के लिए स्क्रीन दिखाइए\"", lines: [["असली कंपनी कभी नहीं माँगती", 34]], stamp: "FRAUD" }, beats: [["असली", "PUSH", { frac: 0.12 }], ["स्क्रीन#3", "PUNCH", { frac: 0.12 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
