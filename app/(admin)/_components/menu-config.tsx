import {
  DashboardOutlined,
  MenuOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from "@ant-design/icons";

export const menuItems = [
  { path: "/dashboard", title: "控制台", icon: <DashboardOutlined /> },
  { path: "/users", title: "用户管理", icon: <UserOutlined /> },
  { path: "/roles", title: "角色管理", icon: <SafetyCertificateOutlined /> },
  { path: "/menus", title: "菜单管理", icon: <MenuOutlined /> },
];
