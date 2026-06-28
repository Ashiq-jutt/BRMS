import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, CheckSquare, Users,
  BarChart3, DollarSign, UserCircle, Settings, Briefcase,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth.store';

const NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Projects', icon: FolderKanban, to: '/projects' },
  { label: 'Tasks', icon: CheckSquare, to: '/tasks' },
  { label: 'CRM', icon: Briefcase, to: '/crm' },
  { label: 'HR', icon: UserCircle, to: '/hr' },
  { label: 'Finance', icon: DollarSign, to: '/finance' },
  { label: 'Analytics', icon: BarChart3, to: '/analytics' },
  { label: 'Team', icon: Users, to: '/team' },
];

export default function Sidebar() {
  const { user } = useAuthStore();

  return (
    <aside className="w-60 shrink-0 flex flex-col bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 h-full">
      <div className="px-4 py-5 flex items-center gap-2 border-b border-slate-200 dark:border-slate-700">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">B</div>
        <span className="font-semibold text-slate-900 dark:text-white text-sm">Bricks</span>
      </div>

      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {NAV.map(({ label, icon: Icon, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <NavLink to="/settings" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
          <Settings size={16} />
          <span>Settings</span>
        </NavLink>
        <div className="flex items-center gap-2 mt-3 px-3">
          <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-semibold text-xs shrink-0">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-900 dark:text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
