import ProductsManager from '@/components/admin/ProductsManager';
import { getProducts } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  const products = await getProducts();
  return <ProductsManager products={products} />;
}
