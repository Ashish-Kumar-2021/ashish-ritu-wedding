"""Original wedding instrumental in Raga Bhupali, synthesised from scratch (no samples).
Run: python3 tools/make_music.py   (needs numpy and ffmpeg)"""
import numpy as np, subprocess, wave, os

SR = 44100
BEAT = 60 / 72
CYCLES = 12
N = int(SR * BEAT * 8 * CYCLES)
rng = np.random.default_rng(14)
SA = 293.66  # D4
SEMI = {'S':0,'R':2,'G':4,'P':7,'D':9}
mix = np.zeros((N, 2))

def freq(n):
    o = n.count("'") - n.count(",")
    return SA * 2 ** (SEMI[n[0]] / 12 + o)

def add(sig, beat, gain, pan=0.0):
    # tails wrap to the start, so the loop has no seam
    i = (int(beat * BEAT * SR) + np.arange(len(sig))) % N
    np.add.at(mix[:, 0], i, sig * gain * np.sqrt((1 - pan) / 2))
    np.add.at(mix[:, 1], i, sig * gain * np.sqrt((1 + pan) / 2))

def env(n, a, r):
    e = np.ones(n)
    na, nr = min(int(a*SR), n//2), min(int(r*SR), n//2)
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return e

def wind(f, prev, dur, partials, vib, breath, attack):
    n = int(dur * SR); t = np.arange(n) / SR
    glide = f * (prev / f) ** np.exp(-t / 0.045)            # meend
    depth = vib * np.clip((t - 0.25) / 0.4, 0, 1)
    ph = 2*np.pi*np.cumsum(glide * (1 + depth*np.sin(2*np.pi*5.4*t))) / SR
    s = sum(a*np.sin(k*ph) for k, a in enumerate(partials, 1) if k*f < 9000)
    noise = np.convolve(rng.standard_normal(n), np.ones(12)/12, 'same')
    return (s/sum(partials) + breath*noise) * env(n, attack, 0.18)

FLUTE = [1, .22, .09, .03]
SHEHNAI = [.55, .8, 1, .75, .6, .42, .3, .2, .14, .09]

def line(phrase, start, kind, gain, pan):
    b = start; prev = None
    for note, beats in phrase:
        if note != '-':
            f = freq(note)
            if kind == 'flute': s = wind(f, prev or f*.94, beats*BEAT+.12, FLUTE, .006, .09, .09)
            else:               s = wind(f, prev or f*.9,  beats*BEAT+.10, SHEHNAI, .011, .025, .07)
            add(s, b, gain, pan); prev = f
        else: prev = None
        b += beats

def santoor(note, beat, gain, pan):
    f = freq(note); n = int(2.2*SR); t = np.arange(n)/SR
    s = sum(a*np.sin(2*np.pi*f*k*d*t)*np.exp(-t*(2.2+k*1.1))
            for k, a in ((1,1),(2,.55),(3,.28),(4,.14),(5,.08)) if k*f < 10000
            for d in (0.9985, 1.0015)) / 3
    s[:80] *= np.linspace(0, 1, 80)
    add(s, beat, gain, pan)

def tanpura(note, beat, gain, pan):
    f = freq(note); n = int(4.5*SR); t = np.arange(n)/SR
    s = sum(np.sin(2*np.pi*f*k*t + k)*(1/k**.8)*(1+.5*np.sin(2*np.pi*(.25+.07*k)*t+k)) for k in range(1, 12))
    add(s*np.exp(-t*.55)*env(n, .08, .8)/5, beat, gain, pan)

def tabla(stroke, beat, gain):
    n = int(.5*SR); t = np.arange(n)/SR
    ring = lambda f, d: sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*d*m) for m, a in ((1,1),(2,.5),(3,.25)))/1.75
    bass = np.sin(2*np.pi*np.cumsum(78 + 32*(1-np.exp(-t*14)))/SR)*np.exp(-t*9)
    slap = rng.standard_normal(n)*np.exp(-t*160)*.25
    s = {'dha': bass*.9 + ring(SA, 11)*.6 + slap, 'ge': bass,
         'na': ring(SA*2, 14) + slap, 'tin': ring(SA*2, 8)*.8,
         'ka': slap*1.6}[stroke]
    s[:60] *= np.linspace(0, 1, 60)
    add(s, beat, gain, .12)

A = [('G',1),('R',.5),('S',.5),('R',1),('G',1),('P',1.5),('G',.5),('D',1),('P',1)]
B = [('G',1),('P',1),('D',1),("S'",2),('D',.5),('P',.5),('G',1),('-',1)]
C = [("S'",1.5),('D',.5),("R'",1),("S'",1),('D',1),('P',.5),('G',.5),('P',2)]
D = [('P',1),('G',1),('R',1),('G',.5),('R',.5),('S',3),('-',1)]
E = [("G'",1.5),("R'",.5),("S'",1),("R'",1),("S'",.5),('D',.5),('P',1),('D',2)]
F = [("S'",1),('D',1),('P',1),('G',1),('R',1),('D,',1),('S',2)]

# 12 cycles of 8 beats: santoor opening, flute, shehnai, duet, return
for phrase, cyc, kind in [(A,2,'flute'),(B,3,'flute'),(C,4,'flute'),(D,5,'flute'),
                          (E,6,'shehnai'),(F,7,'shehnai'),(C,8,'shehnai'),(D,9,'shehnai'),
                          (A,10,'flute'),(D,11,'flute')]:
    line(phrase, cyc*8, kind, .23 if kind == 'flute' else .15, -.2 if kind == 'flute' else .2)
for c in (8, 9):
    line([('G',4),('P',4)] if c == 8 else [('R',4),('S',4)], c*8, 'flute', .08, -.45)

arps = [['S','G','P',"S'",'D','P','G','R'], ['G','P','D',"S'","R'","S'",'D','P']]
for c in range(CYCLES):
    solo = c < 2
    for i in range(16):
        if solo or i % 2 == 0 or (c % 4 == 3 and i > 11):
            n = arps[c % 2][i % 8]
            santoor(n + ("'" if solo and i >= 8 else ''), c*8 + i*.5, .16 if solo else .065, .45 if i % 4 < 2 else .2)
    for j, n in enumerate(['P,','S','S','S,']):
        tanpura(n, c*8 + j*2, .085, -.3 + j*.2)
    if c >= 1:
        for i, s in enumerate(['dha','ge','na','tin','na','ka','tin','na']):  # keherwa
            tabla(s, c*8 + i, .11 if i in (0, 4) else .075)
        tabla('ka', c*8 + 3.5, .04); tabla('ge', c*8 + 6.5, .06)

# soft hall reverb, circular so it also loops
t = np.arange(int(2.0*SR))/SR
for ch in range(2):
    ir = rng.standard_normal(len(t))*np.exp(-t*3.2)
    ir = np.convolve(ir, np.ones(6)/6, 'same'); ir /= np.sqrt(np.sum(ir**2))
    wet = np.fft.irfft(np.fft.rfft(mix[:, ch])*np.fft.rfft(ir, N), N)
    mix[:, ch] = mix[:, ch]*.82 + wet*.28
mix *= .89/np.abs(mix).max()

wav = 'public/music/_tmp.wav'
with wave.open(wav, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',wav,'-af','loudnorm=I=-18:TP=-2:LRA=9',
                '-ar','44100','-b:a','112k','public/music/wedding-theme.mp3'], check=True)
os.remove(wav)
