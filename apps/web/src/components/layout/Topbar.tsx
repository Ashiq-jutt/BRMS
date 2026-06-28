import { Bell, Search, Sun, Moon } from 'lucide-react';
import { useThemeStore } from '@/store/theme.store';
import { useAuthStore } from '@/store/auth.store';
import { useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';

export default function Topbar() {
  const { isDark, toggle } = useThemeStore();
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await api.post('/auth/logout'); } catch { /* silent */ }
    logout();
    navigate('/login');
  };

  return (
    <header className="h-14 shrink-0 flex items-center gap-4 px-6 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search anything..."
            className="input pl-9 py-1.5 text-xs"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={toggle}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors relative">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>

        <button
          onClick={handleLogout}
          className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors px-2 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
