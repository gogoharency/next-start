"use client";

import { Avatar, Form, Input, type TableColumnsType } from "antd";
import DataTable from "@/components/DataTable";
import SearchForm from "@/components/SearchForm";
import { useTable } from "@/hooks/useTable";
import type { Role } from "./roles.server";

interface RoleListProps {
  rows: Role[];
  total: number;
  page: number;
  pageSize: number;
  rolename: string;
}

const columns: TableColumnsType<Role> = [
  { title: "ID", dataIndex: "id", width: 72 },
  {
    title: "角色头像",
    dataIndex: "photo",
    width: 104,
    align: "center",
    render: (photo: string, role) => (
      <Avatar src={photo || undefined} style={{ background: "#e6f4ff", color: "#0958d9" }}>
        {role.rolename.slice(0, 1)}
      </Avatar>
    ),
  },
  { title: "角色名称", dataIndex: "rolename" },
];

export default function RoleList({ rows, rolename, ...pagination }: RoleListProps) {
  const table = useTable({ rolename }, pagination.pageSize);

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-slate-200 pb-5">
        <SearchForm<{ rolename: string }>
          key={rolename}
          initialValues={{ rolename }}
          onSearch={table.search}
          onReset={table.reset}
          loading={table.loading}
        >
          <Form.Item name="rolename" label="角色名称">
            <Input placeholder="请输入角色名称" allowClear />
          </Form.Item>
        </SearchForm>
      </div>
      <div>
        <DataTable<Role>
          heading={<h1 className="text-lg font-semibold text-slate-800">角色列表</h1>}
          rowKey="id"
          columns={columns}
          dataSource={rows}
          {...pagination}
          loading={table.loading}
          onPageChange={table.changePage}
          onRefresh={table.refresh}
          scroll={{ x: 320 }}
        />
      </div>
    </div>
  );
}
