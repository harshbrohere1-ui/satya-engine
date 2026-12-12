// #22 Hacked friend asks for money — anchored to film/public/vo/ep22_hacked_friend.words.json
import { MUNNI, RAVI, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, CyberCell } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const chat = (lines: [string, number, string?][], stamp?: string): ScreenSpec => ({ theme: "chat", head: "गोलू (पक्का दोस्त)", lines, stamp });

export const EP22: Plan = {
  accent: ["अर्जेंट", "पंद्रह", "हज़ार", "अजीब", "अबे", "कट", "मीटिंग", "बहन", "हैक", "OTP", "आवाज़", "कभी"],
  shots: [
    phoneShot({ at: "भाई", mood: "lamp", set: room, holder: { spec: RAVI, face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: chat([["भाई, बहुत अर्जेंट है 🙏", 40], ["अभी ₹15,000 भेज दे", 44, "#e8262e"], ["शाम को लौटा दूँगा", 36]]), beats: [["भाई", "MACRO", { frac: 0.2, dur: 0.5 }], ["पंद्रह", "PUNCH", { frac: 0.12 }], ["पक्के", "ORBIT_L", { deg: 10 }]] }),
    charShot({ at: "रवि#2", mood: "lamp", set: room, spec: RAVI, phone: true, face: { eyes: "open", mouth: "frown", brows: "worried" }, beats: [["रवि#2", "PUSH", { frac: 0.12 }], ["मुसीबत", "PUNCH", { frac: 0.08 }]], tag: "दोस्त मुसीबत में है!" }),
    phoneShot({ at: "पर", mood: "lamp", set: room, screen: (c) => chat([["पिछले हफ़्ते: \"अबे क्या कर रहा\"", 34], ["आज: \"भाई, अर्जेंट है\"", 34, "#e8262e"]], passed(c, ["अबे"]) ? "अजीब!" : undefined), beats: [["पर", "PUSH", { frac: 0.12 }], ["अबे", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    phoneShot({ at: "कॉल", mood: "lamp", set: room, holder: { spec: RAVI, side: -1, face: { eyes: "squint", mouth: "flat", brows: "angry" } }, screen: { theme: "dark", head: "गोलू को कॉल…", box: { text: "कट गया ✗", color: "#e8262e" } }, beats: [["कॉल", "PUSH", { frac: 0.12 }], ["कट", "SHAKE"]] }),
    phoneShot({ at: "फिर", mood: "lamp", set: room, screen: chat([["कॉल मत कर", 46, "#e8262e"], ["मीटिंग में हूँ", 40], ["बस जल्दी भेज", 44, "#e8262e"]]), beats: [["फिर", "PUSH", { frac: 0.12 }], ["जल्दी", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    charShot({ at: "रवि#3", mood: "lamp", set: room, spec: RAVI, call: true, face: { eyes: "open", mouth: "flat", brows: "raised" }, side: -25, beats: [["रवि#3", "ORBIT_R", { deg: 14 }]], tag: "दोस्त की बहन को कॉल" }),
    charShot({ at: "पता", mood: "golden", set: () => <ChawlRoom lamp={0.8} red={0.3} />, spec: MUNNI, call: true, face: { eyes: "wide", mouth: "o", brows: "raised" }, beats: [["पता", "PUSH", { frac: 0.12 }], ["सो", "PUNCH", { frac: 0.08 }]], notes: [["सो", "\"भैया तो घर पे सो रहे हैं!\""]] }),
    phoneShot({ at: "व्हाट्सऐप", mood: "day", set: cell, screen: { theme: "red", head: "कल रात", lines: [["एक OTP शेयर किया", 42], ["→ WhatsApp हैक", 46, "#ffd34a"]], stamp: "हैक" }, beats: [["व्हाट्सऐप", "PUSH", { frac: 0.12 }], ["हैक", "PUNCH", { frac: 0.1 }], ["OTP", "PUNCH", { frac: 0.08 }]], p: [0.1, 1.3, 0.2] }),
    charShot({ at: "हैकर", mood: "night", set: () => <CallDen />, spec: SCAMMER, phone: true, face: { eyes: "squint", mouth: "smirk", brows: "angry" }, beats: [["हैकर", "ORBIT_L", { deg: 16 }], ["लिस्ट", "PUNCH", { frac: 0.1 }]], tag: "पूरी लिस्ट से पैसे माँग रहा था" }),
    yadavShot({ at: "याद", guest: RAVI, tag: "पैसे का मैसेज? पहले आवाज़ में बात करो", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["आवाज़", "PUNCH", { frac: 0.1 }]] }),
    phoneShot({ at: "व्हाट्सऐप#2", mood: "day", set: cell, screen: { theme: "red", head: "WhatsApp OTP", box: { text: "किसी को नहीं ✗", sub: "दोस्त को भी नहीं" } }, beats: [["व्हाट्सऐप#2", "PUSH", { frac: 0.12 }], ["कभी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
