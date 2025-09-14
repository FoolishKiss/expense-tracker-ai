'use client';

import React from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';
import { Expense } from '@/types';
import { exportExpensesToCSV, downloadCSV } from '@/utils/expense-utils';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface ExportExpensesProps {
  expenses: Expense[];
}

export function ExportExpenses({ expenses }: ExportExpensesProps) {
  const handleExportCSV = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    const csvContent = exportExpensesToCSV(expenses);
    const today = new Date().toISOString().split('T')[0];
    const filename = `expenses-${today}.csv`;
    
    downloadCSV(csvContent, filename);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export Data
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-gray-600">
            Export your expense data to analyze it in other applications or create backups.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleExportCSV}
              icon={FileSpreadsheet}
              disabled={expenses.length === 0}
              variant={expenses.length === 0 ? 'outline' : 'primary'}
            >
              Export as CSV ({expenses.length} expenses)
            </Button>
          </div>
          
          {expenses.length === 0 && (
            <p className="text-sm text-gray-500">
              Add some expenses first to enable export functionality.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}