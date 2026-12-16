"use client";

import { useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";

export function useTable(filters: Record<string, string>, pageSize: number) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, startTransition] = useTransition();

  function navigate(values: Record<string, string>, page: number, size: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(values)) {
      if (value?.trim()) params.set(key, value.trim());
    }
    params.set("page", String(page));
    params.set("pageSize", String(size));
    startTransition(() => router.push(`${pathname}?${params}`, { scroll: false }));
  }

  return {
    loading,
    search: (values: Record<string, string>) => navigate(values, 1, pageSize),
    reset: () => navigate({}, 1, pageSize),
    refresh: () => startTransition(() => router.refresh()),
    changePage: (page: number, size: number) =>
      navigate(filters, size === pageSize ? page : 1, size),
  };
}
