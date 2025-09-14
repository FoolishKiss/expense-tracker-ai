'use client';

import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { ExpenseFormData, EXPENSE_CATEGORIES, Expense } from '@/types';
import { validateExpenseForm, generateId } from '@/utils/expense-utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface ExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (expense: Expense) => void;
  editingExpense?: Expense;
}

export function ExpenseForm({ isOpen, onClose, onSubmit, editingExpense }: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: 0,
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        amount: editingExpense.amount,
        category: editingExpense.category,
        description: editingExpense.description,
        date: editingExpense.date,
      });
    } else {
      setFormData({
        amount: 0,
        category: 'Food',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
    }
    setErrors([]);
  }, [editingExpense, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validateExpenseForm({
      amount: formData.amount.toString(),
      category: formData.category,
      description: formData.description,
      date: formData.date,
    });

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    const now = new Date().toISOString();
    const expense: Expense = {
      id: editingExpense?.id || generateId(),
      amount: formData.amount,
      category: formData.category,
      description: formData.description,
      date: formData.date,
      createdAt: editingExpense?.createdAt || now,
      updatedAt: now,
    };

    try {
      onSubmit(expense);
      onClose();
      setFormData({
        amount: 0,
        category: 'Food',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
      setErrors([]);
    } catch {
      setErrors(['Failed to save expense. Please try again.']);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const categoryOptions = EXPENSE_CATEGORIES.map(category => ({
    value: category,
    label: category,
  }));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {editingExpense ? 'Edit Expense' : 'Add New Expense'}
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={onClose}
                icon={X}
                className="p-2"
              >
                Close
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit}>
              {errors.length > 0 && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-md">
                  <ul className="text-sm text-red-700">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Input
                label="Amount"
                type="number"
                value={formData.amount.toString()}
                onChange={(value) => setFormData({ ...formData, amount: Number(value) || 0 })}
                placeholder="0.00"
                required
                min="0"
                step="0.01"
              />

              <Select
                label="Category"
                value={formData.category}
                onChange={(value) => setFormData({ ...formData, category: value as ExpenseFormData['category'] })}
                options={categoryOptions}
                required
              />

              <Input
                label="Description"
                value={formData.description}
                onChange={(value) => setFormData({ ...formData, description: value })}
                placeholder="Enter description..."
                required
              />

              <Input
                label="Date"
                type="date"
                value={formData.date}
                onChange={(value) => setFormData({ ...formData, date: value })}
                required
              />

              <div className="flex gap-3 mt-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  icon={Plus}
                  className="flex-1"
                >
                  {isSubmitting ? 'Saving...' : editingExpense ? 'Update Expense' : 'Add Expense'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}