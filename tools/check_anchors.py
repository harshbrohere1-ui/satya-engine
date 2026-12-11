#!/usr/bin/env python3
"""check_anchors.py PLAN.tsx WORDS.json — every `at: "x"` and beat anchor must exist (with its #occurrence)."""
import json, re, sys
src = open(sys.argv[1]).read(); W = json.load(open(sys.argv[2]))["words"]
norm = lambda s: re.sub(r"[…।,.!?—\"'“”‘’:;]", "", s).strip()
ws = [norm(w["w"]) for w in W]
anchors = re.findall(r'(?<![A-Za-z])at:\s*"([^"]+)"', src) + re.findall(r'\[\s*"([^"]+)",\s*"(?:PUSH|PULL|PUNCH|MACRO|ORBIT_L|ORBIT_R|CRANE_UP|CRANE_DOWN|DOLLY_L|DOLLY_R|TILT_UP|TILT_DOWN|WHIP|SHAKE)"', src) + re.findall(r'c\.at\("([^"]+)"', src)
bad = []
for a in anchors:
    w, _, k = a.partition("#"); k = int(k or 1)
    if ws.count(w) < k: bad.append(a)
print(sys.argv[1], "OK" if not bad else f"MISSING {sorted(set(bad))}", f"({len(anchors)} anchors)")
sys.exit(1 if bad else 0)
