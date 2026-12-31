import { isSoundMuted } from "@/lib/sound-preference";

type Click = {
  volume: number;
  // Each tone fades out on its own: [frequency in Hz, level, fade in seconds]
  tones: readonly (readonly [number, number, number])[];
};

const clicks = {
  open: {
    volume: 0.2,
    tones: [
      [1050, 0.8, 0.0021],
      [2000, 0.62, 0.0014],
      [3300, 0.38, 0.0018],
    ],
  },
  close: {
    volume: 0.15,
    tones: [
      [700, 0.68, 0.0023],
      [1300, 0.55, 0.0014],
      [2150, 0.33, 0.0019],
    ],
  },
  // The search box opening: shorter and higher than the other two
  tick: {
    volume: 0.2,
    tones: [
      [2200, 0.86, 0.001],
      [5550, 0.75, 0.0007],
    ],
  },
} satisfies Record<string, Click>;

// Something copied: two soft glass notes, the second starting over the first.
// Matched to chanhdai's copy sound (the "glass" success sound of
// @anaarsonist/ruido, MIT)
const chime = {
  volume: 1,
  duration: 1,
  attack: 0.0025,
  // [start in seconds, frequency in Hz, level, fade in seconds]
  notes: [
    [0, 1046.5, 0.105, 0.099],
    [0.075, 1567.98, 0.056, 0.114],
  ],
} as const;

type SoundName = keyof typeof clicks | "copied";

const DURATION = 0.03;
const NOISE_LEVEL = 0.6;
const NOISE_FADE = 0.0004;

// Seconds the speakers get to wake up before a click plays
const WAKE_TIME = 0.1;
// Milliseconds since the last sound
const KEEP_AWAKE_EVERY = 5_000;
const ASLEEP_AFTER = 25_000;

let context: AudioContext | undefined;
let wakeBuffer: AudioBuffer | undefined;
let lastPlayed = -Infinity;
let readyAt = 0;
const buffers = new Map<SoundName, AudioBuffer>();

export function renderClick(name: keyof typeof clicks, sampleRate: number) {
  const samples = new Float32Array(Math.ceil(sampleRate * DURATION));

  for (let i = 0; i < samples.length; i++) {
    const time = i / sampleRate;
    // A very short burst of noise gives the click its sharp start
    let value =
      (Math.random() * 2 - 1) * NOISE_LEVEL * Math.exp(-time / NOISE_FADE);

    for (const [frequency, level, fade] of clicks[name].tones) {
      value +=
        level * Math.exp(-time / fade) * Math.sin(2 * Math.PI * frequency * time);
    }

    samples[i] = value;
  }

  return samples;
}

export function renderChime(sampleRate: number) {
  const samples = new Float32Array(Math.ceil(sampleRate * chime.duration));

  for (const [start, frequency, level, fade] of chime.notes) {
    for (let i = Math.ceil(start * sampleRate); i < samples.length; i++) {
      const time = i / sampleRate - start;
      const loudness =
        time < chime.attack
          ? time / chime.attack
          : Math.exp(-(time - chime.attack) / fade);
      samples[i] += level * loudness * Math.sin(2 * Math.PI * frequency * time);
    }
  }

  return samples;
}

function play(audio: AudioContext, buffer: AudioBuffer, volume: number, at = 0) {
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  source.buffer = buffer;
  gain.gain.value = volume;
  source.connect(gain).connect(audio.destination);
  source.start(at);
}

// Browsers let the speakers sleep after about 30 seconds of silence, and waking
// them can swallow a click this short. Call this shortly before a likely click.
export function wakeToggleSound() {
  if (isSoundMuted()) return;
  // Browsers block sound before the first interaction with the page
  if (navigator.userActivation?.hasBeenActive === false) return;

  try {
    context ??= new AudioContext();
    const running = context.state === "running";
    if (!running) {
      void context.resume().catch(() => {});
    }

    const idle = running ? performance.now() - lastPlayed : Infinity;
    if (idle < KEEP_AWAKE_EVERY) return;
    if (idle > ASLEEP_AFTER) {
      readyAt = context.currentTime + WAKE_TIME;
    }

    if (!wakeBuffer) {
      const length = Math.ceil(context.sampleRate * WAKE_TIME);
      wakeBuffer = context.createBuffer(1, length, context.sampleRate);
      wakeBuffer.getChannelData(0).fill(1);
    }
    // Far too quiet to hear, but enough to keep the speakers on
    play(context, wakeBuffer, 0.0001);
    lastPlayed = performance.now();
  } catch {
    // No audio available
  }
}

export function playToggleSound(name: SoundName) {
  if (isSoundMuted()) return;
  wakeToggleSound();
  if (!context) return;

  try {
    let buffer = buffers.get(name);
    if (!buffer) {
      const samples =
        name === "copied"
          ? renderChime(context.sampleRate)
          : renderClick(name, context.sampleRate);
      buffer = context.createBuffer(1, samples.length, context.sampleRate);
      buffer.copyToChannel(samples, 0);
      buffers.set(name, buffer);
    }

    const { volume } = name === "copied" ? chime : clicks[name];
    play(context, buffer, volume, readyAt);
    lastPlayed = performance.now();
  } catch {
    // No audio available: everything still works silently
  }
}
