import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';

const BEEPS_EVERY_MS = 1500;
/** Seconds from the start of a group, and the height of the tone. */
const BEEPS = [
  [0, 880],
  [0.22, 880],
  [0.44, 1175],
] as const;
const BEEP_SECONDS = 0.16;
const VOLUME = 0.6;

/** Safari only. With `playback` a sound is also heard on a silenced iPhone. */
interface AudioSession {
  type: string;
}

/** Beeps until it is stopped. Made by the browser itself, so there is no file to load. */
@Service()
export class AlarmSound {
  readonly #window = inject(DOCUMENT).defaultView;
  #context: AudioContext | undefined;
  #interval: ReturnType<typeof setInterval> | undefined;

  /** Browsers only allow sound after a tap, so call this from one, before the alarm. */
  unlock(): void {
    if (this.#window && 'AudioContext' in this.#window) {
      this.#context ??= new AudioContext();
      this.#resume();
    }
  }

  start(): void {
    if (this.#interval === undefined && this.#context) {
      // Only while it rings, because it pauses the music of other apps.
      this.#setSession('playback');
      this.#resume();
      this.#beep();
      this.#interval = setInterval(() => this.#beep(), BEEPS_EVERY_MS);
    }
  }

  stop(): void {
    if (this.#interval !== undefined) {
      clearInterval(this.#interval);
      this.#interval = undefined;
      this.#setSession('auto');
    }
  }

  #beep(): void {
    const context = this.#context;
    if (context?.state !== 'running') {
      // After a phone call, for example. The next beep tries again.
      this.#resume();
      return;
    }
    for (const [delay, frequency] of BEEPS) {
      const start = context.currentTime + delay;
      const end = start + BEEP_SECONDS;
      const tone = new OscillatorNode(context, { type: 'square', frequency });
      const volume = new GainNode(context, { gain: 0 });
      // Not at once, because that clicks.
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(VOLUME, start + 0.01);
      volume.gain.setValueAtTime(VOLUME, end - 0.03);
      volume.gain.linearRampToValueAtTime(0, end);
      tone.connect(volume).connect(context.destination);
      tone.start(start);
      tone.stop(end);
    }
  }

  #resume(): void {
    if (this.#context && this.#context.state !== 'running') {
      this.#context.resume().catch(() => undefined);
    }
  }

  #setSession(type: string): void {
    const session = (this.#window?.navigator as { audioSession?: AudioSession } | undefined)
      ?.audioSession;
    if (session) {
      session.type = type;
    }
  }
}
