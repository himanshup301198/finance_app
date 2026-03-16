import { formatAmount, timeAgo, getCategoryConfig } from '../src/constants/categories';

describe('formatAmount', () => {
  it('formats INR correctly', () => {
    expect(formatAmount(850, 'INR')).toBe('₹850');
  });
  it('formats USD correctly', () => {
    expect(formatAmount(10, 'USD')).toBe('$10');
  });
  it('formats EUR correctly', () => {
    expect(formatAmount(20, 'EUR')).toBe('€20');
  });
});

describe('getCategoryConfig', () => {
  it('returns correct emoji for Food & Dining', () => {
    expect(getCategoryConfig('Food & Dining').emoji).toBe('🍔');
  });
  it('returns Other config for unknown category', () => {
    expect(getCategoryConfig('Unknown').emoji).toBe('📦');
  });
});

describe('timeAgo', () => {
  it('returns "just now" for recent timestamps', () => {
    const now = new Date().toISOString();
    expect(timeAgo(now)).toBe('just now');
  });
});
