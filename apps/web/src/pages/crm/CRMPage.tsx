import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Lead, Deal } from '@bricks/types';
import { Briefcase, Users, TrendingUp } from 'lucide-react';

const TABS = ['Leads', 'Contacts', 'Deals'] as const;
type Tab = typeof TABS[number];

const STAGE_COLOR: Record<string, string> = {
  prospecting: 'bg-slate-100 text-slate-600',
  qualification: 'bg-blue-100 text-blue-700',
  proposal: 'bg-purple-100 text-purple-700',
  negotiation: 'bg-amber-100 text-amber-700',
  closed_won: 'bg-green-100 text-green-700',
  closed_lost: 'bg-red-100 text-red-700',
};

export default function CRMPage() {
  const [tab, setTab] = useState<Tab>('Leads');

  const { data: leads } = useQuery<Lead[]>({
    queryKey: ['crm', 'leads'],
    queryFn: async () => (await api.get('/crm/leads')).data.data,
    enabled: tab === 'Leads',
  });

  const { data: deals } = useQuery<Deal[]>({
    queryKey: ['crm', 'deals'],
    queryFn: async () => (await api.get('/crm/deals')).data.data,
    enabled: tab === 'Deals',
  });

  const totalDealValue = deals?.reduce((sum, d) => sum + d.value, 0) ?? 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">CRM</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage your leads, contacts and deals</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Leads', value: leads?.length ?? '-', icon: Briefcase, color: 'text-blue-600' },
          { label: 'Active Deals', value: deals?.length ?? '-', icon: TrendingUp, color: 'text-green-600' },
          { label: 'Pipeline Value', value: `$${totalDealValue.toLocaleString()}`, icon: Users, color: 'text-purple-600' },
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

      {tab === 'Leads' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(leads ?? []).map((lead) => (
            <div key={lead.id} className="flex items-center gap-4 p-4">
              <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-700 dark:text-brand-300 text-sm font-semibold">
                {lead.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{lead.name}</p>
                <p className="text-xs text-slate-500">{lead.email} · {lead.company}</p>
              </div>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 capitalize">{lead.status}</span>
              {lead.value && <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">${lead.value.toLocaleString()}</span>}
            </div>
          ))}
          {leads?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No leads yet</p>}
        </div>
      )}

      {tab === 'Deals' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(deals ?? []).map((deal) => (
            <div key={deal.id} className="flex items-center gap-4 p-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{deal.title}</p>
                {deal.closeDate && <p className="text-xs text-slate-500">Close: {new Date(deal.closeDate).toLocaleDateString()}</p>}
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STAGE_COLOR[deal.stage] ?? 'bg-slate-100 text-slate-600'}`}>
                {deal.stage.replace('_', ' ')}
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">${deal.value.toLocaleString()}</span>
            </div>
          ))}
          {deals?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No deals yet</p>}
        </div>
      )}

      {tab === 'Contacts' && (
        <div className="card p-12 text-center">
          <p className="text-sm text-slate-500">Contacts tab — coming soon</p>
        </div>
      )}
    </div>
  );
}
