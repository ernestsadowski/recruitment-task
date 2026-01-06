import { ReactNode } from "react";
import { Container, Paper, Title } from "@mantine/core";
import SearchInput from "@/components/SearchInput";
import CategorySelect from "@/components/CategorySelect";
import PriceFilter from "@/components/PriceFilter";
import { getCategories } from "@/api/categories";

type Props = {
  children: ReactNode;
  searchParams?: { [key: string]: string | undefined } | Promise<any>;
};

export default async function ProductsLayout({ children, searchParams }: Props) {
  const params = (await searchParams) ?? {};
  const categories = await getCategories();

  return (
    <Container size="md" py="xl">
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: "0 0 280px", minWidth: 240 }}>
          <Paper withBorder shadow="xs" p="md" radius="md">
            <Title order={4} mb="sm">Filtry</Title>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <SearchInput selected={typeof params.title === "string" ? params.title : undefined} />
              <CategorySelect categories={categories} selected={typeof params.category === "string" ? params.category : undefined} />
              <PriceFilter min={typeof params.price_min === "string" ? params.price_min : undefined} max={typeof params.price_max === "string" ? params.price_max : undefined} />
            </div>
          </Paper>
        </div>

        <div style={{ flex: "1 1 0", minWidth: 0 }}>{children}</div>
      </div>
    </Container>
  );
}
