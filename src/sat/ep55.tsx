// #55 Fake FASTag KYC on the highway — anchored to film/public/vo/ep55_fastag_kyc.words.json
import { Street } from "../demo/Street";
import { BUNTY, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import { CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const road = () => <Street shopSign="टोल प्लाज़ा · 2 km" lamp={0} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;

export const EP55: Plan = {
  accent: ["टोल", "ब्लॉक", "तुरंत", "KYC", "कार्ड", "OTP", "रुको", "चालू", "आराम", "असली", "जल्दबाज़ी"],
  shots: [
    phoneShot({ at: "हाईवे", mood: "day", sky: true, set: road, holder: { spec: SHARMA, p: [0, 0.16, -3.2], face: { eyes: "wide", mouth: "o", brows: "worried" } }, screen: { theme: "light", head: "SMS · FSTAG", lines: [["आपका FASTag ब्लॉक ⚠", 42, "#e8262e"], ["तुरंत KYC करें", 38], ["fastag-kyc.help", 32, "#1a5ab8"]] }, beats: [["हाईवे", "MACRO", { frac: 0.2, dur: 0.5 }], ["ब्लॉक", "PUNCH", { frac: 0.1 }], ["तुरंत", "PUNCH", { frac: 0.08 }]] }),
    charShot({ at: "पीछे", mood: "day", sky: true, set: road, spec: SHARMA, p: [0, 0.16, -3.2], phone: true, face: { eyes: "wide", mouth: "frown", brows: "worried" }, beats: [["पीछे", "PUSH", { frac: 0.12 }], ["घबरा", "SHAKE"]], tag: "पीछे लाइन · आगे टोल" }),
    phoneShot({ at: "मैसेज#2", mood: "day", sky: true, set: road, screen: { theme: "light", head: "FASTag KYC", lines: [["गाड़ी नंबर ____", 38], ["फ़ोन नंबर ____", 38], ["कार्ड डिटेल ____", 40, "#e8262e"]] }, beats: [["मैसेज#2", "PUSH", { frac: 0.12 }], ["कार्ड", "PUNCH", { frac: 0.1 }]], p: [0.2, 1.45, -2.6] }),
    phoneShot({ at: "जल्दी-जल्दी", mood: "day", sky: true, set: road, holder: { spec: SHARMA, p: [0, 0.16, -3.2], side: -1, face: { eyes: "open", mouth: "flat", brows: "worried" } }, screen: { theme: "dark", head: "कार्ड डाला ✓", lines: [["OTP: 771 045", 54, "#ffd34a"]] }, beats: [["जल्दी-जल्दी", "PUSH", { frac: 0.1 }], ["OTP", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "तभी", mood: "day", sky: true, set: road, spec: BUNTY, p: [0, 0.16, -3.2], face: { eyes: "wide", mouth: "open", brows: "angry" }, pose: { armR: [90, 10], armRFwd: 80, armL: [40, 30] }, beats: [["तभी", "PUNCH", { frac: 0.12 }], ["रुको", "SHAKE"]], tag: "रुको! ये लिंक बैंक का नहीं" }),
    phoneShot({ at: "उसने", mood: "day", sky: true, set: road, holder: { spec: BUNTY, p: [0, 0.16, -3.2], face: { eyes: "squint", mouth: "smile", brows: "raised" } }, screen: { theme: "green", head: "बैंक ऐप · FASTag", lines: [["बैलेंस: ₹1,240 ✓", 44, "#6ae08a"], ["टैग: चालू ✓", 48, "#6ae08a"]] }, beats: [["उसने", "PUSH", { frac: 0.1 }], ["चालू", "PUNCH", { frac: 0.1 }]] }),
    charShot({ at: "टोल#3", mood: "golden", sky: true, set: road, spec: SHARMA, p: [0, 0.16, -3.2], face: { eyes: "squint", mouth: "smile", brows: "raised" }, dist: 1.7, beats: [["टोल#3", "ORBIT_L", { deg: 14 }], ["आराम", "PUNCH", { frac: 0.08 }]], tag: "टोल पार ✓" }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "FASTag: सिर्फ़ बैंक की असली ऐप", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["असली", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "जल्दबाज़ी", mood: "day", set: cell, screen: { theme: "red", head: "जल्दबाज़ी वाला मैसेज", box: { text: "ठगी की पहली निशानी" } }, beats: [["जल्दबाज़ी", "PUSH", { frac: 0.12 }], ["निशानी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
