"use client";

import React from "react";
import { Select } from "@mantine/core";
import { useRouter, useSearchParams } from "next/navigation";

type Category = { id: number; name: string };

type Props = {
  categories: Category[];
  selected?: string; // category id as string
};

export default function CategorySelect({ categories, selected }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const data = categories.map((c) => ({ value: String(c.id), label: c.name }));

  const paramCategory = searchParams?.get("category") ?? null;
  const currentValue = selected ?? paramCategory ?? null;

  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("page", "1");
    if (!value) {
      params.delete("category");
    } else {
      params.set("category", value);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <Select
      aria-label="Wybierz kategorię"
      name="category"
      placeholder="Wszystkie"
      data={data}
      value={currentValue}
      onChange={handleChange}
      clearable
    />
  );
}

