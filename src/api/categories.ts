// Fetch categories from EscuelaJS. Returns array of { id, name }.
export async function getCategories() {
  const res = await fetch(`https://api.escuelajs.co/api/v1/categories`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Failed to fetch categories: ${res.status} ${res.statusText}`);
  const raw = await res.json();

  // Expecting an array of { id, name, ... }
  if (Array.isArray(raw)) return raw.map((c: any) => ({ id: c.id, name: String(c.name) }));
  return [];
}
