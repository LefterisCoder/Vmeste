import { LocalDate } from '../../core/dates/local-date';
import { lastSent } from './last-sent';

describe('lastSent', () => {
  const today = '2026-12-26' as LocalDate;
  const at = (day: number, hour: number) => new Date(2026, 11, day, hour).toISOString();

  it('goes by calendar days, not by 24 hours', () => {
    expect(lastSent(at(26, 0), today).kind).toBe('today');
    expect(lastSent(at(25, 23), today).kind).toBe('yesterday');
    expect(lastSent(at(24, 23), today).kind).toBe('earlier');
  });

  it('knows an iPhone that never sent anything', () => {
    expect(lastSent(null, today)).toEqual({ kind: 'never' });
  });
});
