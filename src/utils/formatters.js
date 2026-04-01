// ─── Formatting Utilities ────────────────────────────────────────────────────

/**
 * Format a number as Indian Rupee currency
 */
export const formatCurrency = (amount, compact = false) => {
  if (compact) {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000)   return `₹${(amount / 1000).toFixed(1)}K`;
    return `₹${amount}`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format a date string to readable format
 */
export const formatDate = (dateStr, style = 'medium') => {
  const date = new Date(dateStr);
  if (style === 'short')  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  if (style === 'medium') return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  if (style === 'long')   return date.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
  if (style === 'month')  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  return dateStr;
};

/**
 * Format date for input[type="date"]
 */
export const toInputDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toISOString().split('T')[0];
};

/**
 * Get today's date in YYYY-MM-DD format
 */
export const todayInputDate = () => new Date().toISOString().split('T')[0];

/**
 * Calculate percentage change between two values
 */
export const percentageChange = (current, previous) => {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / previous * 100).toFixed(1);
};

/**
 * Get relative time string
 */
export const relativeTime = (dateStr) => {
  const now = new Date();
  const then = new Date(dateStr);
  const diffDays = Math.floor((now - then) / (1000 * 60 * 60 * 24));
  if (diffDays === 0)  return 'Today';
  if (diffDays === 1)  return 'Yesterday';
  if (diffDays < 7)   return `${diffDays} days ago`;
  if (diffDays < 30)  return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? 's' : ''} ago`;
};

/**
 * Capitalize first letter
 */
export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

/**
 * Generate a unique ID
 */
export const generateId = (prefix = 't') =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).substr(2, 5)}`;

/**
 * Clamp a number between min and max
 */
export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

/**
 * Get month name from month index (0-based)
 */
export const getMonthName = (monthIndex) => {
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  return months[monthIndex];
};
