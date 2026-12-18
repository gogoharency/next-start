"use client";

import { useLayoutEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useTableStore } from "@/stores/useTableStore";

export function useTable(filterKeys: readonly string[]) {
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

  function search(values: Record<string, string>, refresh: () => void) {
    const next = new URLSearchParams();
    for (const key of filterKeys) {
      const value = values[key]?.trim();
      if (value) next.set(key, value);
    }

    // 查询和重置都回到第一页。只有实际查询条件不变时才需要主动刷新。
    const unchanged = filterKeys.every(
      key => (params.get(key)?.trim() ?? "") === (next.get(key) ?? ""),
    );
    if (page === 1 && unchanged) {
      refresh();
      return;
    }
    navigate(next, 1, pageSize);
  }

  return {
    params, page, pageSize, search,
    reset: (refresh: () => void) => search({}, refresh),
    changePage: (page: number, size: number) =>
      navigate(new URLSearchParams(params.toString()), size === pageSize ? page : 1, size),
  };
}
