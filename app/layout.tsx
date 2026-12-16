import type { Metadata } from "next";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Suspense } from "react";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "通用业务框架", template: "%s | 通用业务框架" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Suspense
          fallback={
            <div role="status" className="flex flex-1 items-center justify-center">
              正在加载页面…
            </div>
          }
        >
          <AntdRegistry>
            <Providers>{children}</Providers>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
