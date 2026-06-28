import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth.store';

const schema = z.object({
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'At least 8 characters'),
  organizationName: z.string().min(2, 'Workspace name too short'),
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await api.post('/auth/register', data);
      setAuth(res.data.data.user, res.data.data.tokens);
      navigate('/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Registration failed';
      setError('root', { message: msg });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Create workspace</h2>
        <p className="text-sm text-slate-500 mt-0.5">Start your 14-day free trial</p>
      </div>

      {errors.root && (
        <div className="bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-lg border border-red-200 dark:border-red-800">
          {errors.root.message}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Workspace name</label>
        <input {...register('organizationName')} placeholder="Acme Inc." className="input" />
        {errors.organizationName && <p className="text-xs text-red-500">{errors.organizationName.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Your name</label>
        <input {...register('name')} placeholder="John Doe" className="input" />
        {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Work email</label>
        <input {...register('email')} type="email" placeholder="you@company.com" className="input" />
        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
        <input {...register('password')} type="password" placeholder="Min. 8 characters" className="input" />
        {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center flex mt-2 disabled:opacity-60">
        {isSubmitting ? 'Creating workspace...' : 'Create workspace'}
      </button>

      <p className="text-center text-xs text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-600 hover:underline font-medium">Sign in</Link>
      </p>
    </form>
  );
}
