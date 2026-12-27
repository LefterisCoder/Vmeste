import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Haptic } from './haptic';
import { Haptics } from './haptics';

@Component({
  imports: [Haptic],
  template: `
    <form (submit)="submit($event)">
      <button type="submit" appHaptic [disabled]="disabled" (click)="clicks = clicks + 1">
        Add
      </button>
    </form>
  `,
})
class Host {
  clicks = 0;
  submits = 0;
  disabled = false;

  submit(event: Event): void {
    event.preventDefault();
    this.submits++;
  }
}

function touch(type: string, clientX: number, clientY: number): Event {
  return Object.assign(new Event(type), { touches: [{ clientX, clientY }] });
}

describe('Haptic', () => {
  const pulse = vi.fn();

  function open(needsSwitch: boolean) {
    pulse.mockClear();
    TestBed.configureTestingModule({
      providers: [{ provide: Haptics, useValue: { needsSwitch, pulse } }],
    });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    return {
      host: fixture.componentInstance,
      button: element.querySelector('button')!,
      cover: element.querySelector('input'),
    };
  }

  it('gives a pulse and still submits the form', () => {
    const { host, button, cover } = open(false);
    button.click();
    expect(cover).toBeNull();
    expect(pulse).toHaveBeenCalledOnce();
    expect([host.clicks, host.submits]).toEqual([1, 1]);
  });

  it('passes a tap on the switch on, once', () => {
    const { host, cover } = open(true);
    cover!.dispatchEvent(touch('touchstart', 50, 50));
    cover!.dispatchEvent(touch('touchmove', 53, 52));
    cover!.click();
    expect([host.clicks, host.submits]).toEqual([1, 1]);
    expect(pulse).not.toHaveBeenCalled();
  });

  it('does nothing when the finger was scrolling', () => {
    const { host, cover } = open(true);
    cover!.dispatchEvent(touch('touchstart', 50, 50));
    cover!.dispatchEvent(touch('touchmove', 50, 90));
    cover!.click();
    expect(host.clicks).toBe(0);
    cover!.dispatchEvent(touch('touchstart', 50, 50));
    cover!.click();
    expect(host.clicks).toBe(1);
  });

  it('works from the keyboard on an iPhone too', () => {
    const { host, button } = open(true);
    button.click();
    expect([host.clicks, host.submits]).toEqual([1, 1]);
  });
});
