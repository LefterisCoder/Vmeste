import { TestBed } from '@angular/core/testing';
import { Splash } from './splash';

describe('Splash', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.getElementById('splash')?.remove();
  });

  it('fades out and leaves the page', () => {
    document.body.insertAdjacentHTML('beforeend', '<div id="splash"></div>');
    const splash = TestBed.inject(Splash);

    splash.hide();
    expect(document.getElementById('splash')?.className).toBe('leaving');

    splash.hide();
    vi.runAllTimers();
    expect(document.getElementById('splash')).toBeNull();
  });

  it('does nothing when it is already gone', () => {
    expect(() => TestBed.inject(Splash).hide()).not.toThrow();
  });
});
