let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambientGain: GainNode | null = null;
let ambientNodes: AudioNode[] = [];
let enabled = true;
let ambientOn = false;

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) {
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = enabled ? 0.9 : 0;
    master.connect(ctx.destination);
  }
  return ctx;
}

export function unlockAudio() {
  const c = ensure();
  if (c?.state === "suspended") void c.resume();
  if (c && enabled && !ambientOn) startAmbient();
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(on ? 0.9 : 0, ctx.currentTime, 0.05);
  if (on) startAmbient();
  else stopAmbient();
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain: number) {
  const c = ensure();
  if (!c || !master || !enabled) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(gain, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  osc.connect(g).connect(master);
  osc.start(c.currentTime + start);
  osc.stop(c.currentTime + start + dur + 0.05);
}

export function chime(kind: "tap" | "discover" | "badge" | "error") {
  if (!enabled) return;
  unlockAudio();
  const c = ensure();
  if (!c) return;
  if (kind === "tap") {
    tone(880, 0, 0.08, "sine", 0.05);
  } else if (kind === "discover") {
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * 0.07, 0.3, "sine", 0.09));
  } else if (kind === "badge") {
    [659.25, 830.61, 987.77, 1318.51].forEach((f, i) => tone(f, i * 0.08, 0.38, "triangle", 0.08));
  } else {
    tone(196, 0, 0.2, "sawtooth", 0.04);
  }
}

export function startAmbient() {
  const c = ctx;
  if (!c || !master || ambientOn || !enabled) return;
  ambientOn = true;

  ambientGain = c.createGain();
  ambientGain.gain.value = 0;
  ambientGain.connect(master);
  ambientGain.gain.setTargetAtTime(0.5, c.currentTime, 1.5);

  const dur = 4;
  const buffer = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  const noise = c.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 420;
  const ng = c.createGain();
  ng.gain.value = 0.05;
  noise.connect(lp).connect(ng).connect(ambientGain);
  noise.start();

  const pad = c.createGain();
  pad.gain.value = 0.022;
  pad.connect(ambientGain);
  [110, 164.81].forEach((f) => {
    const osc = c.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;
    osc.detune.value = f > 120 ? 4 : -3;
    osc.connect(pad);
    osc.start();
    ambientNodes.push(osc);
  });

  const lfo = c.createOscillator();
  lfo.frequency.value = 0.045;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.012;
  lfo.connect(lfoGain).connect(pad.gain);
  lfo.start();

  ambientNodes.push(noise, lfo, pad, ng, lp);
}

export function stopAmbient() {
  if (!ctx || !ambientGain) return;
  ambientGain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
  const nodes = ambientNodes;
  ambientNodes = [];
  ambientOn = false;
  setTimeout(() => nodes.forEach((n) => {
    try {
      (n as OscillatorNode).stop?.();
    } catch {
      /* already stopped */
    }
    try {
      n.disconnect();
    } catch {
      /* noop */
    }
  }), 800);
}
