import type { Metadata } from 'next';
import Dashboard from '@/components/Dashboard';

export const metadata: Metadata = {
  title: 'Personal Finance Dashboard',
  description: 'Manage your personal finances with ease',
};

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your personal finance overview
        </p>
      </div>
      <Dashboard />
    </div>
  );
}