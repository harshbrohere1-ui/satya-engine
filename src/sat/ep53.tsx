// #53 Fake franchise offer — anchored to film/public/vo/ep53_fake_franchise.words.json
import { Character3D } from "../inkbeat/char/Character3D";
import { CLERK, PINKY, SCAMMER } from "./cast";
import type { Plan, ShotCtx } from "./Episode";
import type { ScreenSpec } from "./screens";
import { CallDen, ChawlRoom, Counter, CyberCell, DoorGallery } from "./sets";
import { charShot, passed, phoneShot, yadavShot } from "./shots";

const room = () => <ChawlRoom lamp={1} />;
const cell = (c: ShotCtx) => <CyberCell t={c.t} />;
const fees = (c: ShotCtx): ScreenSpec => ({ theme: "red", head: "भेजे गए", lines: ([["रजिस्ट्रेशन  ₹25,000", 36], ["एग्रीमेंट  ₹20,000", 36], ["ट्रेनिंग  ₹30,000", 36], ["सामान  ₹25,000", 36]] as [string, number, string?][]).slice(0, 1 + passed(c, ["एग्रीमेंट", "ट्रेनिंग", "सामान"])) as [string, number, string?][] });

export const EP53: Plan = {
  accent: ["सपना", "लाख", "फ़्रेंचाइज़ी", "पक्की", "अप्रूव", "मुहर", "असली", "नक़ली", "ख़ुद", "ऑफ़िस"],
  shots: [
    charShot({ at: "पिंकी", mood: "dusk", set: () => <DoorGallery locked={false} label="पिंकी ब्यूटी पार्लर?" lamp={0.4} />, spec: PINKY, face: { eyes: "half", mouth: "frown", brows: "worried" }, beats: [["पिंकी", "MACRO", { frac: 0.2, dur: 0.5 }], ["लाख", "PUNCH", { frac: 0.1 }], ["डूब", "SHAKE"]] }),
    phoneShot({ at: "इंटरनेट", mood: "golden", set: room, screen: { theme: "light", head: "Sponsored · GlowUp पार्लर", lines: [["फ़्रेंचाइज़ी लो!", 46, "#c8302a"], ["कम निवेश · पक्की कमाई", 36]] }, beats: [["इंटरनेट", "PUSH", { frac: 0.12 }], ["फ़्रेंचाइज़ी", "PUNCH", { frac: 0.1 }]], yaw: 0.15 }),
    charShot({ at: "वेबसाइट", mood: "night", set: () => <CallDen />, spec: SCAMMER, call: true, face: { eyes: "squint", mouth: "smile", brows: "raised" }, beats: [["वेबसाइट", "PUSH", { frac: 0.12 }], ["अप्रूव", "PUNCH", { frac: 0.1 }]], tag: "\"मैडम, लोकेशन अप्रूव!\"" }),
    phoneShot({ at: "फिर", mood: "golden", set: room, holder: { spec: PINKY, face: { eyes: "open", mouth: "flat", brows: "worried" } }, screen: fees, beats: [["फिर", "PUSH", { frac: 0.1 }], ["एग्रीमेंट", "PUNCH", { frac: 0.06 }], ["ट्रेनिंग", "PUNCH", { frac: 0.06 }], ["सामान", "PUNCH", { frac: 0.06 }]] }),
    phoneShot({ at: "हर", mood: "golden", set: room, screen: { theme: "light", head: "GlowUp Pvt Ltd · अप्रूवल लेटर #3", lines: [["[कंपनी की मुहर]", 40, "#c8302a"]], stamp: "APPROVED" }, beats: [["हर", "PUSH", { frac: 0.12 }], ["मुहर", "PUNCH", { frac: 0.1 }]], yaw: -0.15 }),
    charShot({ at: "जब", mood: "day", set: () => <Counter bill={false} sign="GlowUp · हेड ऑफ़िस" />, spec: PINKY, p: [0.15, 0, 0.9], yaw: 0.25, face: { eyes: "wide", mouth: "o", brows: "worried" }, beats: [["जब", "PUSH", { frac: 0.12 }], ["सुना", "SHAKE"]], tag: "\"आपका नाम? कभी नहीं सुना\"", extra: (c) => <Character3D {...CLERK} position={[-0.1, 0, -0.7]} yaw={0.05} t={c.t + 1} face={{ eyes: "open", mouth: "flat", brows: "raised" }} /> }),
    phoneShot({ at: "वेबसाइट#2", mood: "day", set: cell, screen: { theme: "red", head: "वेबसाइट", lines: [["नक़ली ✗", 52], ["ब्रांड का नाम चोरी", 40, "#ffd34a"]], stamp: "नक़ली" }, beats: [["वेबसाइट#2", "PUSH", { frac: 0.12 }], ["नक़ली", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
    yadavShot({ at: "याद", guest: PINKY, tag: "ब्रांड की असली वेबसाइट के नंबर पर ख़ुद कॉल", beats: [["याद", "PUSH", { frac: 0.14, dur: 0.8 }], ["ख़ुद", "PUNCH", { frac: 0.08 }]] }),
    phoneShot({ at: "ऑफ़िस#2", mood: "day", set: cell, screen: { theme: "green", head: "बड़ी रक़म से पहले", box: { text: "ऑफ़िस जाकर मिलो ✓", color: "#1a8a3a" } }, beats: [["ऑफ़िस#2", "PUSH", { frac: 0.12 }], ["बड़ी", "PUNCH", { frac: 0.1 }]], p: [0.1, 1.3, 0.2] }),
  ],
};
