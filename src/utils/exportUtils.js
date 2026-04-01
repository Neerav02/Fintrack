// ─── Export Utilities ────────────────────────────────────────────────────────

/**
 * Export transactions to CSV file
 */
export const exportToCSV = (transactions, categories) => {
  const getCategoryLabel = (catId) => {
    const cat = categories.find(c => c.id === catId);
    return cat ? cat.label : catId;
  };

  const headers = ['Date', 'Description', 'Payee', 'Category', 'Type', 'Amount (₹)'];

  const rows = transactions.map(t => [
    t.date,
    `"${t.description}"`,
    `"${t.payee || ''}"`,
    getCategoryLabel(t.category),
    t.type,
    t.type === 'income' ? t.amount : -t.amount,
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href     = url;
  link.download = `fintrack-transactions-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export transactions to JSON file
 */
export const exportToJSON = (transactions) => {
  const json     = JSON.stringify(transactions, null, 2);
  const blob     = new Blob([json], { type: 'application/json' });
  const url      = URL.createObjectURL(blob);
  const link     = document.createElement('a');
  link.href      = url;
  link.download  = `fintrack-transactions-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
