"use client";

import { create } from "zustand";

interface TableStore {
  tableUrls: Record<string, string>;
  setTableUrl: (path: string, href: string) => void;
}

export const useTableStore = create<TableStore>((set) => ({
  tableUrls: {},
  setTableUrl: (path, href) =>
    set((state) => {
      if (state.tableUrls[path] === href) return state;
      return { tableUrls: { ...state.tableUrls, [path]: href } };
    }),
}));
