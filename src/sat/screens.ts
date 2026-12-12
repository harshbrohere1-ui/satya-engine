// Phone screen UIs drawn on a canvas (cached per kind+state). Fonts: Poppins with Noto Sans Devanagari fallback.
import * as THREE from "three";
import { canvasTex } from "../inkbeat/core/kit";

export type ScreenKind = "crime" | "vcall" | "parcel" | "demand" | "nolaw" | "upi" | "chat" | "listing" | "call" | "otp" | "fraud" | "balance" | "rule" | "leak" | "sms" | "allow" | "credit" | "fee" | "threat" | "stop" | "deleted" | "notify" | "home" | "photo";
export const F = (w: number, px: number) => `${w} ${px}px Poppins, Deva, sans-serif`;
const W = 540;
const H = 1100;

const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};
const text = (g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, col: string, w = 800, align: CanvasTextAlign = "center", maxW = W - 60) => {
  g.fillStyle = col;
  g.textAlign = align;
  g.textBaseline = "middle";
  let fs = px;
  g.font = F(w, fs);
  while (g.measureText(s).width > maxW && fs > 10) {
    fs *= 0.94;
    g.font = F(w, fs);
  }
  g.fillText(s, x, y);
};
const status = (g: CanvasRenderingContext2D, dark: boolean) => {
  text(g, "9:41", 50, 34, 26, dark ? "#ffffff" : "#1a1a22", 700, "left");
  g.fillStyle = dark ? "#ffffff" : "#1a1a22";
  for (let i = 0; i < 4; i++) g.fillRect(420 + i * 12, 40 - i * 5, 8, 8 + i * 5);
  rr(g, 475, 24, 40, 20, 5);
  g.fill();
};
/** a cartoon avatar (the hero's photo): head + shoulders, no real likeness */
const avatar = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number, bg = "#f5c46a") => {
  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = bg;
  g.fillRect(cx - r, cy - r, r * 2, r * 2);
  g.fillStyle = "#2b4a8a";
  g.beginPath();
  g.ellipse(cx, cy + r * 0.95, r * 0.8, r * 0.55, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#c98a62";
  g.beginPath();
  g.ellipse(cx, cy - r * 0.05, r * 0.38, r * 0.45, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#2a2026";
  g.beginPath();
  g.ellipse(cx, cy - r * 0.38, r * 0.4, r * 0.2, 0, Math.PI, Math.PI * 2);
  g.fill();
  g.fillRect(cx - r * 0.14, cy - r * 0.08, r * 0.06, r * 0.08);
  g.fillRect(cx + r * 0.08, cy - r * 0.08, r * 0.06, r * 0.08);
  g.restore();
};
const bubble = (g: CanvasRenderingContext2D, y: number, h: number, lines: [string, number, string][], bg: string, left = true) => {
  g.fillStyle = bg;
  rr(g, left ? 30 : 90, y, 420, h, 26);
  g.fill();
  let yy = y + 20;
  lines.forEach(([s, px, col]) => {
    text(g, s, left ? 60 : 120, yy + px * 0.6, px, col, 800, "left", 380);
    yy += px * 1.35;
  });
};
const button = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, label: string, bg: string, fg: string, hot = 0) => {
  g.fillStyle = bg;
  rr(g, x, y, w, h, h / 2);
  g.fill();
  if (hot) {
    g.strokeStyle = "#ffffff";
    g.lineWidth = 8;
    rr(g, x - 8, y - 8, w + 16, h + 16, h / 2 + 8);
    g.stroke();
  }
  text(g, label, x + w / 2, y + h / 2 + 2, h * 0.42, fg, 800, "center", w - 20);
};

const cop = (g: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
  g.fillStyle = "#b89a62";
  g.beginPath();
  g.ellipse(cx, cy + r * 1.15, r * 1.1, r * 0.7, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#8e5a3c";
  g.beginPath();
  g.ellipse(cx, cy, r * 0.5, r * 0.6, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#8a7048";
  g.fillRect(cx - r * 0.6, cy - r * 0.75, r * 1.2, r * 0.3);
  g.fillStyle = "#1a1a22";
  g.fillRect(cx - r * 0.25, cy - r * 0.05, r * 0.12, r * 0.08);
  g.fillRect(cx + r * 0.13, cy - r * 0.05, r * 0.12, r * 0.08);
  g.fillRect(cx - r * 0.22, cy + r * 0.2, r * 0.44, r * 0.07);
};
const draw: Record<ScreenKind, (g: CanvasRenderingContext2D, s: number) => void> = {
  crime: (g, s) => {
    g.fillStyle = s === 2 ? "#14331f" : "#2a1414";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, s === 2 ? "CALL ENDED ✓" : s === 1 ? "12:47:03" : "INCOMING CALL…", W / 2, 140, 36, "#ffd0d0", 700);
    cop(g, W / 2, 340, 110);
    text(g, "MUMBAI CRIME BRANCH", W / 2, 560, 40, "#ffffff");
    text(g, "+91 XXXXX XX990", W / 2, 620, 30, "#c8a0a0", 700);
    if (s === 2) text(g, "बंटी ने फ़ोन काटा", W / 2, 760, 44, "#6ae08a");
  },
  vcall: (g, s) => {
    g.fillStyle = "#3a3a48";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#c8b890";
    g.fillRect(0, 0, W, 760);
    text(g, "POLICE STATION", W / 2, 120, 40, "#3a2a1a");
    cop(g, W / 2, 380, 170);
    g.fillStyle = "#e8262e";
    rr(g, 30, 30, 120, 50, 12);
    g.fill();
    text(g, "● LIVE", 90, 56, 28, "#ffffff");
    g.fillStyle = "#1a1a22";
    rr(g, 30, 790, W - 60, 120, 20);
    g.fill();
    text(g, s ? "कैमरा बंद = सीधे जेल!" : "कैमरा बंद मत करना!", W / 2, 850, 42, "#ff5a5a");
  },
  parcel: (g) => {
    g.fillStyle = "#2a1414";
    g.fillRect(0, 0, W, H);
    status(g, true);
    g.fillStyle = "#c8945a";
    rr(g, 120, 180, 300, 240, 20);
    g.fill();
    g.fillStyle = "#8a5a32";
    g.fillRect(255, 180, 30, 240);
    text(g, "आपके नाम पार्सल", W / 2, 500, 44, "#ffffff");
    g.fillStyle = "#e8262e";
    rr(g, 60, 560, W - 120, 130, 24);
    g.fill();
    text(g, "DRUGS ⚠", W / 2, 628, 80, "#ffffff");
  },
  demand: (g) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    bubble(g, 150, 330, [["\"जाँच के लिए", 36, "#1a1a22"], ["₹2,00,000", 76, "#e8262e"], ["इस खाते में", 36, "#1a1a22"], ["भेजिए\"", 36, "#1a1a22"]], "#ffffff");
    text(g, "A/c 50XXXXXXX812", W / 2, 560, 34, "#5a5f70", 700);
  },
  nolaw: (g) => {
    g.fillStyle = "#14223a";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "DIGITAL ARREST", W / 2, 300, 62, "#ffffff");
    g.save();
    g.translate(W / 2, 520);
    g.rotate(-0.18);
    g.strokeStyle = "#e8262e";
    g.lineWidth = 14;
    rr(g, -230, -80, 460, 160, 20);
    g.stroke();
    text(g, "क़ानून में नहीं", 0, 4, 66, "#e8262e");
    g.restore();
    text(g, "कॉल काटो · 1930", W / 2, 760, 50, "#6ae08a");
  },
  upi: (g, s) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "UPI · भुगतान अनुरोध", W / 2, 110, 32, "#1a1a22");
    g.fillStyle = "#ffffff";
    rr(g, 30, 160, W - 60, 300, 26);
    g.fill();
    text(g, "ख़रीदार (अज्ञात)", W / 2, 210, 30, "#5a5f70", 700);
    text(g, "₹8,000", W / 2, 300, 90, "#1a1a22");
    g.fillStyle = "#1a73e8";
    rr(g, 150, 370, 240, 70, 35);
    g.fill();
    text(g, "PAY", W / 2, 406, 44, "#ffffff");
    if (s >= 2) {
      g.strokeStyle = "#e8262e";
      g.lineWidth = 10;
      g.beginPath();
      g.ellipse(W / 2, 405, 160, 62, 0, 0, Math.PI * 2);
      g.stroke();
      text(g, "PAY = पैसे जाएँगे!", W / 2, 520, 44, "#e8262e");
      text(g, "RECEIVE नहीं ✗", W / 2, 590, 44, "#e8262e");
    } else {
      text(g, "UPI PIN डालिए", W / 2, 520, 36, "#1a1a22");
      for (let i = 0; i < 4; i++) {
        g.fillStyle = i < (s === 1 ? 3 : 0) ? "#1a1a22" : "#c8ccd4";
        g.beginPath();
        g.arc(W / 2 - 105 + i * 70, 590, 18, 0, Math.PI * 2);
        g.fill();
      }
    }
    if (s === 3) {
      g.fillStyle = "#e8262e";
      rr(g, 40, 660, W - 80, 160, 26);
      g.fill();
      text(g, "PIN डाला =", W / 2, 710, 44, "#ffffff");
      text(g, "पैसा गया ✗", W / 2, 775, 50, "#ffffff");
      return;
    }
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "✓"];
    keys.forEach((k, i) => {
      const x = 90 + (i % 3) * 180;
      const y = 700 + Math.floor(i / 3) * 95;
      if (k) text(g, k, x, y, 50, "#1a1a22", 700);
    });
  },
  chat: (g) => {
    g.fillStyle = "#e8ddd0";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#1a7a5a";
    g.fillRect(0, 0, W, 170);
    status(g, true);
    text(g, "ख़रीदार", W / 2, 120, 38, "#ffffff");
    bubble(g, 220, 170, [["फ़ोन पसंद है 👍".replace(" 👍", ""), 36, "#1a1a22"], ["अभी पेमेंट भेजता हूँ", 36, "#1a1a22"]], "#ffffff");
    bubble(g, 420, 110, [["रिक्वेस्ट चेक करो", 34, "#1a1a22"]], "#ffffff");
  },
  listing: (g) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "बेचो · SELL", W / 2, 110, 34, "#1a1a22");
    g.fillStyle = "#2a2d35";
    rr(g, 170, 170, 200, 360, 26);
    g.fill();
    g.fillStyle = "#3a6ad0";
    rr(g, 185, 190, 170, 320, 18);
    g.fill();
    text(g, "पुराना फ़ोन", W / 2, 600, 50, "#1a1a22");
    text(g, "₹8,000", W / 2, 680, 70, "#1a8a3a");
    text(g, "विज्ञापन LIVE ✓", W / 2, 770, 36, "#1a73e8");
  },
  call: (g, s) => {
    g.fillStyle = s === 2 ? "#3a1414" : "#14223a";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, s === 2 ? "CALL ENDED" : s === 1 ? "04:12" : "INCOMING CALL…", W / 2, 140, 34, "#c8d0ff", 700);
    g.fillStyle = "#2a5ad0";
    g.beginPath();
    g.arc(W / 2, 330, 110, 0, Math.PI * 2);
    g.fill();
    text(g, "BANK", W / 2, 335, 56, "#ffffff");
    text(g, "BANK HELPLINE", W / 2, 510, 46, "#ffffff");
    text(g, "+91 98XXX XX210", W / 2, 570, 30, "#9aa4d0", 700);
    if (s === 1) {
      g.fillStyle = "#e8262e";
      rr(g, 40, 640, W - 80, 170, 26);
      g.fill();
      text(g, "पिंकी शर्मा", W / 2, 690, 40, "#ffffff");
      text(g, "A/c XXXX4521", W / 2, 760, 40, "#ffffff");
    }
    if (s === 0) {
      g.fillStyle = "#e8262e";
      g.beginPath();
      g.arc(150, 900, 60, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#1a8a3a";
      g.beginPath();
      g.arc(W - 150, 900, 60, 0, Math.PI * 2);
      g.fill();
      text(g, "✆", 150, 900, 60, "#ffffff", 400);
      text(g, "✆", W - 150, 900, 60, "#ffffff", 400);
    }
    if (s === 2) text(g, "✓ फ़ोन काटा", W / 2, 760, 56, "#6ae08a");
  },
  otp: (g, s) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "BANK", W / 2, 110, 34, "#1a1a22");
    g.fillStyle = "#ffffff";
    rr(g, 30, 170, W - 60, 480, 26);
    g.fill();
    text(g, "आपका OTP है:", 60, 230, 34, "#1a1a22", 700, "left");
    text(g, "482913", W / 2, 330, 100, "#1a1a22");
    if (s > 0) {
      g.fillStyle = "#e8262e";
      rr(g, 50, 420, W - 100, 200, 22);
      g.fill();
    }
    text(g, "इसे किसी के साथ", W / 2, 475, 38, s > 0 ? "#ffffff" : "#5a5f70");
    text(g, "शेयर न करें", W / 2, 555, 52, s > 0 ? "#ffffff" : "#5a5f70");
  },
  fraud: (g) => {
    g.fillStyle = "#14223a";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "\"OTP बता दीजिए…\"", W / 2, 300, 50, "#ffffff");
    g.save();
    g.translate(W / 2, 560);
    g.rotate(-0.2);
    g.strokeStyle = "#e8262e";
    g.lineWidth = 16;
    rr(g, -220, -90, 440, 180, 20);
    g.stroke();
    text(g, "FRAUD", 0, 6, 120, "#e8262e");
    g.restore();
    text(g, "फ़ोन काटो · 1930", W / 2, 820, 50, "#6ae08a");
  },
  balance: (g, s) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "BANK · बैलेंस", W / 2, 110, 34, "#1a1a22");
    if (s === 2) {
      bubble(g, 170, 290, [["सैलरी आई", 34, "#1a1a22"], ["₹35,000", 72, "#1a8a3a"], ["CREDITED ✓", 36, "#1a8a3a"]], "#ffffff");
      return;
    }
    g.fillStyle = "#ffffff";
    rr(g, 40, 200, W - 80, 340, 30);
    g.fill();
    text(g, "उपलब्ध बैलेंस", W / 2, 260, 34, "#5a5f70");
    text(g, s === 1 ? "₹0" : "₹1,200", W / 2, 380, 120, "#e8262e");
    text(g, s === 1 ? "महीने के आख़िर में" : "बिल: ₹40,000", W / 2, 480, 36, "#1a1a22");
  },
  rule: (g, s) => {
    g.fillStyle = "#14331f";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "सैलरी ₹35,000", W / 2, 180, 46, "#ffffff");
    g.fillStyle = "#6ae08a";
    rr(g, 40, 260, W - 80, 230, 30);
    g.fill();
    text(g, "10% पहले अलग", W / 2, 330, 48, "#14331f");
    text(g, "₹3,500 → बचत", W / 2, 420, 56, "#14331f");
    if (s > 0) text(g, "ख़र्च बाद में ✓", W / 2, 580, 46, "#ffffff");
  },
  leak: (g, s) => {
    g.fillStyle = "#101320";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "LOAN RECOVERY", W / 2, 120, 34, "#ff5a5a");
    avatar(g, W / 2, 360, 170);
    g.fillStyle = "#e8262e";
    rr(g, 30, 590, W - 60, 230, 30);
    g.fill();
    text(g, s > 0 ? "247" : "...", W / 2, 670, 110, "#ffffff");
    text(g, "CONTACTS को भेजा गया", W / 2, 770, 40, "#ffffff");
    for (let i = 0; i < 5; i++) {
      g.fillStyle = "#1e2338";
      rr(g, 30, 860 + i * 46, W - 60, 38, 12);
      g.fill();
      text(g, ["माँ ✓", "पिंकी दीदी ✓", "शर्मा जी ✓", "ऑफ़िस ग्रुप ✓", "+243 और ✓"][i], 60, 879 + i * 46, 24, "#c8d0ff", 700, "left");
    }
  },
  photo: (g) => {
    g.fillStyle = "#16182a";
    g.fillRect(0, 0, W, H);
    status(g, true);
    bubble(g, 140, 130, [["अज्ञात नंबर", 26, "#9aa4d0"], ["फ़ोटो देखो", 34, "#ffffff"]], "#262b48");
    avatar(g, W / 2, 520, 190);
    g.fillStyle = "#e8262e";
    rr(g, 40, 760, W - 80, 110, 20);
    g.fill();
    text(g, "LOAN FRAUD ⚠", W / 2, 815, 50, "#ffffff");
  },
  notify: (g, s) => {
    g.fillStyle = "#0e1a2a";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "WhatsApp", W / 2, 120, 30, "#6ae08a");
    avatar(g, W / 2, 330, 120, ["#f5c46a", "#9ad0f5", "#f59ad0"][s % 3]);
    bubble(g, 500, 200, [["रवि ने लोन लिया है!", 34, "#ffffff"], ["पैसे वापस नहीं किए ⚠", 30, "#ffb0b0"]], "#203a2c");
  },
  home: (g) => {
    g.fillStyle = "#1a2450";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "9:41", W / 2, 220, 120, "#ffffff", 700);
  },
  sms: (g, s) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "संदेश", W / 2, 110, 34, "#1a1a22");
    bubble(g, 170, 330, [["INSTA LOAN", 40, "#e8262e"], ["बिना काग़ज़", 46, "#1a1a22"], ["5 मिनट में लोन!", 46, "#1a1a22"], ["₹5,000 तुरंत", 40, "#1a8a3a"]], "#ffffff");
    button(g, 60, 560, W - 120, 100, "अभी DOWNLOAD करो", "#1a8a3a", "#ffffff", s);
    text(g, "bit.ly/insta-loan-5min", W / 2, 720, 28, "#3d5fbf", 700);
  },
  allow: (g, s) => {
    g.fillStyle = "#2a2f45";
    g.fillRect(0, 0, W, H);
    status(g, true);
    const items = ["CONTACTS", "GALLERY", "SMS + CALLS"];
    const icons = ["☎", "▦", "✉"];
    const i = Math.min(2, Math.max(0, s - 1));
    g.fillStyle = "#ffffff";
    rr(g, 40, 300, W - 80, 520, 36);
    g.fill();
    text(g, icons[i], W / 2, 400, 90, "#1a1a22", 400);
    text(g, `INSTA LOAN को`, W / 2, 500, 36, "#1a1a22");
    text(g, `${items[i]} की अनुमति दें?`, W / 2, 560, 40, "#e8262e");
    button(g, 70, 660, 180, 90, "DENY", "#e6e8ee", "#5a5f70");
    button(g, 290, 660, 180, 90, "ALLOW", "#1a73e8", "#ffffff", s > 0 ? 1 : 0);
    text(g, `${i + 1} / 3`, W / 2, 870, 30, "#c8d0ff", 700);
  },
  credit: (g) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "BANK", W / 2, 110, 34, "#1a1a22");
    bubble(g, 170, 290, [["A/c XX4521 में", 34, "#1a1a22"], ["₹3,500", 72, "#1a8a3a"], ["CREDITED ✓", 36, "#1a8a3a"]], "#ffffff");
    text(g, "लोन: ₹5,000", W / 2, 520, 44, "#1a1a22");
  },
  fee: (g) => {
    g.fillStyle = "#f2f4f8";
    g.fillRect(0, 0, W, H);
    status(g, false);
    text(g, "लोन: ₹5,000", W / 2, 180, 44, "#1a1a22");
    text(g, "मिले: ₹3,500", W / 2, 260, 44, "#1a8a3a");
    g.fillStyle = "#e8262e";
    rr(g, 40, 340, W - 80, 220, 30);
    g.fill();
    text(g, "−₹1,500", W / 2, 420, 84, "#ffffff");
    text(g, "प्रोसेसिंग फ़ीस", W / 2, 510, 40, "#ffffff");
    text(g, "7 दिन में लौटाओ: ₹5,000", W / 2, 640, 34, "#e8262e");
  },
  threat: (g, s) => {
    g.fillStyle = "#1a0808";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "अज्ञात नंबर", W / 2, 110, 30, "#ff9a9a");
    bubble(g, 170, 200, [["₹12,000", 70, "#ff3a3a"], ["आज ही लौटाओ…", 38, "#ffffff"]], "#3a1414");
    if (s > 0) bubble(g, 400, 270, [["वरना तुम्हारी", 38, "#ffffff"], ["फ़ोटो सबको", 46, "#ff3a3a"], ["जाएगी", 46, "#ff3a3a"]], "#3a1414");
    if (s > 1) avatar(g, W / 2, 860, 120, "#ff8a8a");
  },
  stop: (g) => {
    g.fillStyle = "#2a2f45";
    g.fillRect(0, 0, W, H);
    status(g, true);
    g.fillStyle = "#ffffff";
    rr(g, 40, 260, W - 80, 440, 36);
    g.fill();
    text(g, "!", W / 2, 360, 90, "#1a1a22", 400);
    text(g, "LOAN APP माँग रहा है:", W / 2, 460, 34, "#1a1a22");
    text(g, "CONTACTS", W / 2, 530, 56, "#e8262e");
    g.strokeStyle = "#e8262e";
    g.lineWidth = 34;
    g.beginPath();
    g.moveTo(90, 220);
    g.lineTo(W - 90, 740);
    g.moveTo(W - 90, 220);
    g.lineTo(90, 740);
    g.stroke();
    g.fillStyle = "#e8262e";
    rr(g, 70, 800, W - 140, 140, 70);
    g.fill();
    text(g, "STOP", W / 2, 872, 70, "#ffffff");
  },
  deleted: (g) => {
    g.fillStyle = "#14331f";
    g.fillRect(0, 0, W, H);
    status(g, true);
    text(g, "✓", W / 2, 380, 220, "#6ae08a");
    text(g, "APP DELETED", W / 2, 600, 56, "#ffffff");
    text(g, "शिकायत दर्ज: 1930", W / 2, 690, 40, "#6ae08a");
  },
};

const screenMats = new Map<string, THREE.MeshBasicMaterial>();
export const screenMat = (kind: ScreenKind, s = 0, glow = 0.95) => {
  const key = `${kind}|${s}|${glow}`;
  let m = screenMats.get(key);
  if (!m) {
    if (screenMats.size > 60) screenMats.clear();
    const tex = canvasTex(`scr|${kind}|${s}`, W, H, (g) => draw[kind](g, s));
    m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(glow, glow, glow) });
    screenMats.set(key, m);
  }
  return m;
};

/** a data-driven phone screen: header, optional avatar, text lines, an alert box, a rotated stamp */
export type ScreenSpec = {
  theme?: "light" | "dark" | "red" | "green" | "chat";
  head?: string;
  avatar?: string;
  lines?: [string, number, string?][];
  box?: { text: string; sub?: string; color?: string };
  stamp?: string;
  foot?: string;
  qr?: boolean;
};
const THEMES = { light: ["#f2f4f8", "#1a1a22"], dark: ["#14223a", "#ffffff"], red: ["#2a1010", "#ffffff"], green: ["#14331f", "#ffffff"], chat: ["#e8ddd0", "#1a1a22"] } as const;
const drawSpec = (g: CanvasRenderingContext2D, sp: ScreenSpec) => {
  const [bg, fg] = THEMES[sp.theme ?? "light"];
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  if (sp.theme === "chat") {
    g.fillStyle = "#1a7a5a";
    g.fillRect(0, 0, W, 170);
  }
  status(g, sp.theme !== "light");
  if (sp.head) text(g, sp.head, W / 2, 120, 34, sp.theme === "chat" ? "#ffffff" : fg);
  let y = 210;
  if (sp.avatar) {
    avatar(g, W / 2, y + 110, 110, sp.avatar);
    y += 260;
  }
  if (sp.qr) {
    g.fillStyle = "#ffffff";
    g.fillRect(W / 2 - 150, y - 20, 300, 300);
    g.fillStyle = "#1a1a22";
    for (let i = 0; i < 21; i++)
      for (let j = 0; j < 21; j++) {
        const corner = (i < 7 && j < 7) || (i > 13 && j < 7) || (i < 7 && j > 13);
        const on = corner ? (i % 6 === 0 || j % 6 === 0 || (i % 7 > 1 && i % 7 < 5 && j % 7 > 1 && j % 7 < 5)) : Math.sin(i * 12.9898 + j * 78.233) * 43758.5453 % 1 > 0.5;
        if (on) g.fillRect(W / 2 - 136 + i * 13, y - 6 + j * 13, 13, 13);
      }
    y += 320;
  }
  for (const [s, px, col] of sp.lines ?? []) {
    if (sp.theme === "chat") {
      g.fillStyle = "#ffffff";
      rr(g, 30, y - px * 0.5 - 14, W - 60, px + 28, 18);
      g.fill();
    }
    text(g, s, W / 2, y, px, col ?? fg);
    y += px * 1.5 + (sp.theme === "chat" ? 16 : 0);
  }
  if (sp.box) {
    y += 20;
    g.fillStyle = sp.box.color ?? "#e8262e";
    rr(g, 40, y, W - 80, sp.box.sub ? 200 : 140, 26);
    g.fill();
    text(g, sp.box.text, W / 2, y + (sp.box.sub ? 70 : 70), 64, "#ffffff");
    if (sp.box.sub) text(g, sp.box.sub, W / 2, y + 150, 38, "#ffffff");
    y += sp.box.sub ? 230 : 170;
  }
  if (sp.foot) text(g, sp.foot, W / 2, Math.max(y + 40, 900), 36, sp.theme === "light" || sp.theme === "chat" ? "#3d5fbf" : "#9ae0ff", 700);
  if (sp.stamp) {
    g.save();
    g.translate(W / 2, 560);
    g.rotate(-0.22);
    g.strokeStyle = "#e8262e";
    g.lineWidth = 14;
    rr(g, -230, -85, 460, 170, 20);
    g.stroke();
    text(g, sp.stamp, 0, 4, 90, "#e8262e", 800, "center", 420);
    g.restore();
  }
};
export const specMat = (sp: ScreenSpec, glow = 0.95) => {
  const key = `spec|${JSON.stringify(sp)}|${glow}`;
  let m = screenMats.get(key);
  if (!m) {
    if (screenMats.size > 60) screenMats.clear();
    const tex = canvasTex(key, W, H, (g) => drawSpec(g, sp));
    m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: new THREE.Color(glow, glow, glow) });
    screenMats.set(key, m);
  }
  return m;
};
