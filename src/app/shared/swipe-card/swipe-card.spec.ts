import { Component, signal } from '@angular/core';
import { PageDriver, stubAnimate } from '../../../testing/page-driver';
import { SwipeCard } from './swipe-card';

@Component({
  imports: [SwipeCard],
  template: `
    <app-swipe-card #card yes="Yes" no="No" (decided)="answers.set([...answers(), $event])">
      Soup
    </app-swipe-card>
    <button type="button" (click)="card.leave(true)">Take it</button>
    <p>{{ answers().join() }}.</p>
  `,
})
class TestPage {
  readonly answers = signal<readonly boolean[]>([]);
}

describe('SwipeCard', () => {
  let page: PageDriver;
  let card: HTMLElement;

  beforeEach(async () => {
    stubAnimate();
    page = await PageDriver.open(TestPage);
    card = page.element.querySelector<HTMLElement>('app-swipe-card') ?? page.element;
    card.setPointerCapture = () => undefined;
    // jsdom has no layout.
    Object.defineProperty(card, 'offsetWidth', { value: 300 });
  });

  const send = async (type: string, clientX: number, clientY = 100) => {
    card.dispatchEvent(
      new PointerEvent(type, { bubbles: true, isPrimary: true, pointerId: 1, clientX, clientY }),
    );
    await page.settle();
  };

  it('says what letting go would mean, and then does it', async () => {
    await send('pointerdown', 150);
    await send('pointermove', 100);
    expect(page.text).toContain('Soup Take it .');
    await send('pointermove', 40);
    expect(page.text).toContain('Soup No');
    await send('pointerup', 40);
    expect(page.text).toContain('false.');
  });

  it('goes back after a short swipe, and leaves scrolling alone', async () => {
    await send('pointerdown', 150);
    await send('pointermove', 200);
    expect(card.style.transform).toContain('50px');
    await send('pointerup', 200);
    expect(card.style.transform).toBe('');
    await send('pointerdown', 150);
    await send('pointermove', 160, 200);
    await send('pointermove', 290, 200);
    await send('pointerup', 290, 200);
    expect(page.text).toContain('Soup Take it .');
  });

  it('can be answered with a button, once, and comes back when it is not replaced', async () => {
    page.button('Take it').click();
    await page.click(page.button('Take it'));
    expect(page.text).toContain('Soup Take it true.');
    await page.click(page.button('Take it'));
    expect(page.text).toContain('true,true.');
  });
});
