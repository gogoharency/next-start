"use client";

import { useLayoutEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useTableStore } from "@/stores/useTableStore";

type SearchValue = string | number | boolean | readonly (string | number)[] | null | undefined;

export function useTable(defaultRefresh?: () => void) {
  const params = useSearchParams();
  const pathname = usePathname();
  const setTableUrl = useTableStore((state) => state.setTableUrl);
  const query = params.toString();

  // 只记录 URL 已提交的条件，浏览器前进、后退也会更新菜单目标。
  useLayoutEffect(() => {
    setTableUrl(pathname, query ? `${pathname}?${query}` : pathname);
  }, [pathname, query, setTableUrl]);

  const current = Number(params.get("page"));
  const size = Number(params.get("pageSize"));
  const page = Number.isInteger(current) && current > 0 && current <= 2147483647 ? current : 1;
  const pageSize = [10, 20, 50].includes(size) ? size : 10;

  function navigate(next: URLSearchParams, page: number, size: number) {
    next.set("page", String(page));
    next.set("pageSize", String(size));
    // 仅更新客户端查询状态，保留浏览器前进、后退记录。
    if (next.toString() !== params.toString()) {
      window.history.pushState(null, "", `?${next}${window.location.hash}`);
    }
  }

  function search(values: Record<string, SearchValue>, refresh = defaultRefresh) {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(values)) {
      const text = String(value ?? "").trim();
      if (text) next.set(key, text);
    }
    // 重置时没有提交字段，需要比较 URL 上原有的筛选条件。
    const keys = Object.keys(values);
    const filters = keys.length ? keys : Array.from(params.keys()).filter(
      key => key !== "page" && key !== "pageSize",
    );
    if (refresh && page === 1 && filters.every(
      key => (params.get(key)?.trim() || null) === next.get(key),
    )) {
      refresh();
      return;
    }
    navigate(next, 1, pageSize);
  }

  function reset() {
    search({});
  }

  return {
    params, page, pageSize, search, reset,
    changePage: (page: number, size: number) =>
      navigate(new URLSearchParams(params.toString()), size === pageSize ? page : 1, size),
  };
}
