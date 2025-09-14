'use client';

import React, { useState, useEffect } from 'react';
import { Plus, BarChart3, List, Settings } from 'lucide-react';
import { Expense } from '@/types';
import { ExpenseStorage } from '@/utils/storage';
import { Dashboard } from '@/components/Dashboard';
import { ExpenseList } from '@/components/ExpenseList';
import { ExpenseForm } from '@/components/ExpenseForm';
import { ExpenseCharts } from '@/components/ExpenseCharts';
import { ExportExpenses } from '@/components/ExportExpenses';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

type Tab = 'dashboard' | 'expenses' | 'charts' | 'export';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadExpenses = () => {
      const savedExpenses = ExpenseStorage.getExpenses();
      setExpenses(savedExpenses);
      setIsLoading(false);
    };

    loadExpenses();
  }, []);

  const handleAddExpense = (expense: Expense) => {
    if (editingExpense) {
      ExpenseStorage.updateExpense(expense);
      setExpenses(prevExpenses => 
        prevExpenses.map(e => e.id === expense.id ? expense : e)
      );
      setEditingExpense(undefined);
    } else {
      ExpenseStorage.addExpense(expense);
      setExpenses(prevExpenses => [...prevExpenses, expense]);
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleDeleteExpense = (id: string) => {
    ExpenseStorage.deleteExpense(id);
    setExpenses(prevExpenses => prevExpenses.filter(expense => expense.id !== id));
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingExpense(undefined);
  };

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: BarChart3 },
    { id: 'expenses' as Tab, label: 'Expenses', icon: List },
    { id: 'charts' as Tab, label: 'Charts', icon: BarChart3 },
    { id: 'export' as Tab, label: 'Export', icon: Settings },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
              <p className="mt-2 text-gray-600">
                Track and manage your personal finances with detailed insights
              </p>
            </div>
            <Button
              onClick={() => setIsFormOpen(true)}
              icon={Plus}
              size="lg"
            >
              Add Expense
            </Button>
          </div>
        </header>

        <nav className="mb-8">
          <Card className="p-2">
            <div className="flex flex-wrap gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors
                    ${activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }
                  `}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </Card>
        </nav>

        <main className="pb-8">
          {activeTab === 'dashboard' && <Dashboard expenses={expenses} />}
          {activeTab === 'expenses' && (
            <ExpenseList
              expenses={expenses}
              onEditExpense={handleEditExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}
          {activeTab === 'charts' && <ExpenseCharts expenses={expenses} />}
          {activeTab === 'export' && <ExportExpenses expenses={expenses} />}
        </main>

        <ExpenseForm
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          onSubmit={handleAddExpense}
          editingExpense={editingExpense}
        />
      </div>
    </div>
  );
}