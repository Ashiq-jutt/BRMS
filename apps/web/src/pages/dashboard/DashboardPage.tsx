import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth.store';
import { FolderKanban, CheckSquare, Users, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

type OverviewData = {
  activeProjects: number;
  totalTasks: number;
  activeMembers: number;
  openTasks: number;
};

const STATS = (d: OverviewData) => [
  { label: 'Active Projects', value: d.activeProjects, icon: FolderKanban, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950' },
  { label: 'Total Tasks', value: d.totalTasks, icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950' },
  { label: 'Team Members', value: d.activeMembers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950' },
  { label: 'Open Tasks', value: d.openTasks, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950' },
];

const MOCK_CHART = [
  { name: 'Mon', tasks: 12 }, { name: 'Tue', tasks: 19 }, { name: 'Wed', tasks: 8 },
  { name: 'Thu', tasks: 24 }, { name: 'Fri', tasks: 16 }, { name: 'Sat', tasks: 4 }, { name: 'Sun', tasks: 2 },
];

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { data, isLoading } = useQuery<OverviewData>({
    queryKey: ['analytics', 'overview'],
    queryFn: async () => {
      const res = await api.get('/analytics/overview');
      return res.data.data;
    },
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Good morning, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">Here's what's happening with your workspace today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card p-5 animate-pulse h-24" />
            ))
          : data && STATS(data).map(({ label, value, icon: Icon, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card p-5 flex items-center gap-4"
              >
                <div className={`${bg} ${color} p-3 rounded-xl`}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
                  <p className="text-xs text-slate-500">{label}</p>
                </div>
              </motion.div>
            ))
        }
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Tasks completed this week</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={MOCK_CHART} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: 12 }}
              />
              <Bar dataKey="tasks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { text: 'Task "Setup CI/CD pipeline" was completed', time: '2m ago', color: 'bg-green-500' },
              { text: 'New comment on "Design System v2"', time: '15m ago', color: 'bg-blue-500' },
              { text: '"Q3 Planning" sprint started', time: '1h ago', color: 'bg-purple-500' },
              { text: '3 new tasks added to "Mobile App"', time: '3h ago', color: 'bg-amber-500' },
            ].map(({ text, time, color }, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full ${color} mt-1.5 shrink-0`} />
                <div className="min-w-0">
                  <p className="text-xs text-slate-700 dark:text-slate-300">{text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
