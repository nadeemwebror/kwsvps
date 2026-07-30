/**
 * Page-turn sound, synthesised in the browser — no audio file to ship or
 * licence. A short burst of white noise swept through a bandpass filter reads
 * as paper: bright at the start (the corner lifting), duller as the sheet
 * falls back down.
 */
let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

const DURATION = 0.26;

function audioContext() {
  if (!ctx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  /* Browsers suspend the context until a user gesture — a flip is one. */
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(audio: AudioContext) {
  if (!noise) {
    const length = Math.ceil(audio.sampleRate * DURATION);
    noise = audio.createBuffer(1, length, audio.sampleRate);
    const channel = noise.getChannelData(0);
    for (let i = 0; i < length; i++) channel[i] = Math.random() * 2 - 1;
  }
  return noise;
}

export function playFlipSound(volume = 0.35) {
  const audio = audioContext();
  if (!audio) return;

  const now = audio.currentTime;

  const source = audio.createBufferSource();
  source.buffer = noiseBuffer(audio);

  /* Sweep down: the "swish" of a sheet passing over the one beneath it. */
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.8;
  band.frequency.setValueAtTime(2200, now);
  band.frequency.exponentialRampToValueAtTime(520, now + DURATION);

  /* Take the hiss off the top so it sounds like paper, not static. */
  const tame = audio.createBiquadFilter();
  tame.type = "lowpass";
  tame.frequency.value = 5200;

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + DURATION);

  source.connect(band).connect(tame).connect(gain).connect(audio.destination);
  source.start(now);
  source.stop(now + DURATION);
}
