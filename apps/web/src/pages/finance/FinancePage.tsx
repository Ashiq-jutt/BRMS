import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { DollarSign, FileText, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const TABS = ['Invoices', 'Expenses', 'Budgets'] as const;
type Tab = typeof TABS[number];

const STATUS_COLOR: Record<string, string> = {
  draft: 'bg-slate-100 text-slate-600',
  sent: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
  overdue: 'bg-red-100 text-red-700',
  cancelled: 'bg-slate-100 text-slate-400',
};

export default function FinancePage() {
  const [tab, setTab] = useState<Tab>('Invoices');

  const { data: invoices } = useQuery({
    queryKey: ['finance', 'invoices'],
    queryFn: async () => (await api.get('/finance/invoices')).data.data,
    enabled: tab === 'Invoices',
  });

  const { data: expenses } = useQuery({
    queryKey: ['finance', 'expenses'],
    queryFn: async () => (await api.get('/finance/expenses')).data.data,
    enabled: tab === 'Expenses',
  });

  const totalRevenue = (invoices ?? []).filter((i: { status: string }) => i.status === 'paid').reduce((s: number, i: { total: number }) => s + i.total, 0);
  const totalExpenses = (expenses ?? []).reduce((s: number, e: { amount: number }) => s + e.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Finance</h1>
        <p className="text-sm text-slate-500 mt-0.5">Invoices, expenses and budgets</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Revenue (paid)', value: `$${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-green-600' },
          { label: 'Total Expenses', value: `$${totalExpenses.toLocaleString()}`, icon: DollarSign, color: 'text-red-600' },
          { label: 'Invoices', value: invoices?.length ?? '-', icon: FileText, color: 'text-blue-600' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card p-4 flex items-center gap-3">
            <Icon size={18} className={color} />
            <div>
              <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              tab === t ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Invoices' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(invoices ?? []).map((inv: { id: string; invoiceNumber: string; total: number; status: string; dueDate: string; currency: string }) => (
            <div key={inv.id} className="flex items-center gap-4 p-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{inv.invoiceNumber}</p>
                <p className="text-xs text-slate-500">Due {new Date(inv.dueDate).toLocaleDateString()}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLOR[inv.status] ?? 'bg-slate-100 text-slate-600'} capitalize`}>
                {inv.status}
              </span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{inv.currency} {inv.total.toLocaleString()}</p>
            </div>
          ))}
          {invoices?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No invoices yet</p>}
        </div>
      )}

      {tab === 'Expenses' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(expenses ?? []).map((exp: { id: string; description: string; category: string; amount: number; currency: string; status: string; date: string }) => (
            <div key={exp.id} className="flex items-center gap-4 p-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{exp.description}</p>
                <p className="text-xs text-slate-500 capitalize">{exp.category} · {new Date(exp.date).toLocaleDateString()}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                exp.status === 'approved' ? 'bg-green-100 text-green-700' :
                exp.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
              } capitalize`}>{exp.status}</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{exp.currency} {exp.amount.toLocaleString()}</p>
            </div>
          ))}
          {expenses?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No expenses yet</p>}
        </div>
      )}

      {tab === 'Budgets' && (
        <div className="card p-12 text-center">
          <p className="text-sm text-slate-500">Budget tracker — coming soon</p>
        </div>
      )}
    </div>
  );
}
