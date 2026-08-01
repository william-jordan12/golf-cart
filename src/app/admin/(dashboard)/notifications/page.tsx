import { requireAdmin } from '@/lib/auth';
import NotificationsManager from '@/components/admin/NotificationsManager';

export const dynamic = 'force-dynamic';

export default async function AdminNotificationsPage() {
  await requireAdmin();
  return <NotificationsManager />;
}
