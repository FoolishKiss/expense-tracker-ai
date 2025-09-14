import { Expense, ExpenseCategory, ExpenseSummary, ExpenseFilters, EXPENSE_CATEGORIES } from '@/types';
import { format, isWithinInterval, parseISO, startOfMonth, endOfMonth } from 'date-fns';

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string): string {
  return format(parseISO(date), 'MMM dd, yyyy');
}

export function filterExpenses(expenses: Expense[], filters: ExpenseFilters): Expense[] {
  return expenses.filter(expense => {
    if (filters.category && filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }

    if (filters.dateRange) {
      const expenseDate = parseISO(expense.date);
      const startDate = parseISO(filters.dateRange.startDate);
      const endDate = parseISO(filters.dateRange.endDate);
      
      if (!isWithinInterval(expenseDate, { start: startDate, end: endDate })) {
        return false;
      }
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      return expense.description.toLowerCase().includes(query) ||
             expense.category.toLowerCase().includes(query);
    }

    return true;
  });
}

export function calculateExpenseSummary(expenses: Expense[]): ExpenseSummary {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const monthlyExpenses = expenses.filter(expense => {
    const expenseDate = parseISO(expense.date);
    return isWithinInterval(expenseDate, { start: monthStart, end: monthEnd });
  });

  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryTotals = EXPENSE_CATEGORIES.reduce((totals, category) => {
    totals[category] = expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
    return totals;
  }, {} as Record<ExpenseCategory, number>);

  const topCategories = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      category: category as ExpenseCategory,
      amount,
      percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    totalExpenses,
    monthlyTotal,
    categoryTotals,
    topCategories,
  };
}

export function exportExpensesToCSV(expenses: Expense[]): string {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const csvContent = [
    headers.join(','),
    ...expenses.map(expense => [
      expense.date,
      expense.category,
      `"${expense.description.replace(/"/g, '""')}"`,
      expense.amount.toString()
    ].join(','))
  ].join('\n');

  return csvContent;
}

export function exportExpensesToJSON(expenses: Expense[]): string {
  const exportData = {
    exportedAt: new Date().toISOString(),
    totalRecords: expenses.length,
    totalAmount: expenses.reduce((sum, expense) => sum + expense.amount, 0),
    expenses: expenses.map(expense => ({
      id: expense.id,
      date: expense.date,
      category: expense.category,
      description: expense.description,
      amount: expense.amount,
      createdAt: expense.createdAt,
      updatedAt: expense.updatedAt
    }))
  };

  return JSON.stringify(exportData, null, 2);
}

export function exportExpensesToPDF(expenses: Expense[]): string {
  // Simple HTML that can be converted to PDF by the browser
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Expense Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; }
    .header { text-align: center; margin-bottom: 30px; }
    .summary { background: #f5f5f5; padding: 15px; margin-bottom: 20px; border-radius: 5px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background-color: #f2f2f2; font-weight: bold; }
    .amount { text-align: right; }
    .total { font-weight: bold; background-color: #e8f4f8; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Expense Report</h1>
    <p>Generated on ${format(new Date(), 'MMMM dd, yyyy')}</p>
  </div>

  <div class="summary">
    <h3>Summary</h3>
    <p><strong>Total Expenses:</strong> ${formatCurrency(totalAmount)}</p>
    <p><strong>Number of Transactions:</strong> ${expenses.length}</p>
  </div>

  <table>
    <thead>
      <tr>
        <th>Date</th>
        <th>Category</th>
        <th>Description</th>
        <th class="amount">Amount</th>
      </tr>
    </thead>
    <tbody>
      ${expenses.map(expense => `
        <tr>
          <td>${formatDate(expense.date)}</td>
          <td>${expense.category}</td>
          <td>${expense.description}</td>
          <td class="amount">${formatCurrency(expense.amount)}</td>
        </tr>
      `).join('')}
      <tr class="total">
        <td colspan="3"><strong>Total</strong></td>
        <td class="amount"><strong>${formatCurrency(totalAmount)}</strong></td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;

  return htmlContent;
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up the URL object
    setTimeout(() => URL.revokeObjectURL(url), 100);
  }
}

export function downloadCSV(csvContent: string, filename: string = 'expenses.csv'): void {
  downloadFile(csvContent, filename, 'text/csv;charset=utf-8;');
}

export function downloadJSON(jsonContent: string, filename: string = 'expenses.json'): void {
  downloadFile(jsonContent, filename, 'application/json;charset=utf-8;');
}

export function downloadPDF(htmlContent: string, filename: string = 'expenses.html'): void {
  // For now, we'll download as HTML that can be printed to PDF
  // In a real application, you'd use a PDF library like jsPDF or puppeteer
  downloadFile(htmlContent, filename, 'text/html;charset=utf-8;');
}

export function validateExpenseForm(data: {
  amount: string;
  category: string;
  description: string;
  date: string;
}): string[] {
  const errors: string[] = [];

  if (!data.amount || isNaN(Number(data.amount)) || Number(data.amount) <= 0) {
    errors.push('Amount must be a positive number');
  }

  if (!data.category || !EXPENSE_CATEGORIES.includes(data.category as ExpenseCategory)) {
    errors.push('Please select a valid category');
  }

  if (!data.description || data.description.trim().length === 0) {
    errors.push('Description is required');
  }

  if (!data.date) {
    errors.push('Date is required');
  }

  return errors;
}