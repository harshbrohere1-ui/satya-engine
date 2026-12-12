// #46 Fake income-tax refund SMS (Budget day) — anchored to film/public/vo/ep46_tax_refund_sms.words.json
import { MUNNI, SHARMA } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { ChawlRoom, CyberCell } from "./sets";
import { charShot, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const sms = (link: boolean): ScreenSpec => ({ theme: "light", head: "SMS · ITD-RFND", lines: [["₹15,000 टैक्स रिफ़ंड मंज़ूर ✓", 36, "#1a8a3a"], ["बैंक खाता वेरिफ़ाई करें", 34], ...(link ? ([["incometax-refund.verify.top", 30, "#1a5ab8"]] as [string, number, string][]) : [])] });

export const EP46: Plan = {
  accent: ["बजट", "पंद्रह", "हज़ार", "रिफ़ंड", "लिंक", "पासवर्ड", "सरकार", "सही", "अपने-आप", "कभी", "ऑफ़िशियल"],
  shots: [
    phoneShot({ at: "बजट", mood: "day", set: room, holder: { spec: SHARMA, face: { eyes: "wide", mouth: "smile", brows: "raised" } }, screen: sms(false), beats: [["बजट", "MACRO", { frac: 0.2, dur: 0.5 }], ["पंद्रह", "PUNCH", { frac: 0.1 }], ["वेरिफ़ाई", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "और", mood: "day", set: room, screen: sms(true), beats: [["और", "PUSH", { frac: 0.12 }], ["लिंक", "PUNCH", { frac: 0.12 }]], yaw: 0.15 }),
    charShot({ at: "शर्मा#2", mood: "golden", set: room, spec: SHARMA, phone: true, face: { eyes: "squint", mouth: "grin", brows: "raised" }, beats: [["शर्मा#2", "PUSH", { frac: 0.12 }], ["उम्मीद", "ORBIT_L", { deg: 12 }]], tag: "इस साल रिफ़ंड आना ही था!" }),
    phoneShot({ at: "लिंक#2", mood: "day", set: room, screen: { theme: "light", head: "INCOME TAX REFUND", lines: [["बैंक का नाम ____", 36], ["कार्ड नंबर ____", 36], ["नेट बैंकिंग पासवर्ड ____", 36, "#e8262e"]] }, beats: [["लिंक#2", "PUSH", { frac: 0.12 }], ["सरकारी", "ORBIT_R", { deg: 8 }], ["पासवर्ड", "PUNCH", { frac: 0.12 }]], yaw: -0.15 }),
    charShot({ at: "पासवर्ड#2", mood: "day", set: room, spec: MUNNI, face: { eyes: "open", mouth: "open", brows: "raised" }, pose: { armR: [90, 10], armRFwd: 80, armL: [12, 30] }, beats: [["पासवर्ड#2", "PUSH", { frac: 0.12 }], ["क्यों", "PUNCH", { frac: 0.1 }]], notes: [["पापा", "\"पापा, सरकार पासवर्ड क्यों माँगेगी?\""]] }),
    charShot({ at: "शर्मा#3", mood: "day", set: room, spec: SHARMA, phone: true, face: { eyes: "wide", mouth: "flat", brows: "raised" }, side: -25, beats: [["शर्मा#3", "PUNCH", { frac: 0.1 }], ["सही", "ORBIT_R", { deg: 10 }]], tag: "सवाल सही था ✋" }),
    phoneShot({ at: "असली", mood: "day", set: cell, screen: { theme: "green", head: "असली टैक्स रिफ़ंड", box: { text: "अपने-आप ✓", sub: "उसी खाते में जो रिटर्न में दिया", color: "#1a8a3a" } }, beats: [["असली", "PUSH", { frac: 0.12 }], ["अपने-आप", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: SHARMA, tag: "टैक्स विभाग लिंक भेजकर पासवर्ड नहीं माँगता", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["कभी", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "रिफ़ंड#4", mood: "day", set: cell, screen: { theme: "green", head: "रिफ़ंड स्टेटस", box: { text: "ऑफ़िशियल पोर्टल", sub: "ख़ुद लॉगिन करके", color: "#1a8a3a" } }, beats: [["रिफ़ंड#4", "PUSH", { frac: 0.12 }], ["ऑफ़िशियल", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
