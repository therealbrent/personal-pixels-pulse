export const CELEBRATION_DURATION_MS = 1600;

export function celebrationParticleCount(width: number, reducedMotion: boolean) {
  return reducedMotion ? 0 : width < 640 ? 14 : 24;
}

const chords = [
  [523.25, 659.25, 783.99], [440, 554.37, 659.25],
  [493.88, 622.25, 739.99], [587.33, 739.99, 880],
  [392, 493.88, 587.33], [349.23, 440, 523.25],
];
export function celebrationChord(index: number) {
  return chords[((Math.trunc(index) % chords.length) + chords.length) % chords.length];
}

// Called directly from a user gesture, never on mount or while scrolling.
export function playCaseStudySound(index: number) {
  const Audio = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Audio) return;
  let context: AudioContext | undefined;
  try {
    context = new Audio();
    const ctx = context;
    const schedule = () => {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.value = 0.055;
      master.connect(ctx.destination);
      celebrationChord(index).forEach((frequency, note) => {
        const oscillator = ctx.createOscillator();
        const envelope = ctx.createGain();
        const start = now + note * 0.065;
        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;
        oscillator.connect(envelope);
        envelope.connect(master);
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(1, start + 0.012);
        envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.24);
        oscillator.start(start);
        oscillator.stop(start + 0.25);
        if (note === 2) oscillator.onended = () => { void ctx.close().catch(() => {}); };
      });
    };
    if (ctx.state === 'suspended') void ctx.resume().then(schedule).catch(() => ctx.close());
    else schedule();
  } catch { if (context) void context.close().catch(() => {}); }
}
