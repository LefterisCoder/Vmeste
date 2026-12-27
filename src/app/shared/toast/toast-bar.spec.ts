import { TestBed } from '@angular/core/testing';
import { ToastBar } from './toast-bar';
import { Toasts } from './toasts';

describe('ToastBar', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const setup = () => {
    const fixture = TestBed.createComponent(ToastBar);
    const toasts = TestBed.inject(Toasts);
    const element = fixture.nativeElement as HTMLElement;
    const messages = () => {
      fixture.detectChanges();
      return [...element.querySelectorAll('p')].map((toast) => toast.textContent.trim());
    };
    return { element, toasts, messages };
  };

  it('shows a message for a few seconds, in a place that is always there', () => {
    const { element, toasts, messages } = setup();
    expect(messages()).toEqual([]);
    expect(element.getAttribute('role')).toBe('status');
    toasts.show('Milk added');
    expect(messages()).toEqual(['Milk added']);
    vi.advanceTimersByTime(2900);
    expect(messages()).toEqual(['Milk added']);
    vi.advanceTimersByTime(200);
    expect(messages()).toEqual([]);
  });

  it('shows only the last one, for its full time', () => {
    const { toasts, messages } = setup();
    toasts.show('Milk added');
    vi.advanceTimersByTime(2000);
    toasts.show('Eggs added');
    vi.advanceTimersByTime(2000);
    expect(messages()).toEqual(['Eggs added']);
    vi.advanceTimersByTime(1000);
    expect(messages()).toEqual([]);
  });

  it('announces the same message again', () => {
    const { element, toasts, messages } = setup();
    toasts.show('Milk added');
    messages();
    const first = element.querySelector('p');
    toasts.show('Milk added');
    expect(messages()).toEqual(['Milk added']);
    expect(element.querySelector('p')).not.toBe(first);
  });
});
