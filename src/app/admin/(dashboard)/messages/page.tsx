import { requireAdmin } from '@/lib/auth';
import MessagesManager from '@/components/admin/MessagesManager';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  await requireAdmin();
  return <MessagesManager />;
}
