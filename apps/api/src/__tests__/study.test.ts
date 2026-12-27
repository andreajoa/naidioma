import { describe, it, expect } from 'vitest';
import { calendar, advance, reminder } from '../services/study.js';
describe('Study calendar', () => {
  const d = calendar(new Date('2026-12-28T03:00:00Z'));
  it('switches weeks at midnight São Paulo', () => {
    expect(d.week).toBe('2026-12-28');
    expect(calendar(new Date('2026-12-28T02:59:59Z')).week).toBe('2026-12-21');
  });
  it('consumes a shield once for one missing day', () => {
    expect(advance(d.prior, 4, true, d)).toEqual({ streakDays: 5, streakShield: false });
    expect(advance(d.day, 5, true, d)).toEqual({ streakDays: 5, streakShield: true });
    expect(advance(d.prior, 4, false, d).streakDays).toBe(1);
    expect(advance('2026-12-20', 4, true, d).streakDays).toBe(1);
  });
  it('chooses a single reminder according to progress', () => {
    expect(reminder(null, 0, false, 0)).toContain('primeira');
    expect(reminder(null, 0, true, 0)).toContain('caminho');
    expect(reminder(1, 1, false, 1)).toContain('completou');
    expect(reminder(3, 2, true, 2)).toContain('voltar');
    expect(reminder(1, 3, false, 3)).toContain('sequência');
  });
});
