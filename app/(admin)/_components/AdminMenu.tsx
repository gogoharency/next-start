import { Menu } from "antd";
import Link from "next/link";
import { menuItems } from "./menu-config";

interface AdminMenuProps {
  pathname: string;
  onNavigate?: () => void;
}

export default function AdminMenu({ pathname, onNavigate }: AdminMenuProps) {
  return (
    <nav aria-label="业务导航" className="pt-4">
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[pathname]}
        items={menuItems.map(({ path, title, icon }) => ({
          key: path,
          icon,
          title,
          label: (
            <Link
              href={path}
              aria-current={pathname === path ? "page" : undefined}
              onClick={onNavigate}
            >
              {title}
            </Link>
          ),
        }))}
      />
    </nav>
  );
}
