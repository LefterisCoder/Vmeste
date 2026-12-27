import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { keepScreenAwake } from './keep-screen-awake';

const wanted = signal(false);

@Component({ selector: 'app-test', template: '' })
class Test {
  constructor() {
    keepScreenAwake(wanted);
  }
}

describe('keepScreenAwake', () => {
  afterEach(() => {
    Reflect.deleteProperty(navigator, 'wakeLock');
  });

  it('holds the lock only while it is wanted, and asks again when the app comes back', async () => {
    const release = vi.fn(async () => undefined);
    const request = vi.fn(async () => ({ release }));
    Object.defineProperty(navigator, 'wakeLock', { value: { request }, configurable: true });
    const fixture = TestBed.createComponent(Test);
    await fixture.whenStable();
    expect(request).not.toHaveBeenCalled();

    wanted.set(true);
    await fixture.whenStable();
    expect(request).toHaveBeenCalledTimes(1);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(request).toHaveBeenCalledTimes(2);

    wanted.set(false);
    await fixture.whenStable();
    expect(release).toHaveBeenCalled();
    document.dispatchEvent(new Event('visibilitychange'));
    expect(request).toHaveBeenCalledTimes(2);
  });
});
