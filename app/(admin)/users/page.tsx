import { Suspense } from "react";
import UserList from "./UserList";

export const metadata = { title: "用户管理" };

export default function Page() {
  return (
    <section>
      <Suspense fallback={<p role="status">正在加载用户列表…</p>}>
        <UserList />
      </Suspense>
    </section>
  );
}
