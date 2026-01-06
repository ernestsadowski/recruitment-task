"use client";

import React, { useState, useEffect } from "react";
import { Group, RangeSlider, Button, Text } from "@mantine/core";
import { useRouter, useSearchParams } from "next/navigation";

type Props = {
    min?: string;
    max?: string;
};

export default function PriceFilter({ min, max }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const defaultMin = 1;
    const defaultMax = 100;

    const parseNumber = (v?: string) => (v && !Number.isNaN(Number(v)) ? Number(v) : undefined);

    const initialMin = parseNumber(min) ?? defaultMin;
    const initialMax = parseNumber(max) ?? defaultMax;

    const [value, setValue] = useState<[number, number]>([initialMin, initialMax]);

    useEffect(() => {
        setValue([parseNumber(min) ?? defaultMin, parseNumber(max) ?? defaultMax]);
    }, [min, max]);

    const apply = () => {
        const params = new URLSearchParams(Array.from(searchParams.entries()));
        params.set("page", "1");
        params.set("price_min", String(value[0]));
        params.set("price_max", String(value[1]));
        router.push(`/products?${params.toString()}`);
    };

    const clear = () => {
        setValue([defaultMin, defaultMax]);
        const params = new URLSearchParams(Array.from(searchParams.entries()));
        params.set("page", "1");
        params.delete("price_min");
        params.delete("price_max");
        router.push(`/products?${params.toString()}`);
    };

    return (
        <div style={{ marginTop: 20 }}>
            <Text size="sm" mb={'xs'}>Cena: {value[0]} - {value[1]} $</Text>
            <RangeSlider
                min={defaultMin}
                max={defaultMax}
                step={10}
                value={value}
                onChange={(val) => setValue([val[0], val[1]])}
            />

            <Group mt={"md"}>
                <Button size="xs" variant="outline" onClick={clear}>Wyczyść</Button>
                <Button size="xs" onClick={apply}>Zastosuj</Button>
            </Group>
        </div>
    );
}
