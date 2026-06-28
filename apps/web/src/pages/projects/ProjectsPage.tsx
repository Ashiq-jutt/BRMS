import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Plus, FolderKanban } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '@bricks/types';
import { motion } from 'framer-motion';

const STATUS_COLOR: Record<string, string> = {
  planning: 'bg-slate-100 text-slate-600',
  active: 'bg-green-100 text-green-700',
  on_hold: 'bg-amber-100 text-amber-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function ProjectsPage() {
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  const { data, isLoading } = useQuery<{ data: Project[] }>({
    queryKey: ['projects'],
    queryFn: async () => (await api.get('/projects')).data,
  });

  const createMutation = useMutation({
    mutationFn: (payload: { name: string }) => api.post('/projects', payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['projects'] }); setShowForm(false); setName(''); },
  });

  const projects = data?.data ?? [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Projects</h1>
          <p className="text-sm text-slate-500 mt-0.5">{projects.length} projects in your workspace</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus size={14} /> New Project
        </button>
      </div>

      {showForm && (
        <div className="card p-4 flex items-center gap-3">
          <FolderKanban size={16} className="text-slate-400 shrink-0" />
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && name.trim()) createMutation.mutate({ name }); if (e.key === 'Escape') setShowForm(false); }}
            placeholder="Project name…"
            className="input flex-1"
          />
          <button onClick={() => createMutation.mutate({ name })} disabled={!name.trim()} className="btn-primary">
            Create
          </button>
          <button onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="card p-5 h-32 animate-pulse" />)}
        </div>
      ) : projects.length === 0 ? (
        <div className="card p-16 text-center">
          <FolderKanban size={32} className="mx-auto text-slate-300 mb-3" />
          <p className="text-sm text-slate-500">No projects yet. Create your first one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/projects/${p.id}`} className="card p-5 block hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: p.color || '#3b82f6' }}>
                    {p.name.charAt(0)}
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLOR[p.status]}`}>
                    {p.status.replace('_', ' ')}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{p.name}</h3>
                {p.description && <p className="text-xs text-slate-500 mt-1 line-clamp-2">{p.description}</p>}
                {p.dueDate && (
                  <p className="text-xs text-slate-400 mt-3">Due {new Date(p.dueDate).toLocaleDateString()}</p>
                )}
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
