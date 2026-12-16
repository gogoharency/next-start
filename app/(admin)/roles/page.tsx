import { Suspense } from "react";
import RoleList from "./RoleList";
import { getRoleList } from "./roles.server";

export const metadata = { title: "角色管理" };

type Props = Pick<PageProps<"/roles">, "searchParams">;

async function RoleResults({ searchParams }: Props) {
  const params = await searchParams;
  const rolename = typeof params.rolename === "string" ? params.rolename.trim() : "";
  const page = Number(params.page);
  const pageSize = Number(params.pageSize);
  const result = await getRoleList({
    rolename,
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
    pageSize: [10, 20, 50].includes(pageSize) ? pageSize : 10,
  });

  return <RoleList {...result} rolename={rolename} />;
}

export default function Page({ searchParams }: Props) {
  return (
    <section>
      <Suspense fallback={<p role="status">正在加载角色列表…</p>}>
        <RoleResults searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
