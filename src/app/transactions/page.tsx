import type { Metadata } from 'next';
import TransactionManager from '@/components/TransactionManager';

export const metadata: Metadata = {
  title: 'Transactions | Personal Finance',
  description: 'Manage your financial transactions, add new entries, and track your spending.',
};

export default function TransactionsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground">
          Manage your financial transactions and track your spending patterns.
        </p>
      </div>
      
      <TransactionManager />
    </div>
  );
}