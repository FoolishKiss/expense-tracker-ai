'use client';

import React, { useState, useMemo } from 'react';
import { Download, FileSpreadsheet, FileText, FileCode, Filter, Eye, Settings, Loader2 } from 'lucide-react';
import { Expense, ExpenseCategory, EXPENSE_CATEGORIES } from '@/types';
import {
  filterExpenses,
  exportExpensesToCSV,
  exportExpensesToJSON,
  exportExpensesToPDF,
  downloadCSV,
  downloadJSON,
  downloadPDF,
  formatCurrency,
  formatDate
} from '@/utils/expense-utils';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

interface AdvancedExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

type ExportFormat = 'csv' | 'json' | 'pdf';

interface ExportFilters {
  startDate: string;
  endDate: string;
  category: ExpenseCategory | 'All';
}

export function AdvancedExportModal({ isOpen, onClose, expenses }: AdvancedExportModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('csv');
  const [filename, setFilename] = useState('');
  const [filters, setFilters] = useState<ExportFilters>({
    startDate: '',
    endDate: '',
    category: 'All'
  });
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Filter expenses based on current filters
  const filteredExpenses = useMemo(() => {
    return filterExpenses(expenses, {
      category: filters.category,
      dateRange: filters.startDate && filters.endDate ? {
        startDate: filters.startDate,
        endDate: filters.endDate
      } : undefined
    });
  }, [expenses, filters]);

  // Generate default filename based on format and filters
  const defaultFilename = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    let base = 'expenses';

    if (filters.category !== 'All') {
      base += `_${filters.category.toLowerCase()}`;
    }

    if (filters.startDate && filters.endDate) {
      base += `_${filters.startDate}_to_${filters.endDate}`;
    } else {
      base += `_${today}`;
    }

    const extensions = { csv: 'csv', json: 'json', pdf: 'html' };
    return `${base}.${extensions[selectedFormat]}`;
  }, [selectedFormat, filters]);

  // Calculate export summary
  const exportSummary = useMemo(() => {
    const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const categoryBreakdown = filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalRecords: filteredExpenses.length,
      totalAmount,
      dateRange: filters.startDate && filters.endDate
        ? `${filters.startDate} to ${filters.endDate}`
        : 'All dates',
      categoryBreakdown
    };
  }, [filteredExpenses, filters]);

  const formatOptions = [
    { value: 'csv', label: 'CSV (Excel Compatible)', icon: FileSpreadsheet, description: 'Comma-separated values for spreadsheet applications' },
    { value: 'json', label: 'JSON (Developer Friendly)', icon: FileCode, description: 'Structured data format with metadata' },
    { value: 'pdf', label: 'PDF Report (Print Ready)', icon: FileText, description: 'Formatted report that can be printed to PDF' },
  ];

  const categoryOptions = [
    { value: 'All', label: 'All Categories' },
    ...EXPENSE_CATEGORIES.map(category => ({ value: category, label: category }))
  ];

  const handleExport = async () => {
    if (filteredExpenses.length === 0) {
      alert('No expenses to export with current filters');
      return;
    }

    setIsExporting(true);

    try {
      const fileToDownload = filename || defaultFilename;

      // Simulate processing delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));

      switch (selectedFormat) {
        case 'csv':
          const csvContent = exportExpensesToCSV(filteredExpenses);
          downloadCSV(csvContent, fileToDownload);
          break;
        case 'json':
          const jsonContent = exportExpensesToJSON(filteredExpenses);
          downloadJSON(jsonContent, fileToDownload);
          break;
        case 'pdf':
          const pdfContent = exportExpensesToPDF(filteredExpenses);
          downloadPDF(pdfContent, fileToDownload);
          break;
      }

      // Close modal after successful export
      setTimeout(() => {
        onClose();
        // Reset form
        setFilename('');
        setFilters({ startDate: '', endDate: '', category: 'All' });
        setShowPreview(false);
      }, 500);

    } catch (error) {
      alert('Export failed. Please try again.');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const resetFilters = () => {
    setFilters({ startDate: '', endDate: '', category: 'All' });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Advanced Data Export" size="2xl">
      <div className="p-6 space-y-6">
        {/* Export Format Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Settings className="w-5 h-5" />
              Export Format
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {formatOptions.map((format) => (
              <div
                key={format.value}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedFormat === format.value
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedFormat(format.value as ExportFormat)}
              >
                <div className="flex items-start gap-3">
                  <format.icon className={`w-6 h-6 mt-1 ${
                    selectedFormat === format.value ? 'text-blue-600' : 'text-gray-500'
                  }`} />
                  <div>
                    <h4 className={`font-medium ${
                      selectedFormat === format.value ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {format.label}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">{format.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="w-5 h-5" />
              Filters
              <Button variant="outline" size="sm" onClick={resetFilters} className="ml-auto">
                Reset
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Start Date"
                type="date"
                value={filters.startDate}
                onChange={(value) => setFilters(prev => ({ ...prev, startDate: value }))}
              />
              <Input
                label="End Date"
                type="date"
                value={filters.endDate}
                onChange={(value) => setFilters(prev => ({ ...prev, endDate: value }))}
              />
              <Select
                label="Category"
                value={filters.category}
                options={categoryOptions}
                onChange={(value) => setFilters(prev => ({ ...prev, category: value as ExpenseCategory | 'All' }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Export Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Eye className="w-5 h-5" />
              Export Summary
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="ml-auto"
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{exportSummary.totalRecords}</div>
                <div className="text-sm text-blue-800">Records</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(exportSummary.totalAmount)}
                </div>
                <div className="text-sm text-green-800">Total Amount</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {Object.keys(exportSummary.categoryBreakdown).length}
                </div>
                <div className="text-sm text-purple-800">Categories</div>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-sm font-medium text-orange-600">Date Range</div>
                <div className="text-xs text-orange-800">{exportSummary.dateRange}</div>
              </div>
            </div>

            {/* Preview Table */}
            {showPreview && (
              <div className="mt-4 border rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 font-medium text-gray-700">
                  Preview (First 5 records)
                </div>
                <div className="overflow-x-auto max-h-64">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="text-left p-3">Date</th>
                        <th className="text-left p-3">Category</th>
                        <th className="text-left p-3">Description</th>
                        <th className="text-right p-3">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredExpenses.slice(0, 5).map((expense) => (
                        <tr key={expense.id} className="border-t">
                          <td className="p-3">{formatDate(expense.date)}</td>
                          <td className="p-3">
                            <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                              {expense.category}
                            </span>
                          </td>
                          <td className="p-3">{expense.description}</td>
                          <td className="p-3 text-right font-medium">{formatCurrency(expense.amount)}</td>
                        </tr>
                      ))}
                      {filteredExpenses.length > 5 && (
                        <tr className="border-t bg-gray-50">
                          <td colSpan={4} className="p-3 text-center text-gray-500">
                            ... and {filteredExpenses.length - 5} more records
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Filename Input */}
        <Card>
          <CardContent className="pt-6">
            <Input
              label="Custom Filename (Optional)"
              value={filename}
              onChange={setFilename}
              placeholder={defaultFilename}
            />
            <p className="text-sm text-gray-500 mt-2">
              Leave blank to use default: <code className="bg-gray-100 px-1 rounded">{defaultFilename}</code>
            </p>
          </CardContent>
        </Card>

        {/* Export Actions */}
        <div className="flex justify-between pt-4 border-t">
          <Button variant="outline" onClick={onClose} disabled={isExporting}>
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={filteredExpenses.length === 0 || isExporting}
            icon={isExporting ? Loader2 : Download}
            className={isExporting ? 'animate-pulse' : ''}
          >
            {isExporting ? 'Exporting...' : `Export ${exportSummary.totalRecords} Records`}
          </Button>
        </div>
      </div>
    </Modal>
  );
}