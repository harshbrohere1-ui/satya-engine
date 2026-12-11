#!/usr/bin/env python3
"""sfx.py VIDEO VO.mp3 OUT.wav — builds the sound track: VO + a sub boom on the hook + a whoosh on every cut
(cuts found with ffmpeg scene detection) + a soft riser into the end card. All synthesized (no licensed audio)."""
import re, subprocess, sys
import numpy as np
video, vo, out = sys.argv[1:4]
SR = 48000
cuts = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", subprocess.run(
    ["ffmpeg", "-nostdin", "-i", video, "-vf", "select='gt(scene,0.28)',showinfo", "-f", "null", "-"], capture_output=True, text=True).stderr)]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video], capture_output=True, text=True).stdout)
v = np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", vo, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
n = int(dur * SR) + SR
mix = np.zeros(n, np.float32)
mix[:len(v)] += v[:n]
vpk = float(np.max(np.abs(v))) or 1.0
rng = np.random.default_rng(7)

def lp(x, a):
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s += a[i] * (x[i] - s); y[i] = s
    return y

def add(sig, t, gain):
    i = int(t * SR)
    if i >= n: return
    sig = sig[: n - i]
    mix[i:i + len(sig)] += sig * gain

def whoosh(L=0.45):
    m = int(L * SR); u = np.linspace(0, 1, m)
    env = np.where(u < 0.55, (u / 0.55) ** 2, ((1 - u) / 0.45) ** 1.5)
    w = lp(rng.standard_normal(m).astype(np.float32), 0.02 + 0.25 * env)
    return (w / (np.max(np.abs(w)) + 1e-9) * env).astype(np.float32)

def boom(L=1.2):
    m = int(L * SR); tt = np.arange(m) / SR
    f = 38 + 60 * np.exp(-tt * 9)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2)
    s[: int(0.01 * SR)] += rng.standard_normal(int(0.01 * SR)) * 0.6
    return s.astype(np.float32)

def riser(L=1.5):
    m = int(L * SR); u = np.linspace(0, 1, m)
    w = lp(rng.standard_normal(m).astype(np.float32), 0.01 + 0.3 * u ** 2)
    return (w / (np.max(np.abs(w)) + 1e-9) * u ** 2 * (1 - u ** 8)).astype(np.float32)

add(boom(), 0.0, 0.55 * vpk)
for c in cuts:
    add(whoosh(), max(0, c - 0.25), 0.16 * vpk)
add(riser(), max(0, dur - 3.0), 0.14 * vpk)
mix /= max(1.0, float(np.max(np.abs(mix))) / 0.95)
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", out], input=mix.tobytes(), check=True)
print(f"cuts {len(cuts)}: " + " ".join(f"{c:.2f}" for c in cuts))
