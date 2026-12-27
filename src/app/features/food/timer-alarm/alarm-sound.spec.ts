import { TestBed } from '@angular/core/testing';
import { AlarmSound } from './alarm-sound';

describe('AlarmSound', () => {
  const tones: number[] = [];
  const node = { connect: (next: unknown) => next, start: () => undefined, stop: () => undefined };
  const context = {
    state: 'suspended',
    currentTime: 0,
    destination: {},
    resume: async () => {
      await Promise.resolve();
      context.state = 'running';
    },
  };

  beforeEach(() => {
    vi.useFakeTimers();
    tones.length = 0;
    context.state = 'suspended';
    vi.stubGlobal(
      'AudioContext',
      vi.fn(function () {
        return context;
      }),
    );
    vi.stubGlobal(
      'OscillatorNode',
      vi.fn(function (_: unknown, { frequency }: OscillatorOptions) {
        tones.push(frequency ?? 0);
        return node;
      }),
    );
    vi.stubGlobal(
      'GainNode',
      vi.fn(function () {
        const gain = { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() };
        return { ...node, gain };
      }),
    );
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('repeats until it is stopped', () => {
    const sound = TestBed.inject(AlarmSound);
    sound.unlock();
    context.state = 'running';
    sound.start();
    sound.start();
    expect(tones.length).toBe(3);
    vi.advanceTimersByTime(3000);
    expect(tones.length).toBe(9);
    sound.stop();
    vi.advanceTimersByTime(9000);
    expect(tones.length).toBe(9);
  });

  it('goes on after an interruption', async () => {
    const sound = TestBed.inject(AlarmSound);
    sound.unlock();
    await vi.advanceTimersByTimeAsync(0);
    context.state = 'interrupted';
    sound.start();
    expect(tones.length).toBe(0);
    await vi.advanceTimersByTimeAsync(1500);
    expect(tones.length).toBe(3);
    sound.stop();
  });

  it('is silent when nothing was tapped', () => {
    const sound = TestBed.inject(AlarmSound);
    sound.start();
    expect(tones.length).toBe(0);
    sound.stop();
  });
});
