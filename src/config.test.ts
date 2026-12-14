import { describe, expect, it } from 'vitest';
import { formatDate, isoDate } from './config';

describe('formatDate', () => {
  it('uses the Berlin date, not the UTC date', () => {
    // 23:30 UTC on 31 Dec is already 1 Jan in Berlin.
    expect(formatDate(new Date('2023-12-31T23:30:00Z'))).toBe('01 Jan 2024');
  });
});

describe('isoDate', () => {
  it('drops milliseconds and keeps UTC', () => {
    expect(isoDate(new Date('2024-03-05T10:20:30.456Z'))).toBe('2024-03-05T10:20:30Z');
  });
});
