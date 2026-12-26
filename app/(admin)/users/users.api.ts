import { http } from "@/lib/http/client";
import type { ApiResponse, PageResult } from "@/lib/http/types";
import { isRoleOption } from "../roles/roles.api";
import type { SaveUser, UserDetail, UserQuery, UserRow } from "./users.types";

function isUserRow(row: UserRow) {
  return Number.isSafeInteger(row?.id) && row.id > 0 && typeof row.username === "string" &&
    (row.gender === null || Number.isSafeInteger(row.gender)) &&
    (row.photo === null || typeof row.photo === "string") &&
    (row.address === null || typeof row.address === "string") &&
    Array.isArray(row.roles) && row.roles.every(isRoleOption);
}

export async function getUsers(params: UserQuery, signal?: AbortSignal) {
  const { data } = await http.get<ApiResponse<PageResult<UserRow>>>("/user", { params, signal });
  const result = data?.data;
  if (
    data?.code !== 200 || !Array.isArray(result?.rows) ||
    !Number.isSafeInteger(result.total) || result.total < result.rows.length ||
    result.pageSize !== params.pageSize || result.rows.length > params.pageSize ||
    result.page !== Math.min(params.page, Math.max(1, Math.ceil(result.total / params.pageSize))) ||
    !result.rows.every(isUserRow)
  ) {
    throw new Error("用户列表响应格式异常");
  }
  return result;
}

export async function deleteUser(id: number) {
  const { data } = await http.delete<ApiResponse<{ id: number }>>(`/user/${id}`);
  if (data?.code !== 200 || data.data?.id !== id) throw new Error("删除用户失败");
}

export async function getUserDetail(id: number, signal?: AbortSignal) {
  const { data } = await http.get<ApiResponse<UserDetail>>(`/user/${id}`, { signal });
  const user = data?.data;
  if (
    data?.code !== 200 || user?.id !== id || typeof user.username !== "string" ||
    !Array.isArray(user.roleIds) || user.roleIds.some(key => !Number.isSafeInteger(key) || key < 1) ||
    (user.gender !== null && !Number.isSafeInteger(user.gender)) ||
    typeof user.photo !== "string" || typeof user.address !== "string"
  ) {
    throw new Error("用户详情响应格式异常");
  }
  return user;
}

export async function saveUser(values: SaveUser, id?: number) {
  type Result = ApiResponse<{ id: number }>;
  const { data } = id === undefined
    ? await http.post<Result>("/user", values)
    : await http.patch<Result>(`/user/${id}`, values);
  if (
    data?.code !== (id === undefined ? 201 : 200) || !Number.isSafeInteger(data.data?.id) ||
    data.data.id < 1 || (id !== undefined && data.data.id !== id)
  ) {
    throw new Error("保存用户响应格式异常");
  }
  return data.data;
}
