"use client";

import { skipToken, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Alert, App, Button, Checkbox, Form, Input, Radio } from "antd";
import { isAxiosError } from "axios";
import FormModal from "@/components/FormModal";
import type { DictOption } from "@/lib/dict/dict.types";
import { getUserDetail, saveUser } from "./users.api";
import type { SaveUser, UserFormState } from "./users.types";

interface UserFormModalProps {
  state: UserFormState;
  roles?: { label: string; value: number }[];
  genders?: DictOption[];
  optionsError: boolean;
  retryOptions: () => void;
  onClose: () => void;
}

function validPhoto(value: string) {
  const path = value.trim();
  if (!path) return true;
  if (/[\\\s]/.test(path)) return false;
  if (path.startsWith("/")) return !path.startsWith("//");
  return /^https?:\/\/[^/]/i.test(path) && URL.canParse(path);
}

export default function UserFormModal({
  state, roles, genders, optionsError, retryOptions, onClose,
}: UserFormModalProps) {
  const [form] = Form.useForm<SaveUser>();
  const { message } = App.useApp();
  const client = useQueryClient();
  const id = state.mode === "edit" ? state.userId : undefined;
  const detail = useQuery({
    queryKey: ["users", "detail", id],
    queryFn: id === undefined ? skipToken : ({ signal }) => getUserDetail(id, signal),
  });
  const save = useMutation({
    mutationFn: (values: SaveUser) => saveUser(values, id),
    onSuccess: () => {
      message.success(id === undefined ? "新增成功" : "编辑成功");
      onClose();
      if (id !== undefined) {
        client.removeQueries({ queryKey: ["users", "detail", id] });
      }
      return client.invalidateQueries({ queryKey: ["users", "list"] });
    },
    onError: error => {
      if (isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 409) {
          form.setFields([{ name: "username", errors: ["用户名已存在"] }]);
          form.focusField("username");
          return;
        }
        const reason: unknown = error.response?.data?.message;
        if (status && status < 500 && typeof reason === "string") {
          message.error(reason);
          return;
        }
      }
      message.error("保存失败，请稍后重试");
    },
  });

  const user = detail.data;
  const loading = !roles || !genders || (id !== undefined && detail.isPending);
  const failed = optionsError || detail.isError;

  function submit(values: SaveUser) {
    save.mutate({
      username: values.username.trim(),
      roleIds: values.roleIds,
      gender: values.gender,
      photo: values.photo?.trim() ?? "",
      address: values.address?.trim() ?? "",
    });
  }

  function retry() {
    if (detail.isError) void detail.refetch();
    if (optionsError) retryOptions();
  }

  return (
    <FormModal<SaveUser>
      open
      name="userForm"
      form={form}
      title={state.mode === "create" ? "新增" : "编辑"}
      initialValues={user ? {
        username: user.username,
        roleIds: user.roleIds,
        gender: user.gender ?? undefined,
        photo: user.photo,
        address: user.address,
      } : { roleIds: [] }}
      loading={loading}
      loadError={failed && (
        <Alert
          type="error"
          title={detail.isError ? "用户详情加载失败" : "表单选项加载失败"}
          action={<Button onClick={retry}>重试</Button>}
        />
      )}
      confirmLoading={save.isPending}
      submitDisabled={!roles?.length}
      onCancel={onClose}
      onFinish={submit}
    >
      <Form.Item name="username" label="用户名"
        rules={[{ required: true, whitespace: true, message: "请输入用户名" }]}>
        <Input placeholder="请输入用户名" maxLength={255} allowClear />
      </Form.Item>
      <Form.Item name="roleIds" label="角色"
        help={roles?.length ? undefined : "暂无可选角色，请先维护角色"}
        rules={[{ type: "array", required: true, min: 1, message: "请至少选择一个角色" }]}>
        <Checkbox.Group options={roles} className="flex flex-wrap gap-y-2" />
      </Form.Item>
      <Form.Item name="gender" label="性别"
        rules={[{ required: true, message: "请选择性别" }]}>
        <Radio.Group options={genders?.map(item => ({ label: item.label, value: Number(item.value) }))} />
      </Form.Item>
      <Form.Item name="photo" label="用户头像" rules={[{
        validator: (_, value?: string) => validPhoto(value ?? "")
          ? Promise.resolve()
          : Promise.reject(new Error("请输入 HTTP、HTTPS 地址或以 / 开头的站内头像路径")),
      }]}>
        <Input placeholder="请粘贴头像路径" maxLength={255} allowClear />
      </Form.Item>
      <Form.Item name="address" label="地址">
        <Input placeholder="请输入地址" maxLength={255} allowClear />
      </Form.Item>
    </FormModal>
  );
}
