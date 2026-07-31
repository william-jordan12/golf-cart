import { Suspense } from 'react';
import ProductsContent from '@/components/ProductsContent';
import { getProducts, getCategories } from '@/lib/db';
import type { Product, Category } from '@/types';

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  let products: Product[] = [];
  let categories: Category[] = [];
  let dbError = false;
  try {
    [products, categories] = await Promise.all([getProducts(), getCategories()]);
  } catch {
    dbError = true;
  }

  return (
    <Suspense fallback={<div className="pt-28 pb-16 text-center"><p className="text-slate-500">Loading products...</p></div>}>
      {dbError && (
        <div className="pt-28 pb-0">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              The product catalog is temporarily unavailable. Please check back soon.
            </p>
          </div>
        </div>
      )}
      <ProductsContent products={products} categories={categories.map((c) => c.name)} />
    </Suspense>
  );
}
