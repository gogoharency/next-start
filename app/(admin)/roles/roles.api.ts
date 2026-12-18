import { http } from "@/lib/http/client";
import type { ApiResponse, PageResult } from "@/lib/http/types";
import type { Role, RoleQuery } from "./roles.types";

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
    result.rows.some(row => !Number.isSafeInteger(row?.id) || typeof row.rolename !== "string")
  ) {
    throw new Error("角色列表响应格式异常");
  }
  return result;
}
