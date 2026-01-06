"use client";

import React, { useState } from "react";
import { TextInput, Button, Group } from "@mantine/core";
import { useRouter, useSearchParams } from "next/navigation";

type Props = {
  selected?: string;
};

export default function SearchInput({ selected }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState<string>(selected ?? "");

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("page", "1");
    if (value && value.trim().length > 0) {
      params.set("title", value.trim());
    } else {
      params.delete("title");
    }
    // preserve other params (category etc.) automatically
    router.push(`/products?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
      <Group justify="space-between">
        <TextInput
          placeholder="Szukaj..."
          aria-label="Szukaj produktów"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button type="submit" onClick={(e) => handleSubmit(e)}>
          Szukaj
        </Button>
      </Group>
    </form>
  );
}
