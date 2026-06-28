import { useAuthStore } from '@/store/auth.store';
import { useThemeStore } from '@/store/theme.store';
import { Sun, Moon } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuthStore();
  const { isDark, toggle } = useThemeStore();

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">Manage your profile and preferences</p>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-700 dark:text-brand-300 text-2xl font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-slate-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <p className="text-xs text-slate-400 mt-0.5 capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Appearance</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-700 dark:text-slate-300">Theme</p>
            <p className="text-xs text-slate-400 mt-0.5">Switch between light and dark mode</p>
          </div>
          <button
            onClick={toggle}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
              isDark
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isDark ? <Moon size={14} /> : <Sun size={14} />}
            {isDark ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>

      <div className="card p-6 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Workspace</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-sm text-slate-700 dark:text-slate-300">Organization ID</span>
            <span className="text-xs text-slate-400 font-mono">{user?.organizationId}</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-slate-700 dark:text-slate-300">Member since</span>
            <span className="text-xs text-slate-400">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
