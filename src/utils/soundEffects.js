// Pure Web Audio API Music Box & Sound Effects Synthesizer
// Provides a warm, magical music-box lullaby (Twinkle Twinkle Little Star melody)
// and sparkle sound effects without needing external audio files.

let audioCtx = null;
let isPlaying = false;
let currentTimer = null;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a single music-box chime note
function playChimeNote(freq, time, duration = 1.2, volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Pure sine wave for celesta / music box bell character
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, time);

  // Soft overtone
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2.01, time);

  // ADSR Envelope: instant strike with long dreamy exponential decay
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(volume, time + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

  gain2.gain.setValueAtTime(0, time);
  gain2.gain.linearRampToValueAtTime(volume * 0.25, time + 0.015);
  gain2.gain.exponentialRampToValueAtTime(0.0001, time + duration * 0.6);

  osc.connect(gain);
  osc2.connect(gain2);
  gain.connect(ctx.destination);
  gain2.connect(ctx.destination);

  osc.start(time);
  osc2.start(time);
  osc.stop(time + duration);
  osc2.stop(time + duration);
}

// Twinkle Twinkle Little Star frequencies (C5 octave music box)
const NOTE_FREQS = {
  C: 523.25,
  D: 587.33,
  E: 659.25,
  F: 698.46,
  G: 783.99,
  A: 880.00,
  B: 987.77,
  C6: 1046.50
};

const LULLABY_SEQUENCE = [
  { note: 'C', beats: 1 }, { note: 'C', beats: 1 },
  { note: 'G', beats: 1 }, { note: 'G', beats: 1 },
  { note: 'A', beats: 1 }, { note: 'A', beats: 1 },
  { note: 'G', beats: 2 },
  { note: 'F', beats: 1 }, { note: 'F', beats: 1 },
  { note: 'E', beats: 1 }, { note: 'E', beats: 1 },
  { note: 'D', beats: 1 }, { note: 'D', beats: 1 },
  { note: 'C', beats: 2 },
  { note: 'G', beats: 1 }, { note: 'G', beats: 1 },
  { note: 'F', beats: 1 }, { note: 'F', beats: 1 },
  { note: 'E', beats: 1 }, { note: 'E', beats: 1 },
  { note: 'D', beats: 2 },
  { note: 'G', beats: 1 }, { note: 'G', beats: 1 },
  { note: 'F', beats: 1 }, { note: 'F', beats: 1 },
  { note: 'E', beats: 1 }, { note: 'E', beats: 1 },
  { note: 'D', beats: 2 },
];

export function startLullabyMusic() {
  const ctx = getAudioContext();
  if (!ctx) return;
  isPlaying = true;

  let stepIndex = 0;
  const tempoMs = 540; // Gentle storybook tempo

  function scheduleNext() {
    if (!isPlaying) return;
    const current = LULLABY_SEQUENCE[stepIndex];
    const freq = NOTE_FREQS[current.note];
    playChimeNote(freq, ctx.currentTime, current.beats * 0.9, 0.08);

    stepIndex = (stepIndex + 1) % LULLABY_SEQUENCE.length;
    currentTimer = setTimeout(scheduleNext, current.beats * tempoMs);
  }

  scheduleNext();
}

export function stopLullabyMusic() {
  isPlaying = false;
  if (currentTimer) {
    clearTimeout(currentTimer);
    currentTimer = null;
  }
}

export function toggleLullabyMusic() {
  if (isPlaying) {
    stopLullabyMusic();
    return false;
  } else {
    startLullabyMusic();
    return true;
  }
}

// Sparkle sound effect for candle lighting and wishes
export function playSparkleSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const sparkleNotes = [783.99, 987.77, 1046.50, 1318.51, 1567.98];
  sparkleNotes.forEach((freq, idx) => {
    playChimeNote(freq, now + idx * 0.09, 0.8, 0.07);
  });
}
