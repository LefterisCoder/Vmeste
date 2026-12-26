import { TestBed } from '@angular/core/testing';
import { SwUpdate } from '@angular/service-worker';
import { Subject } from 'rxjs';
import { AppUpdates } from './app-updates';

describe('AppUpdates', () => {
  const versionUpdates = new Subject<{ type: string }>();
  const unrecoverable = new Subject<void>();
  const checkForUpdate = vi.fn();

  const setup = (isEnabled = true) => {
    checkForUpdate.mockReset().mockResolvedValue(false);
    TestBed.configureTestingModule({
      providers: [
        {
          provide: SwUpdate,
          useValue: { isEnabled, versionUpdates, unrecoverable, checkForUpdate },
        },
      ],
    });
    return TestBed.inject(AppUpdates);
  };

  it('reports a version once it is downloaded, until it is put off', () => {
    const updates = setup();
    versionUpdates.next({ type: 'VERSION_DETECTED' });
    expect(updates.ready()).toBe(false);
    versionUpdates.next({ type: 'VERSION_READY' });
    expect(updates.ready()).toBe(true);
    updates.later();
    expect(updates.ready()).toBe(false);
  });

  it('checks again when the app comes back, also without a signal', async () => {
    setup();
    checkForUpdate.mockRejectedValue(new Error('offline'));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(checkForUpdate).toHaveBeenCalledOnce();
  });

  it('does nothing without a service worker', () => {
    const updates = setup(false);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(checkForUpdate).not.toHaveBeenCalled();
    expect(updates.ready()).toBe(false);
  });
});
