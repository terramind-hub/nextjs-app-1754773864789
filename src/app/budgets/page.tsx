import type { Metadata } from 'next';
import BudgetTracker from '@/components/BudgetTracker';

export const metadata: Metadata = {
  title: 'Budgets - Personal Finance',
  description: 'Track your budgets and spending limits across different categories',
};

export default function BudgetsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Budget Management</h1>
        <p className="text-muted-foreground mt-2">
          Set spending limits and track your progress across different categories
        </p>
      </div>
      
      <BudgetTracker />
    </div>
  );
}