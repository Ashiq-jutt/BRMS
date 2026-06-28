import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth.store';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password required'),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await api.post('/auth/login', data);
      setAuth(res.data.data.user, res.data.data.tokens);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Login failed';
      setError('root', { message: msg });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Welcome back</h2>
        <p className="text-sm text-slate-500 mt-0.5">Sign in to your workspace</p>
      </div>

      {errors.root && (
        <div className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-lg border border-red-200 dark:border-red-800">
          {errors.root.message}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
        <input {...register('email')} type="email" placeholder="you@company.com" className="input" />
        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
        <input {...register('password')} type="password" placeholder="••••••••" className="input" />
        {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center flex mt-2 disabled:opacity-60">
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <p className="text-center text-xs text-slate-500">
        No account?{' '}
        <Link to="/register" className="text-brand-600 hover:underline font-medium">Create workspace</Link>
      </p>
    </form>
  );
}
