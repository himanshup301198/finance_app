export const CATEGORY_CONFIG: Record<string, { emoji: string; color: string; bg: string }> = {
  'Food & Dining':    { emoji: '🍔', color: '#412402', bg: '#FAEEDA' },
  'Transport':        { emoji: '🚗', color: '#042C53', bg: '#E6F1FB' },
  'Shopping':         { emoji: '🛒', color: '#4B1528', bg: '#FBEAF0' },
  'Entertainment':    { emoji: '📺', color: '#26215C', bg: '#EEEDFE' },
  'Bills & Utilities':{ emoji: '📄', color: '#2C2C2A', bg: '#F1EFE8' },
  'Health':           { emoji: '💊', color: '#04342C', bg: '#E1F5EE' },
  'Travel':           { emoji: '✈️', color: '#173404', bg: '#EAF3DE' },
  'Other':            { emoji: '📦', color: '#444441', bg: '#F1EFE8' },
};

export const CATEGORIES = Object.keys(CATEGORY_CONFIG);

export function getCategoryConfig(category: string) {
  return CATEGORY_CONFIG[category] ?? CATEGORY_CONFIG['Other'];
}

export function formatAmount(amount: number, currency: string): string {
  const sym = currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '₹';
  return `${sym}${amount.toLocaleString('en-IN')}`;
}

export function timeAgo(dateString: string): string {
  const diff = (Date.now() - new Date(dateString).getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  return new Date(dateString).toLocaleDateString('en-IN');
}
