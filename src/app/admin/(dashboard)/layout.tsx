import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminNotificationCenter from '@/components/admin/AdminNotificationCenter';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <div className="min-h-screen bg-slate-100 md:flex">
        <AdminSidebar />
        <main className="flex-1 p-4 md:p-8 min-w-0">{children}</main>
      </div>
      <AdminNotificationCenter />
    </>
  );
}
