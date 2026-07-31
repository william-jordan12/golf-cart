import ProductForm from '@/components/admin/ProductForm';
import { getCategories } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminNewProductPage() {
  const categories = await getCategories();
  return <ProductForm product={null} categories={categories} />;
}
