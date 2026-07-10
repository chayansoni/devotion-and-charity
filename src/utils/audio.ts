let audioCtx: AudioContext | null = null;
let droneOscs: { osc: OscillatorNode; gain: GainNode }[] = [];
let droneGainNode: GainNode | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a resonant temple bell sound
export function playBellSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // A bell sound is composed of a fundamental frequency and several inharmonic overtones
    const fundamental = 220; // A3
    const partials = [1.0, 1.5, 2.0, 2.5, 3.2, 4.0];
    const gains = [1.0, 0.6, 0.4, 0.3, 0.2, 0.1];

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(0.6, now + 0.01);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);
    masterGain.connect(ctx.destination);

    partials.forEach((ratio, index) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(fundamental * ratio, now);

      // Slightly detune for warm texture
      osc.detune.setValueAtTime(index * 3 - 5, now);

      gainNode.gain.setValueAtTime(gains[index], now);
      // Let higher frequencies decay faster
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + (3.0 / ratio));

      osc.connect(gainNode);
      gainNode.connect(masterGain);

      osc.start(now);
      osc.stop(now + 4.0);
    });
  } catch (err) {
    console.warn("Audio Context blocked or not supported:", err);
  }
}

// Play a sparkling blessing chime
export function playChimeSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(0.4, now + 0.02);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    masterGain.connect(ctx.destination);

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);

      gain.gain.setValueAtTime(0.3, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.8);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 1.0);
    });
  } catch (err) {
    console.warn("Audio error:", err);
  }
}

// Start a continuous, warm spiritual tanpura-like drone
export function startDrone() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    if (droneOscs.length > 0) return; // Already running

    droneGainNode = ctx.createGain();
    // Start very quietly and fade in
    droneGainNode.gain.setValueAtTime(0, now);
    droneGainNode.gain.linearRampToValueAtTime(0.12, now + 2.0);
    droneGainNode.connect(ctx.destination);

    // Warm chord: Root C2 (65.4Hz), C3 (130.8Hz), G3 (196Hz), C4 (261.6Hz)
    const tones = [65.41, 130.81, 196.00, 261.63];
    const types: OscillatorType[] = ["sawtooth", "triangle", "sine", "triangle"];
    const gains = [0.3, 0.4, 0.6, 0.2];

    tones.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      // Filter high buzzy harmonics
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 3, now);

      osc.type = types[index];
      osc.frequency.setValueAtTime(freq, now);
      // Gentle LFO pitch modulation for natural acoustic movement
      osc.detune.setValueAtTime(Math.sin(index) * 8, now);

      oscGain.gain.setValueAtTime(gains[index], now);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(droneGainNode!);

      osc.start(now);
      droneOscs.push({ osc, gain: oscGain });
    });
  } catch (err) {
    console.warn("Could not start drone:", err);
  }
}

// Stop the drone
export function stopDrone() {
  try {
    if (droneGainNode && audioCtx) {
      const now = audioCtx.currentTime;
      droneGainNode.gain.cancelScheduledValues(now);
      droneGainNode.gain.setValueAtTime(droneGainNode.gain.value, now);
      droneGainNode.gain.linearRampToValueAtTime(0, now + 1.0);

      setTimeout(() => {
        droneOscs.forEach(({ osc }) => {
          try {
            osc.stop();
          } catch (e) {}
        });
        droneOscs = [];
        droneGainNode = null;
      }, 1100);
    }
  } catch (err) {
    console.warn("Could not stop drone:", err);
  }
}
