import { getRoleList } from "@/app/(admin)/roles/roles.server";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const page = Number(params.get("page") ?? 1);
  const pageSize = Number(params.get("pageSize") ?? 10);
  const rolename = params.get("rolename")?.trim() ?? "";
  if (
    !Number.isInteger(page) || page < 1 || page > 2147483647 ||
    !Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100 ||
    [...params.keys()].some(key =>
      !["page", "pageSize", "rolename"].includes(key) || params.getAll(key).length > 1
    )
  ) {
    return Response.json({ message: "角色查询参数无效" }, { status: 400 });
  }

  try {
    const result = await getRoleList({ page, pageSize, rolename });
    return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    const status = error instanceof Response ? error.status :
      error instanceof Error && error.name === "TimeoutError" ? 504 : 502;
    return Response.json({ message: "角色列表加载失败" }, { status });
  }
}
