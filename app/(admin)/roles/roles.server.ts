import "server-only";

import type { Role, RoleQuery } from "./roles.types";

function parseRole(value: unknown): Role {
  if (
    !value || typeof value !== "object" ||
    !("id" in value) || typeof value.id !== "number" ||
    !("rolename" in value) || typeof value.rolename !== "string" ||
    !("photo" in value) || (value.photo !== null && typeof value.photo !== "string")
  ) {
    throw new Error("Invalid role");
  }
  return { id: value.id, rolename: value.rolename, photo: value.photo ?? "" };
}

async function fetchRoles({ rolename, page, pageSize }: RoleQuery) {
  const url = new URL("/roles", process.env.NEST_API_URL || "http://127.0.0.1:3001");
  url.searchParams.set("page", String(page));
  url.searchParams.set("pageSize", String(pageSize));
  if (rolename) url.searchParams.set("rolename", rolename);

  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw response;

  const payload: unknown = await response.json();
  const total = Number(response.headers.get("x-total-count") || NaN);
  if (
    !payload || typeof payload !== "object" ||
    !("code" in payload) || payload.code !== 200 ||
    !("data" in payload) || !Array.isArray(payload.data) ||
    !Number.isSafeInteger(total) || total < payload.data.length
  ) {
    throw new Error("Invalid role list");
  }
  return { rows: payload.data.map(parseRole), total, page, pageSize };
}

export async function getRoleList(query: RoleQuery) {
  const result = await fetchRoles(query);
  const lastPage = Math.max(1, Math.ceil(result.total / query.pageSize));
  return query.page > lastPage ? fetchRoles({ ...query, page: lastPage }) : result;
}
