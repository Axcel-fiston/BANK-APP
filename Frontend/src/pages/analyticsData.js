export const monthLabel = month => new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(`${month}-01T12:00:00`));

export const monthTransactions = (activity, month) => activity.filter(item => item.createdAt && item.createdAt.slice(0, 7) === month);

export const spendingCategories = items => items.filter(item => item.amount < 0).reduce((result, item) => {
  const category = item.kind === 'send' ? 'Transfers' : item.name === 'REGIDESO' ? 'Bills' : 'Shopping';
  result[category] = result[category] || { amount: 0, count: 0 };
  result[category].amount += Math.abs(item.amount);
  result[category].count += 1;
  return result;
}, {});

export const incomeCategories = items => items.filter(item => item.amount > 0 && item.kind !== 'request').reduce((result, item) => {
  const category = item.kind === 'received' ? 'Transfers' : 'Other income';
  result[category] = result[category] || { amount: 0, count: 0 };
  result[category].amount += item.amount;
  result[category].count += 1;
  return result;
}, {});

export const totalsFor = items => ({
  income: items.filter(item => item.amount > 0 && item.kind !== 'request').reduce((sum, item) => sum + item.amount, 0),
  spent: items.filter(item => item.amount < 0).reduce((sum, item) => sum + Math.abs(item.amount), 0),
});

export const dailyTotals = (items, month, positive = false) => {
  const [year, value] = month.split('-').map(Number);
  const days = new Date(year, value, 0).getDate();
  const result = Array.from({ length: days }, () => 0);
  items.forEach(item => {
    if (!item.createdAt || (positive ? item.amount <= 0 || item.kind === 'request' : item.amount >= 0)) return;
    result[new Date(item.createdAt).getDate() - 1] += Math.abs(item.amount);
  });
  return result;
};
