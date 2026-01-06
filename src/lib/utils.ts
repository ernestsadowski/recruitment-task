export function mapProduct(p: any) {
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    description: p.description,
    images: Array.isArray(p.images) ? p.images : p.image ? [p.image] : [],
    category: p.category && typeof p.category === 'object' ? { name: p.category.name } : null,
  };
}

export function formatPrice(v: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
}

export function buildQueryString(params: {
  page?: number;
  category?: string | null;
  title?: string | null;
  price_min?: number | null;
  price_max?: number | null;
}) {
  const q = new URLSearchParams();
  if (params.page) q.set('page', String(params.page));
  if (params.category) q.set('category', params.category);
  if (params.title) q.set('title', params.title);
  if (typeof params.price_min !== 'undefined' && params.price_min !== null) q.set('price_min', String(params.price_min));
  if (typeof params.price_max !== 'undefined' && params.price_max !== null) q.set('price_max', String(params.price_max));
  return `/products?${q.toString()}`;
}
