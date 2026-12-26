"use client";

import { useEffect, useState } from "react";
import { PlusOutlined, UserOutlined } from "@ant-design/icons";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert, App, Avatar, Button, Form, Image, Input, Popconfirm, Select,
  Tag, Tooltip, type TableColumnsType,
} from "antd";
import { isAxiosError } from "axios";
import DataTable from "@/components/DataTable";
import SearchForm from "@/components/SearchForm";
import { useDict } from "@/hooks/useDict";
import { useTable } from "@/hooks/useTable";
import { getRoleOptions } from "../roles/roles.api";
import { deleteUser, getUsers } from "./users.api";
import UserFormModal from "./UserFormModal";
import type { UserFilters, UserFormState, UserQuery, UserRow } from "./users.types";

const maxRoles = 100;

function UserAvatar({ photo, username }: Pick<UserRow, "photo" | "username">) {
  const [failed, setFailed] = useState(false);
  if (!photo?.trim() || failed) return <Avatar icon={<UserOutlined />} />;
  return (
    <Image
      width={32}
      height={32}
      src={photo}
      alt={`${username}的头像`}
      style={{ borderRadius: "50%", objectFit: "cover" }}
      onError={() => setFailed(true)}
    />
  );
}

export default function UserList() {
  const { message } = App.useApp();
  const client = useQueryClient();
  const [formState, setFormState] = useState<UserFormState | null>(null);
  const table = useTable(refresh);
  const { page, pageSize, params } = table;
  const username = params.get("username")?.trim() || undefined;
  const gender = params.get("gender")?.trim() || undefined;
  const roleIds = params.get("roleIds")?.trim() || undefined;
  const query: UserQuery = { username, gender, roleIds, page, pageSize };
  const users = useQuery({
    queryKey: ["users", "list", query],
    queryFn: ({ signal }) => getUsers(query, signal),
  });

  function refresh(): void {
    void users.refetch();
  }
  const genders = useDict("user_gender");
  const roles = useQuery({
    queryKey: ["roles", "options"],
    queryFn: ({ signal }) => getRoleOptions(signal),
    select: rows => rows.map(role => ({ value: role.id, label: role.rolename })),
  });
  const removal = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      message.success("删除成功");
      return client.invalidateQueries({ queryKey: ["users"] });
    },
    onError: error => {
      if (isAxiosError(error) && error.response?.status === 404) {
        message.warning("用户不存在或已删除");
        return client.invalidateQueries({ queryKey: ["users"] });
      }
      message.error("删除失败，请稍后重试");
    },
  });

  const result = users.data;
  useEffect(() => {
    if (!result || result.page === page) return;
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(result.page));
    window.history.replaceState(null, "", url);
  }, [result, page]);

  const columns: TableColumnsType<UserRow> = [
    { title: "用户名", dataIndex: "username", width: 160 },
    {
      title: "角色", dataIndex: "roles", width: 210,
      render: (items: UserRow["roles"]) => items.length ? (
        <div className="flex flex-wrap gap-1">
          {items.map(role => <Tag key={role.id}>{role.rolename}</Tag>)}
        </div>
      ) : "—",
    },
    {
      title: "性别", dataIndex: "gender", width: 80,
      render: (value: UserRow["gender"]) => genders.data?.labels.get(String(value)) ?? "—",
    },
    {
      title: "头像", dataIndex: "photo", width: 80, align: "center",
      render: (_, row) => <UserAvatar key={row.photo} photo={row.photo} username={row.username} />,
    },
    {
      title: "地址", dataIndex: "address", ellipsis: { showTitle: false },
      render: (address: UserRow["address"]) => address ? (
        <Tooltip title={address}><span className="block truncate">{address}</span></Tooltip>
      ) : "—",
    },
    {
      title: "操作", key: "actions", width: 144,
      render: (_, row) => (
        <div className="flex">
          <Button type="link" size="small" onClick={() => setFormState({ mode: "edit", userId: row.id })}>
            编辑
          </Button>
          <Popconfirm
            title="确认删除用户？"
            description={`确定删除用户「${row.username}」吗？`}
            okText="删除"
            cancelText="取消"
            okButtonProps={{ danger: true, loading: removal.isPending }}
            disabled={removal.isPending}
            onConfirm={() => removal.mutate(row.id)}
          >
            <Button type="link" size="small" danger disabled={removal.isPending}
              loading={removal.isPending && removal.variables === row.id}>删除</Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-slate-200 pb-5">
        <SearchForm<UserFilters>
          key={JSON.stringify([username, gender, roleIds])}
          initialValues={{ username, gender, roleIds: roleIds?.split(",").map(Number) }}
          onSearch={table.search}
          onReset={table.reset}
          loading={users.isFetching}
        >
          <Form.Item name="username" label="用户名">
            <Input placeholder="请输入用户名" allowClear maxLength={255} style={{ width: 180 }} />
          </Form.Item>
          <Form.Item name="gender" label="性别">
            <Select placeholder="请选择性别" allowClear style={{ width: 140 }}
              loading={genders.isFetching} options={genders.data?.options} />
          </Form.Item>
          <Form.Item name="roleIds" label="角色名称">
            <Select mode="multiple" placeholder="请选择角色" allowClear maxTagCount="responsive"
              maxCount={maxRoles}
              style={{ width: 210 }} showSearch={{ optionFilterProp: "label" }}
              loading={roles.isFetching} options={roles.data} />
          </Form.Item>
        </SearchForm>
      </div>
      {[
        { name: "性别字典", request: genders },
        { name: "角色选项", request: roles },
        { name: "用户列表", request: users },
      ].map(({ name, request }) => request.isError && (
        <Alert key={name} type="error" title={`${name}加载失败`}
          action={<Button loading={request.isFetching} onClick={() => void request.refetch()}>重试</Button>} />
      ))}
      {!users.isError && (
        <DataTable<UserRow>
          toolbar={
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setFormState({ mode: "create" })}>
              新增
            </Button>
          }
          rowKey="id"
          columns={columns}
          dataSource={result?.rows ?? []}
          page={result?.page ?? page}
          pageSize={pageSize}
          total={result?.total ?? 0}
          loading={users.isFetching}
          onPageChange={table.changePage}
          scroll={{ x: 880 }}
        />
      )}
      {formState && (
        <UserFormModal
          state={formState}
          roles={roles.data}
          genders={genders.data?.options}
          optionsError={roles.isError || genders.isError}
          retryOptions={() => {
            if (roles.isError) void roles.refetch();
            if (genders.isError) void genders.refetch();
          }}
          onClose={() => setFormState(null)}
        />
      )}
    </div>
  );
}
