import { Suspense } from "react";
import RoleList from "./RoleList";

export const metadata = { title: "角色管理" };

export default function Page() {
  return (
    <section>
      <Suspense fallback={<p role="status">正在加载角色列表…</p>}>
        <RoleList />
      </Suspense>
    </section>
  );
}
