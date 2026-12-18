"use client";

import { Alert, Button, Avatar, Form, Input, type TableColumnsType } from "antd";
import DataTable from "@/components/DataTable";
import SearchForm from "@/components/SearchForm";
import { useTable } from "@/hooks/useTable";
import type { Role } from "./roles.types";
import { useQuery } from "@tanstack/react-query";
import { getRoles } from "./roles.api";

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

export default function RoleList() {
  const table = useTable(["rolename"]);
  const rolename = table.params.get("rolename")?.trim() ?? "";
  const { page, pageSize } = table;
  const params = { rolename: rolename || undefined, page, pageSize };
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["roles", params],
    queryFn: ({ signal }) => getRoles(params, signal),
  });
  const refresh = () => void refetch();

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-slate-200 pb-5">
        <SearchForm<{ rolename: string }>
          key={rolename}
          initialValues={{ rolename }}
          onSearch={(values) => table.search(values, refresh)}
          onReset={() => table.reset(refresh)}
          loading={isFetching}
        >
          <Form.Item name="rolename" label="角色名称">
            <Input placeholder="请输入角色名称" allowClear />
          </Form.Item>
        </SearchForm>
      </div>
      <div>
        {isError ? (
          <Alert
            type="error"
            title="角色列表加载失败"
            action={<Button loading={isFetching} onClick={refresh}>重试</Button>}
          />
        ) : (
          <DataTable<Role>
            heading={<h1 className="text-lg font-semibold text-slate-800">角色列表</h1>}
            rowKey="id"
            columns={columns}
            dataSource={data?.rows ?? []}
            page={data?.page ?? page}
            pageSize={pageSize}
            total={data?.total ?? 0}
            loading={isFetching}
            onPageChange={table.changePage}
            onRefresh={refresh}
            scroll={{ x: 320 }}
          />
        )}
      </div>
    </div>
  );
}


