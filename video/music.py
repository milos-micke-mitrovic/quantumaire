"""Synthesised soundtrack for the shorts (numpy only, so it is ours —
no licence questions). The hits follow the clip's cuts (window.__CUTS__ in
the template, passed by render.mjs); without --cuts it uses the scale
clip's timing (15 items, one every 1.9 s).

  python3 video/music.py out.wav [duration] [--cuts 0,1.9,...] [--outro 28.5]

Layers: ambient pad (Bm–G–D–A; one chord per cut, or per two cuts when
cuts are quick), a bell on each cut that climbs a D-major pentatonic, a
soft heartbeat pulse and ticks that build up, a whoosh into every change,
and a big final chord + sub boom on the outro.
"""
import argparse
import wave

import numpy as np

SR = 44100
ap = argparse.ArgumentParser()
ap.add_argument("out", nargs="?", default="music.wav")
ap.add_argument("duration", nargs="?", type=float)
ap.add_argument("--cuts")
ap.add_argument("--outro", type=float)
args = ap.parse_args()
CUTS = [float(x) for x in args.cuts.split(",")] if args.cuts else [i * 1.9 for i in range(15)]
N = len(CUTS)
PER = float(np.median(np.diff(CUTS))) if N > 1 else 2.0  # typical gap between cuts
OUTRO = args.outro if args.outro is not None else CUTS[-1] + PER
OUT = args.out
DUR = args.duration if args.duration else OUTRO + 3.2
rng = np.random.default_rng(7)
n = int(DUR * SR)
L = np.zeros(n)
R = np.zeros(n)


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def add(sig, start, pan=0.0, gain=1.0):
    i = int(start * SR)
    if i >= n:
        return
    sig = sig[: n - i] * gain
    L[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    R[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))


def one_pole(x, a):
    y = np.empty_like(x)
    acc = 0.0
    for k in range(len(x)):
        acc += a * (x[k] - acc)
        y[k] = acc
    return y


# --- pad -------------------------------------------------------------------
CHORDS = [  # midi notes (bass + three voices)
    [35, 59, 62, 66],  # Bm
    [31, 59, 62, 67],  # G
    [38, 57, 62, 66],  # D
    [33, 57, 61, 64],  # A
]
chord_starts = CUTS[:: 2 if PER < 3 else 1]
for ci, t0 in enumerate(chord_starts):
    notes = CHORDS[ci % 4]
    nxt = chord_starts[ci + 1] if ci + 1 < len(chord_starts) else OUTRO
    length = nxt - t0 + 1.6
    t = np.arange(int(length * SR)) / SR
    env = np.minimum(1, t / 1.0) * np.minimum(1, (length - t) / 1.6)
    env = np.clip(env, 0, 1) ** 1.5
    build = 0.55 + 0.45 * (t0 / OUTRO)
    for vi, m in enumerate(notes):
        f = hz(m)
        v = np.zeros_like(t)
        for det in (-0.12, 0.0, 0.13):  # light chorus
            ff = f * 2 ** (det / 12)
            v += np.sin(2 * np.pi * ff * t + rng.random() * 6) + 0.25 * np.sin(4 * np.pi * ff * t)
        g = 0.05 if vi == 0 else 0.028
        add(v * env, t0 - 0.3 if t0 > 0 else 0, pan=(vi - 1.5) * 0.35, gain=g * build)

# --- bells (one per item, climbing) -----------------------------------------
PENTA = [57, 59, 62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90]
for i in range(N):
    f = hz(PENTA[round(i * (len(PENTA) - 1) / max(N - 1, 1)) if N < len(PENTA) else min(i, len(PENTA) - 1)])
    t = np.arange(int(2.2 * SR)) / SR
    env = np.minimum(1, t / 0.004) * np.exp(-t / 0.55)
    s = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.0 * f * t) * np.exp(-t / 0.3)
         + 0.12 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t / 0.15))
    add(s * env, CUTS[i] + 0.02, pan=0.25 * np.sin(i * 1.7), gain=0.11 - 0.002 * i)
    # soft echo a fifth up, a moment later
    add(np.sin(2 * np.pi * f * 1.5 * t) * env * 0.5, CUTS[i] + 0.02 + min(PER, 1.9) / 4, pan=-0.3, gain=0.05)

# --- pulse + ticks (build-up) ---------------------------------------------
beat = PER / max(1, round(PER / 0.95))  # ~63 bpm pulse that divides the cut length
t = np.arange(int(0.45 * SR)) / SR
kick = np.sin(2 * np.pi * (48 + 60 * np.exp(-t / 0.03)) * t) * np.exp(-t / 0.16)
tick_t = np.arange(int(0.06 * SR)) / SR
noise = rng.standard_normal(len(tick_t))
tick = (noise - one_pole(noise, 0.25)) * np.exp(-tick_t / 0.012)
for k in range(int(OUTRO / beat)):
    tb = k * beat
    prog = tb / OUTRO
    if prog >= 0.13:
        add(kick, tb, gain=0.10 + 0.12 * prog)
    if prog >= 0.26:
        for half in (0.5, 0.75) if prog > 0.55 else (0.5,):
            add(tick, tb + half * beat, pan=0.4 if half == 0.5 else -0.4, gain=0.035 + 0.04 * prog)

# --- whooshes into each change -----------------------------------------------
wl = 0.5
wt = np.arange(int(wl * SR)) / SR
for i, tc in enumerate(CUTS[1:] + [OUTRO], start=1):
    x = rng.standard_normal(len(wt))
    sweep = one_pole(x, 0.02) * 6 + 0.25 * (x - one_pole(x, 0.3))
    env = (wt / wl) ** 2.2 * np.minimum(1, (wl - wt) / 0.05)
    add(sweep * env, tc - wl + 0.02, pan=0.5 * np.cos(i), gain=0.05)

# --- outro: final D chord + sub boom -------------------------------------
t = np.arange(int((DUR - OUTRO) * SR)) / SR
env = np.minimum(1, t / 0.02) * np.exp(-t / 1.6)
for m, g in ((26, 0.12), (38, 0.07), (50, 0.05), (57, 0.04), (62, 0.04), (66, 0.035), (69, 0.03), (74, 0.025)):
    f = hz(m)
    add((np.sin(2 * np.pi * f * t) + 0.2 * np.sin(4 * np.pi * f * t)) * env, OUTRO + 0.02, gain=g)
boom = np.sin(2 * np.pi * (36 + 40 * np.exp(-t / 0.08)) * t) * np.exp(-t / 0.9)
add(boom, OUTRO + 0.02, gain=0.25)

# --- reverb (FFT convolution with decaying noise) --------------------------
def reverb(x, seed):
    r = np.random.default_rng(seed)
    it = np.arange(int(2.4 * SR)) / SR
    ir = r.standard_normal(len(it)) * np.exp(-it / 0.55)
    ir = one_pole(ir, 0.35)
    m = len(x) + len(ir)
    y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[: len(x)]
    return y


wetL, wetR = reverb(L, 1), reverb(R, 2)
L2 = L + 0.35 * wetL / (np.max(np.abs(wetL)) / np.max(np.abs(L)))
R2 = R + 0.35 * wetR / (np.max(np.abs(wetR)) / np.max(np.abs(R)))

# fade in/out, normalise
fade = np.ones(n)
fi, fo = int(0.05 * SR), int(0.6 * SR)
fade[:fi] = np.linspace(0, 1, fi)
fade[-fo:] = np.linspace(1, 0, fo)
st = np.stack([L2 * fade, R2 * fade], axis=1)
st *= 0.89 / np.max(np.abs(st))
pcm = (st * 32767).astype("<i2")
with wave.open(OUT, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote", OUT, f"{DUR:.1f} s")
