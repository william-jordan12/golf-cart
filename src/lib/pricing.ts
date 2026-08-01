export function parsePrice(price: string | number | null | undefined): number | null {
  if (price === null || price === undefined || String(price).trim() === '') return null;
  const n = parseFloat(String(price).replace(/[^0-9.]/g, ''));
  return isNaN(n) ? null : n;
}

export function formatPrice(n: number | null | undefined): string {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—';
  return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function computeOrderTotal(lineTotals: (number | null)[]): number | null {
  let total = 0;
  for (const t of lineTotals) {
    if (t === null) return null;
    total += t;
  }
  return total;
}
