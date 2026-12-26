"use client";

import { useQuery } from "@tanstack/react-query";
import { getDict } from "@/lib/dict/dict.api";

export function useDict(code: string) {
  return useQuery({
    queryKey: ["dicts", code],
    queryFn: ({ signal }) => getDict(code, signal),
    select: options => ({
      options,
      labels: new Map(options.map(item => [item.value, item.label])),
    }),
  });
}
