import type { TableProps } from "antd";
import type { ReactNode } from "react";

export type DataTableProps<T extends object> = Omit<TableProps<T>, "pagination"> & {
  page: number;
  pageSize: number;
  total: number;
  heading?: ReactNode;
  toolbar?: ReactNode;
  onPageChange: (page: number, pageSize: number) => void;
  onRefresh?: () => void;
};
