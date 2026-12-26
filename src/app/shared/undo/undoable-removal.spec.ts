import { TestBed } from '@angular/core/testing';
import { undoableRemoval } from './undoable-removal';

describe('undoableRemoval', () => {
  const remove = vi.fn<(ids: readonly string[]) => Promise<void>>();
  const failed = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    remove.mockReset().mockResolvedValue();
    failed.mockReset();
  });
  afterEach(() => vi.useRealTimers());

  const setup = () => TestBed.runInInjectionContext(() => undoableRemoval({ remove, failed }));

  it('hides at once and removes after a few seconds', () => {
    const removal = setup();
    removal.start(['milk'], 'Milk removed');
    expect(removal.hidden()).toEqual(new Set(['milk']));
    expect(removal.message()).toBe('Milk removed');
    vi.advanceTimersByTime(5000);
    expect(remove).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1000);
    expect(remove).toHaveBeenCalledExactlyOnceWith(['milk']);
    expect(removal.message()).toBeNull();
    expect(removal.hidden()).toEqual(new Set(['milk']));
  });

  it('changes nothing when undone', () => {
    const removal = setup();
    removal.start(['milk', 'eggs'], '2 removed');
    removal.undo();
    vi.runAllTimers();
    expect(removal.hidden().size).toBe(0);
    expect(removal.message()).toBeNull();
    expect(remove).not.toHaveBeenCalled();
  });

  it('finishes the previous removal when another one starts', () => {
    const removal = setup();
    removal.start(['milk'], 'Milk removed');
    removal.start(['eggs'], 'Eggs removed');
    expect(remove).toHaveBeenCalledExactlyOnceWith(['milk']);
    removal.undo();
    expect(removal.hidden()).toEqual(new Set(['milk']));
  });

  it('finishes when the page closes or the app goes to the background', () => {
    const removal = setup();
    removal.start(['milk'], 'Milk removed');
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(remove).toHaveBeenLastCalledWith(['milk']);
    removal.start(['eggs'], 'Eggs removed');
    TestBed.resetTestingModule();
    expect(remove).toHaveBeenLastCalledWith(['eggs']);
    vi.runAllTimers();
    expect(remove).toHaveBeenCalledTimes(2);
  });

  it('shows things again when removing fails', async () => {
    remove.mockRejectedValue(new Error('offline'));
    const removal = setup();
    removal.start(['milk'], 'Milk removed');
    await vi.runAllTimersAsync();
    expect(removal.hidden().size).toBe(0);
    expect(failed).toHaveBeenCalledOnce();
  });
});
