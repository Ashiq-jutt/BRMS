import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useState } from 'react';
import KanbanBoard from '@/components/tasks/KanbanBoard';
import { List, Columns, Calendar } from 'lucide-react';

type View = 'kanban' | 'list';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [view, setView] = useState<View>('kanban');

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', id],
    queryFn: async () => (await api.get(`/projects/${id}`)).data.data,
    enabled: !!id,
  });

  if (isLoading) return <div className="animate-pulse card h-64" />;
  if (!project) return <p className="text-sm text-slate-500">Project not found.</p>;

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{project.name}</h1>
          {project.description && <p className="text-sm text-slate-500 mt-0.5">{project.description}</p>}
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-lg">
          {([['kanban', Columns], ['list', List]] as [View, typeof List][]).map(([v, Icon]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                view === v
                  ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Icon size={13} />{v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {view === 'kanban' && <KanbanBoard projectId={id!} />}
        {view === 'list' && <p className="text-sm text-slate-500">List view — coming soon</p>}
      </div>
    </div>
  );
}
