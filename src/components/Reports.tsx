'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Download, TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { Transaction, Account, Budget } from '@/types/finance';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { formatCurrency } from '@/lib/utils';
import { sampleTransactions, sampleAccounts, sampleBudgets } from '@/lib/data';

interface ReportData {
  period: string;
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  topCategories: { category: string; amount: number; percentage: number }[];
  monthlyTrend: { month: string; income: number; expenses: number; savings: number }[];
  budgetPerformance: { category: string; budgeted: number; spent: number; remaining: number }[];
}

export default function Reports() {
  const [transactions] = useLocalStorage<Transaction[]>('transactions', sampleTransactions);
  const [accounts] = useLocalStorage<Account[]>('accounts', sampleAccounts);
  const [budgets] = useLocalStorage<Budget[]>('budgets', sampleBudgets);
  
  const [reportPeriod, setReportPeriod] = useState<string>('current-month');
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = async () => {
    setIsGenerating(true);
    
    // Simulate report generation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const now = new Date();
    let startDate: Date;
    let endDate: Date = new Date(now);
    let periodLabel: string;

    switch (reportPeriod) {
      case 'current-month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        periodLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        break;
      case 'last-month':
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        endDate = new Date(now.getFullYear(), now.getMonth(), 0);
        periodLabel = startDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        break;
      case 'current-year':
        startDate = new Date(now.getFullYear(), 0, 1);
        periodLabel = now.getFullYear().toString();
        break;
      case 'last-year':
        startDate = new Date(now.getFullYear() - 1, 0, 1);
        endDate = new Date(now.getFullYear() - 1, 11, 31);
        periodLabel = (now.getFullYear() - 1).toString();
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        periodLabel = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }

    // Filter transactions for the period
    const periodTransactions = (transactions ?? []).filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    // Calculate totals
    const totalIncome = periodTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = periodTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netSavings = totalIncome - totalExpenses;

    // Calculate top categories
    const categoryTotals = periodTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const topCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // Generate monthly trend (last 6 months)
    const monthlyTrend = [];
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      
      const monthTransactions = (transactions ?? []).filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate >= monthStart && transactionDate <= monthEnd;
      });

      const monthIncome = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      const monthExpenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      monthlyTrend.push({
        month: monthStart.toLocaleDateString('en-US', { month: 'short' }),
        income: monthIncome,
        expenses: monthExpenses,
        savings: monthIncome - monthExpenses
      });
    }

    // Calculate budget performance
    const budgetPerformance = (budgets ?? []).map(budget => {
      const categorySpent = periodTransactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        category: budget.category,
        budgeted: budget.amount,
        spent: categorySpent,
        remaining: budget.amount - categorySpent
      };
    });

    setReportData({
      period: periodLabel,
      totalIncome,
      totalExpenses,
      netSavings,
      topCategories,
      monthlyTrend,
      budgetPerformance
    });

    setIsGenerating(false);
  };

  const exportReport = () => {
    if (!reportData) return;

    const reportContent = `
Financial Report - ${reportData.period}
=====================================

SUMMARY
-------
Total Income: ${formatCurrency(reportData.totalIncome)}
Total Expenses: ${formatCurrency(reportData.totalExpenses)}
Net Savings: ${formatCurrency(reportData.netSavings)}

TOP EXPENSE CATEGORIES
---------------------
${reportData.topCategories.map(cat => 
  `${cat.category}: ${formatCurrency(cat.amount)} (${cat.percentage.toFixed(1)}%)`
).join('\n')}

MONTHLY TREND
-------------
${reportData.monthlyTrend.map(month => 
  `${month.month}: Income ${formatCurrency(month.income)}, Expenses ${formatCurrency(month.expenses)}, Savings ${formatCurrency(month.savings)}`
).join('\n')}

BUDGET PERFORMANCE
------------------
${reportData.budgetPerformance.map(budget => 
  `${budget.category}: Budgeted ${formatCurrency(budget.budgeted)}, Spent ${formatCurrency(budget.spent)}, Remaining ${formatCurrency(budget.remaining)}`
).join('\n')}

Generated on: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `financial-report-${reportData.period.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    generateReport();
  }, [reportPeriod]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Financial Reports</h1>
          <p className="text-muted-foreground">
            Generate comprehensive financial reports and insights
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={reportPeriod} onValueChange={setReportPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-month">Current Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="current-year">Current Year</SelectItem>
              <SelectItem value="last-year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            onClick={generateReport} 
            disabled={isGenerating}
            variant="outline"
          >
            {isGenerating ? 'Generating...' : 'Refresh Report'}
          </Button>
          <Button 
            onClick={exportReport} 
            disabled={!reportData}
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {reportData && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(reportData.totalIncome)}
                </div>
                <p className="text-xs text-muted-foreground">
                  For {reportData.period}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                <TrendingDown className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(reportData.totalExpenses)}
                </div>
                <p className="text-xs text-muted-foreground">
                  For {reportData.period}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Savings</CardTitle>
                <DollarSign className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${reportData.netSavings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(reportData.netSavings)}
                </div>
                <p className="text-xs text-muted-foreground">
                  For {reportData.period}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Top Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Top Expense Categories</CardTitle>
              <CardDescription>
                Your highest spending categories for {reportData.period}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.topCategories.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">
                    No expense data available for this period
                  </p>
                ) : (
                  reportData.topCategories.map((category, index) => (
                    <div key={category.category} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">#{index + 1}</Badge>
                        <span className="font-medium">{category.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{formatCurrency(category.amount)}</div>
                        <div className="text-sm text-muted-foreground">
                          {category.percentage.toFixed(1)}% of total
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trend */}
          <Card>
            <CardHeader>
              <CardTitle>6-Month Trend</CardTitle>
              <CardDescription>
                Income, expenses, and savings over the last 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.monthlyTrend.map((month) => (
                  <div key={month.month} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{month.month}</span>
                      <div className="flex gap-4 text-sm">
                        <span className="text-green-600">
                          Income: {formatCurrency(month.income)}
                        </span>
                        <span className="text-red-600">
                          Expenses: {formatCurrency(month.expenses)}
                        </span>
                        <span className={month.savings >= 0 ? 'text-green-600' : 'text-red-600'}>
                          Savings: {formatCurrency(month.savings)}
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ 
                          width: month.income > 0 ? `${Math.min((month.savings / month.income) * 100, 100)}%` : '0%' 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Budget Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Budget Performance</CardTitle>
              <CardDescription>
                How your spending compares to your budgets for {reportData.period}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.budgetPerformance.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">
                    No budgets set up yet
                  </p>
                ) : (
                  reportData.budgetPerformance.map((budget) => (
                    <div key={budget.category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{budget.category}</span>
                        <div className="text-right">
                          <div className="text-sm">
                            {formatCurrency(budget.spent)} / {formatCurrency(budget.budgeted)}
                          </div>
                          <div className={`text-sm ${budget.remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {budget.remaining >= 0 ? 'Under' : 'Over'} by {formatCurrency(Math.abs(budget.remaining))}
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            budget.spent <= budget.budgeted ? 'bg-green-600' : 'bg-red-600'
                          }`}
                          style={{ 
                            width: `${Math.min((budget.spent / budget.budgeted) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}