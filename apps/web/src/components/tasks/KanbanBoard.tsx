import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { Task } from '@bricks/types';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: 'bg-slate-400' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-blue-500' },
  { id: 'in_review', label: 'In Review', color: 'bg-amber-500' },
  { id: 'done', label: 'Done', color: 'bg-green-500' },
];

const PRIORITY_COLOR: Record<string, string> = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-amber-100 text-amber-700',
  urgent: 'bg-red-100 text-red-700',
};

type Props = { projectId: string };

export default function KanbanBoard({ projectId }: Props) {
  const qc = useQueryClient();
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');

  const { data } = useQuery<Task[]>({
    queryKey: ['tasks', projectId],
    queryFn: async () => (await api.get('/tasks', { params: { projectId } })).data.data,
  });

  const createMutation = useMutation({
    mutationFn: (payload: { title: string; projectId: string; status: string }) =>
      api.post('/tasks', payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['tasks', projectId] }); setAddingTo(null); setNewTitle(''); },
  });

  const moveMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      api.patch(`/tasks/${id}/position`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks', projectId] }),
  });

  const tasks = data ?? [];

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); };
  const handleDrop = (e: React.DragEvent, status: string) => {
    const id = e.dataTransfer.getData('taskId');
    if (id) moveMutation.mutate({ id, status });
  };

  return (
    <div className="flex gap-4 h-full overflow-x-auto pb-4">
      {COLUMNS.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);
        return (
          <div
            key={col.id}
            className="flex flex-col w-72 shrink-0"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.id)}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className={`w-2 h-2 rounded-full ${col.color}`} />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                {col.label}
              </span>
              <span className="ml-auto text-xs text-slate-400 bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded-full">
                {colTasks.length}
              </span>
            </div>

            <div className="flex-1 space-y-2 min-h-[100px]">
              {colTasks.map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('taskId', task.id)}
                  className="card p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                >
                  <p className="text-xs font-medium text-slate-900 dark:text-white leading-relaxed">{task.title}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${PRIORITY_COLOR[task.priority]}`}>
                      {task.priority}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-slate-400">
                        {new Date(task.dueDate).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {addingTo === col.id ? (
                <div className="card p-3 space-y-2">
                  <textarea
                    autoFocus
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey && newTitle.trim()) {
                        e.preventDefault();
                        createMutation.mutate({ title: newTitle.trim(), projectId, status: col.id });
                      }
                      if (e.key === 'Escape') setAddingTo(null);
                    }}
                    placeholder="Task title…"
                    rows={2}
                    className="input text-xs resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => createMutation.mutate({ title: newTitle.trim(), projectId, status: col.id })}
                      disabled={!newTitle.trim()}
                      className="btn-primary text-xs py-1"
                    >Add</button>
                    <button onClick={() => setAddingTo(null)} className="btn-secondary text-xs py-1">Cancel</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setAddingTo(col.id)}
                  className="w-full flex items-center gap-2 p-2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <Plus size={12} /> Add task
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
