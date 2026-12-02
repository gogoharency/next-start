<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 前端页面设计约定

### 技术基线
- UI 库：Ant Design v6（6.7.2）+ Next.js 16 App Router + React 19 + Tailwind CSS 4
- 不擅自新增依赖；antd 组件已能覆盖的场景，禁止再引入第二套 UI 库
- 只用 antd v6 现行 API，禁止 v3/v4 弃用写法（`Form.create`、`Icon` 组件、`Modal.method` 旧签名等）

### 方案输出格式
页面草图/原型必须先给「区域 → 组件」映射，再给实现代码：

| 区域 | 使用组件 | 说明 |
| --- | --- | --- |
| 顶部筛选 | `Form` + `Input` / `Select` / `DatePicker` | 用 `Form.Item` 包裹 |
| 操作区 | `Space` + `Button` | 主次按钮靠 `type` 区分 |
| 数据列表 | `Table` | 分页用内置 `pagination` |

### 布局与样式
- 栅格、间距、对齐优先用 antd 的 `Row` / `Col` / `Space` / `Flex`
- 确实没有对应 antd 组件时，允许用 Tailwind 的 `flex` / `gap` 手写，但要在方案里说明原因
- 颜色、圆角、间距、字体、阴影一律取 antd theme token，业务代码不写死色值
- 标准组件不满足时依次退让：`ConfigProvider` 主题覆盖 → 组合现有组件 → 自定义，自定义须说明理由
- antd 组件的外观只通过 token 改，不叠加 Tailwind 类去改；Tailwind 只用于排版和自有元素

### 主题与明暗模式（已定：只做亮色）
- `ConfigProvider` 固定 `theme.defaultAlgorithm`，暂不提供暗色
- `globals.css` 禁止写 `prefers-color-scheme` 媒体查询：antd 组件不会跟着切，会出现「背景变暗、组件仍亮」的半暗状态
- `globals.css` 里的 `--background` / `--foreground` 只服务于 Tailwind 的 `bg-background` / `text-foreground` 工具类，不参与主题切换，不要往里加暗色取值
- 将来要支持暗色：改用 `theme.darkAlgorithm`，并让 CSS 变量与 algorithm 联动切换，两者必须同时改

### Tailwind 的定位（已定：antd 优先，Tailwind 兜底）
- 能用 antd 组件实现的一律用 antd；Tailwind 只用于 antd 覆盖不到的排版细节，如容器留白、少量布局微调
- 若某区域 antd 没有对应组件、需要用 Tailwind 手写，方案里必须点明原因
- `globals.css` 用 Tailwind v4 默认的 `@import "tailwindcss"` 即可，不需要 scoped-preflight 之类插件
- 原因（已实测）：Tailwind v4 的 preflight 产出在 `@layer base` 里，而 antd 的 cssinjs 样式不分层；CSS 规范中未分层样式优先于一切分层样式，所以 preflight 覆盖不到 antd
- 因此也不要用 Tailwind 类去改 antd 组件外观——utilities 同样压在未分层的 antd 之下；外观一律走 theme token
- 不要把 antd 塞进 CSS 层（`StyleProvider layer`）：antd 会据此启用 zeroRuntime、关闭运行时样式注入，弹窗/下拉等按需挂载的组件可能没有样式

### 工程落点
- 全局主题：`app/providers.tsx`（`ConfigProvider` + `theme` + `zh_CN` locale）；`app/layout.tsx` 用 `<AntdRegistry>` 包裹 `children`
- 页面文件：`app/<route>/page.tsx`；可复用业务组件：`components/`
- 不手改 `layout.tsx` 顶部的 nextjs-agent-rules 注释块（由 `next dev` 自动维护）
