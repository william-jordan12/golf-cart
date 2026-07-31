import LoginForm from '@/components/admin/LoginForm';
import Link from 'next/link';

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800">Admin Panel</h1>
              <p className="text-xs text-slate-500">Sign in to manage your catalog</p>
            </div>
          </div>
          <LoginForm />
        </div>
        <p className="text-center mt-4">
          <Link href="/" className="text-slate-400 hover:text-emerald-400 text-sm transition-colors">&larr; Back to website</Link>
        </p>
      </div>
    </div>
  );
}
