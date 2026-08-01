import SettingsForm from '@/components/admin/SettingsForm';
import PasswordForm from '@/components/admin/PasswordForm';
import { getSettingsMap } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const settings = await getSettingsMap();
  return (
    <div className="space-y-8">
      <SettingsForm initial={settings} />
      <PasswordForm />
    </div>
  );
}
