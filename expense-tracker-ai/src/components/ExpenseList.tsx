'use client';

import React, { useState, useMemo } from 'react';
import { Search, Filter, Edit, Trash2, Calendar, DollarSign } from 'lucide-react';
import { Expense, ExpenseFilters, EXPENSE_CATEGORIES, CATEGORY_COLORS } from '@/types';
import { filterExpenses, formatCurrency, formatDate } from '@/utils/expense-utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface ExpenseListProps {
  expenses: Expense[];
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
}

export function ExpenseList({ expenses, onEditExpense, onDeleteExpense }: ExpenseListProps) {
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    searchQuery: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredExpenses = useMemo(() => {
    return filterExpenses(expenses, filters).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [expenses, filters]);

  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    ...EXPENSE_CATEGORIES.map(category => ({
      value: category,
      label: category,
    })),
  ];

  const handleDeleteExpense = (expense: Expense) => {
    if (window.confirm(`Are you sure you want to delete "${expense.description}"?`)) {
      onDeleteExpense(expense.id);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5" />
            Expenses ({filteredExpenses.length})
          </CardTitle>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              icon={Filter}
            >
              Filters
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Search"
                value={filters.searchQuery || ''}
                onChange={(value) => setFilters({ ...filters, searchQuery: value })}
                placeholder="Search by description or category..."
              />
              
              <Select
                label="Category"
                value={filters.category || 'All'}
                onChange={(value) => setFilters({ ...filters, category: value as ExpenseFilters['category'] })}
                options={categoryOptions}
              />
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent>
        {filteredExpenses.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Search className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg mb-2">No expenses found</p>
            <p className="text-sm">
              {expenses.length === 0 
                ? "Add your first expense to get started"
                : "Try adjusting your filters or search terms"
              }
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
                    />
                    <h4 className="font-medium text-gray-900">{expense.description}</h4>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(expense.date)}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
                      {expense.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">
                      {formatCurrency(expense.amount)}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditExpense(expense)}
                      icon={Edit}
                      className="p-2"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteExpense(expense)}
                      icon={Trash2}
                      className="p-2"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}