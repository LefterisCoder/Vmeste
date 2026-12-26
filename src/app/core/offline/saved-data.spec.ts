import { TestBed } from '@angular/core/testing';
import { SavedData } from './saved-data';

describe('SavedData', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('keeps data for the same person, and deletes it for another', () => {
    const saved = TestBed.inject(SavedData);
    localStorage.setItem('vmeste.language', 'el');
    saved.openFor('ada');
    saved.write('wishes', ['ring']);
    saved.openFor('ada');
    expect(saved.read('wishes')).toEqual(['ring']);
    saved.openFor('ben');
    expect(saved.read('wishes')).toBeUndefined();
    expect(localStorage.getItem('vmeste.language')).toBe('el');
  });

  it('still works until the app closes when the phone refuses to store', () => {
    const saved = TestBed.inject(SavedData);
    saved.write('list', ['old']);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full');
    });
    saved.write('list', ['new']);
    expect(saved.read('list')).toEqual(['new']);
  });

  it('ignores damaged data', () => {
    localStorage.setItem('vmeste.saved.1.list', '{');
    expect(TestBed.inject(SavedData).read('list')).toBeUndefined();
  });
});
