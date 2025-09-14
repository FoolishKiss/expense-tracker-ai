'use client';

import React from 'react';
import { Expense } from '@/types';
import { CloudExportHub } from '@/components/CloudExportHub';

interface ExportExpensesProps {
  expenses: Expense[];
}

export function ExportExpenses({ expenses }: ExportExpensesProps) {
  return <CloudExportHub expenses={expenses} />;
}