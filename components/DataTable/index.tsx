"use client";

import { ReloadOutlined } from "@ant-design/icons";
import { Button, Table } from "antd";
import type { DataTableProps } from "./types";

export default function DataTable<T extends object>({
  page,
  pageSize,
  total,
  heading,
  toolbar,
  onPageChange,
  onRefresh,
  ...tableProps
}: DataTableProps<T>) {
  return (
    <>
      {(heading || toolbar || onRefresh) && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {heading}
          <div className="ml-auto flex gap-2">
            {toolbar}
            {onRefresh && (
              <Button aria-label="刷新列表" icon={<ReloadOutlined />} onClick={onRefresh} />
            )}
          </div>
        </div>
      )}
      <Table<T>
        {...tableProps}
        pagination={{
          current: page,
          pageSize,
          total,
          pageSizeOptions: [10, 20, 50],
          showSizeChanger: true,
          showTotal: (count) => `共 ${count} 条`,
          onChange: onPageChange,
        }}
      />
    </>
  );
}
