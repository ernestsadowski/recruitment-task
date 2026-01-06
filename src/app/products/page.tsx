import { Container, Title, Table, Group, Text, Image, Badge, Paper } from "@mantine/core";
import Link from "next/link";
import { getProducts } from "@/api/products";
import PaginationNav from "@/components/PaginationNav";
import { formatPrice } from "@/lib/utils";
import { redirect } from "next/navigation";

type Props = { searchParams?: { page?: string; category?: string; title?: string; price_min?: string; price_max?: string } | Promise<{ page?: string; category?: string; title?: string; price_min?: string; price_max?: string } | undefined> };

export default async function ProductsPage({ searchParams }: Props) {
  const params = (await searchParams) ?? {};
  const parsed = parseInt(params.page ?? "1", 10);
  const page = Number.isNaN(parsed) ? 1 : Math.max(1, parsed);
  const limit = 10;
  const offset = (page - 1) * limit;

  const currentCategory = params.category; // now contains category id (string)
  const currentTitle = params.title;
  const currentPriceMin = params.price_min ? Number(params.price_min) : undefined;
  const currentPriceMax = params.price_max ? Number(params.price_max) : undefined;

  let { products, hasMore } = await getProducts(offset, limit, currentCategory, currentTitle, currentPriceMin, currentPriceMax);

  // If the requested page is beyond available data (empty result) try to find the last non-empty page
  if (products.length === 0 && page > 1) {
    let currentPage = page;
    let currentProducts = products;
    let currentHasMore = hasMore;

    while (currentPage > 1 && currentProducts.length === 0) {
      currentPage -= 1;
      const result = await getProducts((currentPage - 1) * limit, limit, currentCategory, currentTitle);
      currentProducts = result.products;
      currentHasMore = result.hasMore;
    }

    // Redirect to the last page that had data (or to page 1)
    if (currentPage !== page) {
      const paramsOut = new URLSearchParams();
      paramsOut.set("page", String(currentPage));
      if (currentCategory) paramsOut.set("category", currentCategory);
      if (currentTitle) paramsOut.set("title", currentTitle);
      redirect(`/products?${paramsOut.toString()}`);
    }

    products = currentProducts;
    hasMore = currentHasMore;
  }

  return (
    <>
      <Title order={2} mb="md">Tabela produktów</Title>

      {products.length === 0 ? (
        <Paper withBorder shadow="sm" p="md" radius="md">
          <Text style={{ textAlign: 'center' }} color="dimmed">Brak produktów — spróbuj zmienić filtry.</Text>
        </Paper>
      ) : (
        <Table verticalSpacing="sm" highlightOnHover>
          <caption style={{ textAlign: 'left', padding: '8px 0' }}>{products.length} produktów</caption>
          <thead>
            <tr>
              <th>Produkt</th>
              <th>Kategoria</th>
              <th style={{ textAlign: 'right' }}>Cena</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td >
                  <Group wrap="nowrap">
                    {p.images?.[0] ? (
                      <Image src={p.images[0]} width={64} height={64} alt={p.title} fit="contain" style={{ width: 64, height: 64 }} />
                    ) : (
                      <div style={{ width: 64, height: 64, background: '#f0f0f0', borderRadius: 8 }} />
                    )}

                    <div>
                      <Text fw={600} lineClamp={1}>{p.title}</Text>
                      <Text size="xs" color="dimmed" lineClamp={2}>{p.description}</Text>
                    </div>
                  </Group>
                </td>

                <td><Badge variant="light" fullWidth>{p.category?.name ?? '—'}</Badge></td>

                <td style={{ textAlign: 'right' }}><Text fw={700}>{formatPrice(p.price)}</Text></td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
        {/* Use client-side Pagination component that preserves filters */}
        <PaginationNav
          page={page}
          total={Math.max(1, (typeof (hasMore) !== 'undefined' ? (hasMore ? page + 1 : page) : page))}
          params={{
            category: currentCategory ?? null,
            title: currentTitle ?? null,
            price_min: currentPriceMin !== undefined ? String(currentPriceMin) : null,
            price_max: currentPriceMax !== undefined ? String(currentPriceMax) : null,
          }}
        />
      </div>
    </>
  );
}
