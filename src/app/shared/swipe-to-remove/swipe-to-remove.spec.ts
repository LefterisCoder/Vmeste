import { Component, signal } from '@angular/core';
import { PageDriver } from '../../../testing/page-driver';
import { SwipeToRemove } from './swipe-to-remove';

@Component({
  imports: [SwipeToRemove],
  template: `
    <app-swipe-to-remove text="Remove" label="Remove milk" (removed)="removed.set(removed() + 1)">
      <button type="button" (click)="tapped.set(tapped() + 1)">Milk</button>
    </app-swipe-to-remove>
    <p>removed {{ removed() }}, tapped {{ tapped() }}</p>
  `,
})
class TestPage {
  readonly removed = signal(0);
  readonly tapped = signal(0);
}

describe('SwipeToRemove', () => {
  let page: PageDriver;
  let row: HTMLElement;

  beforeEach(async () => {
    page = await PageDriver.open(TestPage);
    row = page.element.querySelector<HTMLElement>('app-swipe-to-remove') ?? page.element;
    row.setPointerCapture = () => undefined;
    // jsdom has no layout.
    Object.defineProperty(row, 'offsetWidth', { value: 400 });
    Object.defineProperty(row.querySelector('app-haptic-button'), 'offsetWidth', { value: 100 });
  });

  /** Moves a finger and lets go, followed by the click that browsers send after it. */
  const swipe = async (left: number, down = 0) => {
    const button = page.button('Milk');
    const send = (type: string, clientX: number, clientY: number) =>
      button.dispatchEvent(
        new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 1, clientX, clientY }),
      );
    send('pointerdown', 300, 100);
    send('pointermove', 300 - left / 2, 100 + down / 2);
    send('pointermove', 300 - left, 100 + down);
    send('pointerup', 300 - left, 100 + down);
    await page.click(button);
  };
  const isOpen = () => row.classList.contains('uncovered');

  it('uncovers the button with a short swipe, and closes with a tap', async () => {
    await swipe(80);
    expect(isOpen()).toBe(true);
    expect(page.text).toContain('removed 0, tapped 0');
    await swipe(0);
    expect(isOpen()).toBe(false);
    expect(page.text).toContain('removed 0, tapped 0');
  });

  it('closes when something else is touched', async () => {
    await swipe(80);
    document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await page.settle();
    expect(isOpen()).toBe(false);
  });

  it('removes with a long swipe, once', async () => {
    await swipe(250);
    expect(page.text).toContain('removed 1, tapped 0');
  });

  it('removes with the button', async () => {
    await page.click(page.button('Remove milk'));
    expect(page.text).toContain('removed 1');
  });

  it('leaves taps, small swipes, swipes to the right and scrolling alone', async () => {
    await swipe(3);
    expect(page.text).toContain('tapped 1');
    await swipe(30);
    await swipe(-200);
    expect(isOpen()).toBe(false);
    await swipe(120, 200);
    expect(isOpen()).toBe(false);
    expect(page.text).toContain('removed 0');
  });

  it('keeps the browser from scrolling with a swipe, but not with anything else', () => {
    const move = (clientX: number, clientY: number) => {
      const pointer = { bubbles: true, isPrimary: true, pointerId: 1 };
      row.dispatchEvent(
        new PointerEvent('pointerdown', { ...pointer, clientX: 300, clientY: 100 }),
      );
      row.dispatchEvent(new PointerEvent('pointermove', { ...pointer, clientX, clientY }));
      const touch = new Event('touchmove', { bubbles: true, cancelable: true });
      row.dispatchEvent(touch);
      return touch.defaultPrevented;
    };
    expect(move(200, 100)).toBe(true);
    expect(move(300, 200)).toBe(false);
  });
});
