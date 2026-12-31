let context: AudioContext | undefined;

/** One flap: a few milliseconds of noise, dying away. */
function createFlap(audio: BaseAudioContext) {
  const length = Math.round(audio.sampleRate * 0.022);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < length; i++)
    samples[i] = (Math.random() * 2 - 1) * Math.exp((-7 * i) / length);
  return buffer;
}

/**
 * Soft clatter of a split-flap board: `moving` gives, step by step, the share
 * of letters still turning, so that the sound fades as they stop. Silent when
 * the visitor has turned sounds off.
 */
export function playFlaps(moving: number[], step: number) {
  if (localStorage.getItem("sound") === "off" || !window.AudioContext) return;
  context ??= new AudioContext();
  void context.resume();

  const flap = createFlap(context);
  const output = context.createGain();
  output.gain.value = 0.12;
  output.connect(context.destination);

  moving.forEach((share, index) => {
    // Two flaps per step, slightly out of time, as the letters are many.
    for (const offset of [0, 0.5]) {
      const source = context!.createBufferSource();
      const tone = context!.createBiquadFilter();
      const volume = context!.createGain();
      const time = (index + offset + Math.random() * 0.25) * (step / 1000);

      source.buffer = flap;
      tone.type = "bandpass";
      tone.frequency.value = 1500 + Math.random() * 900;
      tone.Q.value = 1.2;
      volume.gain.value = Math.sqrt(share) * (0.7 + Math.random() * 0.3);
      source.connect(tone).connect(volume).connect(output);
      source.start(context!.currentTime + time);
    }
  });
}
