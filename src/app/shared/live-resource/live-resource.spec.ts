import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../testing/page-driver';
import { Connectivity } from '../connectivity/connectivity';
import { liveResource } from './live-resource';

describe('liveResource', () => {
  const online = signal(true);
  const load = vi.fn<() => Promise<string>>();
  let kept: string | undefined;
  let notify: () => void;

  @Component({
    template: `{{ list.value() ?? 'nothing' }} {{ list.failed() ? 'failed' : 'fine' }}`,
  })
  class Page {
    protected readonly list = liveResource<string, 'list'>({
      key: () => 'list',
      load,
      saved: () => kept,
      onChange: (listener) => {
        notify = listener;
        return () => undefined;
      },
    });
  }

  beforeEach(() => {
    online.set(true);
    kept = undefined;
    load.mockReset();
    TestBed.configureTestingModule({
      providers: [{ provide: Connectivity, useValue: { online } }],
    });
  });

  it('shows what the phone kept until the load is done', async () => {
    kept = 'kept';
    let resolve: (value: string) => void = () => undefined;
    load.mockReturnValue(new Promise((done) => (resolve = done)));
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toBe('kept fine');
    resolve('new');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toBe('new fine');
  });

  it('is not a failure to be offline with something to show', async () => {
    load.mockRejectedValue(new Error('offline'));
    online.set(false);
    const page = await PageDriver.open(Page);
    expect(page.text).toBe('nothing failed');
    kept = 'kept';
    notify();
    await page.settle();
    expect(page.text).toBe('kept fine');
    online.set(true);
    await page.settle();
    expect(page.text).toBe('kept failed');
  });
});
