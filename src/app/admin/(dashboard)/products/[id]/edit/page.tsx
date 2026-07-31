import { notFound } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { getProduct, getCategories } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function AdminEditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([getProduct(id), getCategories()]);
  if (!product) notFound();
  return <ProductForm product={product} categories={categories} />;
}
