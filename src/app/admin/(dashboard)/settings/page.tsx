import SettingsForm from '@/components/admin/SettingsForm';
import { getSettingsMap } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const settings = await getSettingsMap();
  return <SettingsForm initial={settings} />;
}
