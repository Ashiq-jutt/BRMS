import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Task } from '@bricks/types';
import { CheckSquare, Clock, AlertTriangle } from 'lucide-react';

const PRIORITY_DOT: Record<string, string> = {
  low: 'bg-slate-400', medium: 'bg-blue-500', high: 'bg-amber-500', urgent: 'bg-red-500',
};

export default function TasksPage() {
  const { data, isLoading } = useQuery<Task[]>({
    queryKey: ['tasks', 'my'],
    queryFn: async () => (await api.get('/tasks')).data.data,
  });

  const tasks = data ?? [];
  const open = tasks.filter((t) => t.status !== 'done' && t.status !== 'cancelled');
  const overdue = open.filter((t) => t.dueDate && new Date(t.dueDate) < new Date());

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Tasks</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {open.length} open · {overdue.length} overdue
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Open', value: open.length, icon: CheckSquare, color: 'text-blue-600' },
          { label: 'In Progress', value: tasks.filter((t) => t.status === 'in_progress').length, icon: Clock, color: 'text-amber-600' },
          { label: 'Overdue', value: overdue.length, icon: AlertTriangle, color: 'text-red-600' },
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

      <div className="card divide-y divide-slate-100 dark:divide-slate-700">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="p-4 animate-pulse h-12" />)
          : open.length === 0
          ? (
            <div className="p-12 text-center">
              <CheckSquare size={28} className="mx-auto text-green-400 mb-2" />
              <p className="text-sm text-slate-500">All caught up!</p>
            </div>
          )
          : open.map((task) => (
            <div key={task.id} className="flex items-center gap-3 p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <span className={`w-2 h-2 rounded-full shrink-0 ${PRIORITY_DOT[task.priority]}`} />
              <p className="flex-1 text-sm text-slate-900 dark:text-white">{task.title}</p>
              <span className="text-xs text-slate-400 capitalize">{task.status.replace('_', ' ')}</span>
              {task.dueDate && (
                <span className={`text-xs ${new Date(task.dueDate) < new Date() ? 'text-red-500' : 'text-slate-400'}`}>
                  {new Date(task.dueDate).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                </span>
              )}
            </div>
          ))
        }
      </div>
    </div>
  );
}
