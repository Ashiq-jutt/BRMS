import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { UserCircle, Clock, Calendar } from 'lucide-react';
import { useState } from 'react';

const TABS = ['Employees', 'Attendance', 'Leave Requests'] as const;
type Tab = typeof TABS[number];

export default function HRPage() {
  const [tab, setTab] = useState<Tab>('Employees');

  const { data: employees } = useQuery({
    queryKey: ['hr', 'employees'],
    queryFn: async () => (await api.get('/hr/employees')).data.data,
    enabled: tab === 'Employees',
  });

  const { data: leaves } = useQuery({
    queryKey: ['hr', 'leaves'],
    queryFn: async () => (await api.get('/hr/leaves')).data.data,
    enabled: tab === 'Leave Requests',
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">HR</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage employees, attendance and leave</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Employees', value: employees?.length ?? '-', icon: UserCircle, color: 'text-blue-600' },
          { label: 'Present Today', value: '-', icon: Clock, color: 'text-green-600' },
          { label: 'Pending Leaves', value: leaves?.filter((l: { status: string }) => l.status === 'pending').length ?? '-', icon: Calendar, color: 'text-amber-600' },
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

      {tab === 'Employees' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(employees ?? []).map((emp: { id: string; jobTitle: string; employmentType: string; user?: { name: string; email: string; avatar?: string } }) => (
            <div key={emp.id} className="flex items-center gap-4 p-4">
              <div className="w-9 h-9 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-semibold text-sm">
                {emp.user?.name?.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{emp.user?.name}</p>
                <p className="text-xs text-slate-500">{emp.user?.email}</p>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{emp.jobTitle}</p>
              <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full capitalize">{emp.employmentType.replace('_', ' ')}</span>
            </div>
          ))}
          {employees?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No employees yet</p>}
        </div>
      )}

      {tab === 'Leave Requests' && (
        <div className="card divide-y divide-slate-100 dark:divide-slate-700">
          {(leaves ?? []).map((leave: { id: string; type: string; days: number; status: string; employee?: { user?: { name: string } }; startDate: string; endDate: string }) => (
            <div key={leave.id} className="flex items-center gap-4 p-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{leave.employee?.user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{leave.type} leave · {leave.days} day(s)</p>
              </div>
              <p className="text-xs text-slate-400">
                {new Date(leave.startDate).toLocaleDateString()} – {new Date(leave.endDate).toLocaleDateString()}
              </p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                leave.status === 'approved' ? 'bg-green-100 text-green-700' :
                leave.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
              } capitalize`}>{leave.status}</span>
            </div>
          ))}
          {leaves?.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No leave requests</p>}
        </div>
      )}

      {tab === 'Attendance' && (
        <div className="card p-12 text-center">
          <p className="text-sm text-slate-500">Attendance tracker — coming soon</p>
        </div>
      )}
    </div>
  );
}
