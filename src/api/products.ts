import { mapProduct } from "@/lib/utils";

export type Product = {
  id: number;
  title: string;
  price: number;
  description?: string;
  images?: string[];
  category?: { name: string } | null;
};

// Server-side helper to fetch products page-by-page from EscuelaJS
// Supports `title`, `categoryId`, `price_min`, `price_max` and pagination via `offset`/`limit`.
export async function getProducts(offset = 0, limit = 10, categoryId?: string | number, title?: string, price_min?: number, price_max?: number) {
  const url = new URL("https://api.escuelajs.co/api/v1/products");
  const params = url.searchParams;
  params.set("limit", String(limit));
  params.set("offset", String(offset));

  if (title) params.set("title", title);
  if (typeof price_min !== "undefined") params.set("price_min", String(price_min));
  if (typeof price_max !== "undefined") params.set("price_max", String(price_max));
  if (typeof categoryId !== "undefined" && categoryId !== null && String(categoryId) !== "") params.set("categoryId", String(categoryId));

  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Failed to fetch products from EscuelaJS: ${res.status} ${res.statusText}`);

  const raw: any[] = await res.json();
  // EscuelaJS returns an array of products
  const products = raw.map(mapProduct);
  const hasMore = products.length === limit; // best-effort
  return { products, hasMore };
}
