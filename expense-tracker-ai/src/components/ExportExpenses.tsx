'use client';

import React, { useState } from 'react';
import { Download, Settings, FileSpreadsheet, Filter, Eye, Sparkles } from 'lucide-react';
import { Expense } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { AdvancedExportModal } from '@/components/AdvancedExportModal';

interface ExportExpensesProps {
  expenses: Expense[];
}

export function ExportExpenses({ expenses }: ExportExpensesProps) {
  const [isAdvancedExportOpen, setIsAdvancedExportOpen] = useState(false);

  const features = [
    { icon: FileSpreadsheet, text: 'Multiple formats: CSV, JSON, PDF reports' },
    { icon: Filter, text: 'Advanced filtering by date range and category' },
    { icon: Eye, text: 'Preview data before export' },
    { icon: Settings, text: 'Custom filenames and export options' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-blue-600 text-white rounded-lg">
              <Download className="w-6 h-6" />
            </div>
            Professional Data Export
            <Sparkles className="w-5 h-5 text-blue-600" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 mb-6 text-lg">
            Export your expense data with enterprise-grade tools and multiple format options.
            Perfect for analysis, reporting, and data backup.
          </p>

          <Button
            onClick={() => setIsAdvancedExportOpen(true)}
            size="lg"
            icon={Settings}
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
            disabled={expenses.length === 0}
          >
            Open Advanced Export ({expenses.length} expenses)
          </Button>

          {expenses.length === 0 && (
            <p className="text-amber-600 mt-4 font-medium">
              📊 Add some expenses first to unlock advanced export features
            </p>
          )}
        </CardContent>
      </Card>

      {/* Features Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg text-gray-800">Advanced Export Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 bg-white rounded-md shadow-sm">
                  <feature.icon className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-gray-700 font-medium">{feature.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tips:</h4>
            <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
              <li>Use date range filters to export specific time periods</li>
              <li>JSON format includes metadata perfect for developers</li>
              <li>PDF reports can be printed directly from your browser</li>
              <li>Preview your data before exporting to ensure accuracy</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      {expenses.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{expenses.length}</div>
                <div className="text-sm text-green-700">Total Records</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {new Set(expenses.map(e => e.category)).size}
                </div>
                <div className="text-sm text-purple-700">Categories</div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">3</div>
                <div className="text-sm text-orange-700">Export Formats</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Advanced Export Modal */}
      <AdvancedExportModal
        isOpen={isAdvancedExportOpen}
        onClose={() => setIsAdvancedExportOpen(false)}
        expenses={expenses}
      />
    </div>
  );
}