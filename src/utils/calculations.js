export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter((t) => t.type === 'Income')
    .reduce((acc, curr) => acc + curr.amount, 0);
};

export const calculateTotalExpenses = (transactions) => {
  return transactions
    .filter((t) => t.type === 'Expense')
    .reduce((acc, curr) => acc + curr.amount, 0);
};

export const calculateTotalBalance = (transactions) => {
  return calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);
};

export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'Expense');
  const categoryMap = {};

  expenses.forEach(t => {
    if (!categoryMap[t.category]) {
      categoryMap[t.category] = 0;
    }
    categoryMap[t.category] += t.amount;
  });

  return Object.keys(categoryMap).map(category => ({
    name: category,
    value: categoryMap[category]
  })).sort((a, b) => b.value - a.value);
};

export const getHighestSpendingCategory = (transactions) => {
  const categorySpending = getSpendingByCategory(transactions);
  if (categorySpending.length === 0) return null;
  return categorySpending[0];
};

export const getMonthlyCashFlow = (transactions) => {
  // Simple grouping by month/day or simply returning ordered dates
  // For a more advanced setup, group by YYYY-MM
  const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  let runningBalance = 0;
  return sorted.map(t => {
    runningBalance += t.type === 'Income' ? t.amount : -t.amount;
    const dateObj = new Date(t.date);
    return {
      date: `${dateObj.getMonth() + 1}/${dateObj.getDate()}`,
      balance: runningBalance,
      amount: t.type === 'Income' ? t.amount : -t.amount,
    };
  });
};
