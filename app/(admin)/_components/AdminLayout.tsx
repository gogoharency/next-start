"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppstoreFilled,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { Breadcrumb, Button, ConfigProvider, Drawer, Layout } from "antd";
import AdminMenu from "./AdminMenu";
import { menuItems } from "./menu-config";

const sidebarColor = "#192333";
const sidebarWidth = 240;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const current = menuItems.find((item) => item.path === pathname);

  return (
    <ConfigProvider
      theme={{
        components: {
          Layout: { siderBg: sidebarColor, headerBg: "#fff", headerPadding: 0 },
          Menu: {
            darkItemBg: sidebarColor,
            darkItemColor: "#c4cedd",
            darkItemHoverBg: "#26354a",
            darkItemSelectedBg: "#2563eb",
            itemHeight: 46,
            itemMarginInline: 12,
            itemMarginBlock: 6,
            iconSize: 18,
            iconMarginInlineEnd: 14,
            fontSize: 15,
          },
        },
      }}
    >
      <Layout hasSider style={{ minHeight: "100dvh" }}>
        <div className="hidden md:flex">
          <Layout.Sider
            width={sidebarWidth}
            collapsed={collapsed}
            collapsedWidth={80}
            trigger={null}
            breakpoint="md"
            onBreakpoint={(narrow) => {
              if (!narrow) setDrawerOpen(false);
            }}
          >
            <div className="flex h-16 items-center justify-center gap-3 border-b border-white/10 text-white">
              <AppstoreFilled className="text-2xl text-blue-400" />
              {!collapsed && (
                <span className="whitespace-nowrap text-xl font-semibold tracking-wide">
                  通用业务框架
                </span>
              )}
            </div>
            <AdminMenu pathname={pathname} />
          </Layout.Sider>
        </div>

        <Drawer
          title="通用业务框架"
          placement="left"
          size={sidebarWidth}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          styles={{ body: { padding: 0, background: sidebarColor } }}
        >
          <AdminMenu pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
        </Drawer>

        <Layout>
          <Layout.Header className="border-b border-slate-200">
            <div className="flex h-full items-center gap-4 px-4 md:px-6">
              <div className="hidden md:flex">
                <Button
                  type="text"
                  size="large"
                  aria-label={collapsed ? "展开侧边栏" : "收起侧边栏"}
                  aria-expanded={!collapsed}
                  icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                  onClick={() => setCollapsed((value) => !value)}
                />
              </div>
              <div className="flex md:hidden">
                <Button
                  type="text"
                  size="large"
                  aria-label="打开导航菜单"
                  aria-expanded={drawerOpen}
                  icon={<MenuUnfoldOutlined />}
                  onClick={() => setDrawerOpen(true)}
                />
              </div>
              <Breadcrumb
                items={[
                  { title: <Link href="/dashboard">首页</Link> },
                  { title: current?.title },
                ]}
              />
            </div>
          </Layout.Header>
          <Layout.Content className="p-4 md:p-6">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              {children}
            </div>
          </Layout.Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
