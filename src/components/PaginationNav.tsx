"use client";

import React from "react";
import { Pagination } from "@mantine/core";
import { useRouter } from "next/navigation";

type Params = {
  category?: string | null;
  title?: string | null;
  price_min?: string | null;
  price_max?: string | null;
};

type Props = {
  page: number;
  total: number; // total pages
  params?: Params;
};

export default function PaginationNav({ page, total, params }: Props) {
  const router = useRouter();

  const handleChange = (p: number) => {
    const search = new URLSearchParams();
    search.set("page", String(p));
    if (params?.category) search.set("category", params.category);
    if (params?.title) search.set("title", params.title);
    if (params?.price_min) search.set("price_min", params.price_min);
    if (params?.price_max) search.set("price_max", params.price_max);
    router.push(`/products?${search.toString()}`);
  };

  return <Pagination value={page} total={total} onChange={handleChange} />;
}
