import { http } from "@/lib/http/client";
import type { ApiResponse, PageResult } from "@/lib/http/types";
import type { Role, RoleOption, RoleQuery } from "./roles.types";

export function isRoleOption(value: unknown): value is RoleOption {
  return typeof value === "object" && value !== null &&
    "id" in value && typeof value.id === "number" && Number.isSafeInteger(value.id) && value.id > 0 &&
    "rolename" in value && typeof value.rolename === "string";
}

export async function getRoleOptions(signal?: AbortSignal) {
  const { data } = await http.get<ApiResponse<RoleOption[]>>("/roles/options", { signal });
  if (data?.code !== 200 || !Array.isArray(data.data) ||
      !data.data.every(isRoleOption)) {
    throw new Error("角色选项响应格式异常");
  }
  return data.data;
}

export async function getRoles(params: RoleQuery, signal?: AbortSignal) {
  const { data } = await http.get<ApiResponse<PageResult<Role>>>("/roles", {
    params,
    signal,
  });
  const result = data?.data;
  if (
    data?.code !== 200 || !Array.isArray(result?.rows) ||
    !Number.isSafeInteger(result.total) || result.total < result.rows.length ||
    !Number.isSafeInteger(result.page) || result.page < 1 || result.pageSize !== params.pageSize ||
    result.rows.some(row => !isRoleOption(row) || typeof row.photo !== "string")
  ) {
    throw new Error("角色列表响应格式异常");
  }
  return result;
}
