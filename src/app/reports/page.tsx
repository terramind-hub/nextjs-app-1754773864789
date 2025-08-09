import type { Metadata } from 'next';
import Reports from '@/components/Reports';

export const metadata: Metadata = {
  title: 'Reports - Personal Finance',
  description: 'Monthly and yearly financial reports and summaries',
};

export default function ReportsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Financial Reports</h1>
        <p className="text-muted-foreground">
          View comprehensive financial summaries and download detailed reports
        </p>
      </div>
      <Reports />
    </div>
  );
}