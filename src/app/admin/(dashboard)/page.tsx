import Link from 'next/link';
import { getProducts, getCategories, getSettingsMap } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [products, categories, settings] = await Promise.all([getProducts(), getCategories(), getSettingsMap()]);

  const stats = [
    { label: 'Products', value: products.length, href: '/admin/products' },
    { label: 'Categories', value: categories.length, href: '/admin/categories' },
    { label: 'Contact Email', value: settings.email || '—', href: '/admin/settings' },
    { label: 'WhatsApp', value: settings.whatsappNumber || '—', href: '/admin/settings' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:border-emerald-200 transition-all">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1 truncate">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/admin/products/new" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl p-6 transition-colors">
          <h3 className="font-semibold mb-1">Add New Product</h3>
          <p className="text-sm text-emerald-100">Create a new vehicle listing in the catalog</p>
        </Link>
        <Link href="/admin/categories" className="bg-white hover:bg-slate-50 text-slate-800 rounded-xl border border-slate-200 p-6 transition-colors">
          <h3 className="font-semibold mb-1">Manage Categories</h3>
          <p className="text-sm text-slate-500">Add or rename product categories</p>
        </Link>
        <Link href="/admin/settings" className="bg-white hover:bg-slate-50 text-slate-800 rounded-xl border border-slate-200 p-6 transition-colors">
          <h3 className="font-semibold mb-1">Contact Settings</h3>
          <p className="text-sm text-slate-500">Update your email, phone, and WhatsApp</p>
        </Link>
      </div>
    </div>
  );
}
