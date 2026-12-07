"use client";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export type SoundEffect = "hover" | "open" | "paper" | "check";

export function playUiSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  switch (effect) {
    case "hover": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.04);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.start(now);
      osc.stop(now + 0.05);
      break;
    }
    case "open": {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.09);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.12);
      break;
    }
    case "paper": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.start(now);
      osc.stop(now + 0.1);
      break;
    }
    case "check": {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(660, now + 0.06);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
      break;
    }
  }
}

/**
 * Synthesizes a cinematic Netflix-documentary-style double bass-hit ("tu-dum")
 * with a warm dark harmonic swell using Web Audio API.
 */
export function playNetflixIntroSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const triggerHit = (startTime: number, baseFreq: number, peakGain: number, duration: number) => {
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(baseFreq * 1.45, startTime);
    sub.frequency.exponentialRampToValueAtTime(baseFreq, startTime + 0.18);

    subGain.gain.setValueAtTime(0.0001, startTime);
    subGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.025);
    subGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(startTime);
    sub.stop(startTime + duration + 0.05);
  };

  // Hit 1 ("TU")
  triggerHit(now + 0.04, 58, 0.24, 0.42);
  // Hit 2 ("DUM" — deeper + longer resonance)
  triggerHit(now + 0.34, 46, 0.32, 1.55);

  // Subtle dark documentary harmonic swell (D minor fifth)
  [146.83, 220.0, 293.66].forEach((freq) => {
    const pad = ctx.createOscillator();
    const padGain = ctx.createGain();
    pad.type = "triangle";
    pad.frequency.setValueAtTime(freq, now + 0.32);
    padGain.gain.setValueAtTime(0.0001, now + 0.32);
    padGain.gain.linearRampToValueAtTime(0.032, now + 0.65);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    pad.connect(padGain);
    padGain.connect(ctx.destination);
    pad.start(now + 0.32);
    pad.stop(now + 2.15);
  });
}
