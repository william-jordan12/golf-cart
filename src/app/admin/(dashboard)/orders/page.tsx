import { getOrders } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import OrdersManager from '@/components/admin/OrdersManager';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  await requireAdmin();
  const orders = await getOrders();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Orders</h1>
      <OrdersManager initialOrders={orders} />
    </div>
  );
}
