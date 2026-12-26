<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Next.js 前端开发规范

## 1. 项目说明

本项目使用 Next.js App Router、React、TypeScript、Ant Design、Tailwind CSS、Axios、TanStack Query 和 Zustand。

先读[项目总则](../AGENTS.md)。禁止执行任何 Git 操作，包括只读命令。开发前检查依赖版本、锁文件、脚本、路径别名和已有实现。涉及框架能力时优先阅读当前安装版本的 `node_modules/next/dist/docs/`。保留上方 Next.js 自动管理的规则块。

## 2. 目录与模块组织

- `app/` 放应用路由、页面及服务端接口，`app/(admin)/` 放后台管理业务页面。
- `components/` 放跨业务公共组件，`hooks/` 放可复用的 Hook，`stores/` 放全局客户端状态。
- `lib/` 放公共请求层、基础工具及共享能力，`public/` 放静态资源。
- 业务模块按功能组织页面、组件、接口和类型。简单业务保持结构简洁，复杂业务按需拆分，存在明确复用需求时再提取到公共目录。

## 3. Server Component 与 Client Component

- 页面和布局默认保留 Server Component。页面入口负责页面组织、metadata 及必要的服务端逻辑。
- 交互、状态、浏览器 API 和客户端 Hook 放在 Client Component，尽量缩小客户端边界。
- 复杂交互页面可采用客户端数据请求。首屏性能、SEO 或服务端数据需求明确时，按需使用服务端读取或预取。
- 私有模块、环境变量和凭据留在服务端。传给客户端的数据应可序列化且仅包含必要的公开字段。
- 按实际异步渲染需求使用 Suspense。先查明预渲染和水合问题的原因，避免盲目扩大客户端或 Suspense 边界。

## 4. React 开发规范

- 合理拆分组件，优先使用派生数据，避免重复维护相同状态。依赖旧状态时使用函数式更新，不直接修改 React State。
- 根据实际需要使用 `useEffect` 和 `useLayoutEffect`，可直接计算的数据不通过 Effect 同步。
- `useMemo`、`useCallback` 和 `memo` 按性能需求使用。区分组件重新渲染、重新挂载和页面刷新。

## 5. Ant Design 与 Tailwind CSS

### 职责划分与页面开发

- Ant Design 提供 UI 组件和交互能力，Tailwind CSS 负责布局、间距、尺寸和响应式样式。可以根据业务需求实现自定义组件和样式。
- 优先复用现有页面布局和设计风格。普通控件直接使用 Ant Design，公共业务组件根据复用需求封装。
- 优先使用主题 Token、公开 props、`classNames` 和 `styles` 调整组件外观。避免依赖内部 DOM、运行时类名、全局覆盖或滥用 `!important`。
- 兼顾移动端和桌面端。保留语义、键盘操作、焦点反馈和纯图标按钮的可访问名称。
- 新增页面或大规模 UI 改版时，先列出区域、组件及关键交互，确认后再实施。小范围 UI 修改可以直接按明确需求完成。

### SSR 与基础样式

- 保留现有 AntdRegistry、ConfigProvider、统一主题和中文语言配置。
- 保留 Tailwind CSS Preflight。调整全局 CSS 加载顺序或 CSS Layer 前先核对现有样式来源和 SSR 注入方式。
- 修改全局样式或 Provider 后，验证直接刷新、客户端路由切换、下拉框和弹窗等按需挂载的组件。

## 6. 公共组件

- [SearchForm](components/SearchForm/index.tsx) 处理筛选表单及查询交互。[DataTable](components/DataTable/index.tsx) 处理表格展示、分页和工具栏。
- 保持 API 简洁，优先使用组合、插槽和现有扩展能力。展示组件不依赖具体业务接口或业务实体。
- 不为个别需求增加大量公共配置。特殊页面可以直接使用 Ant Design 原生组件。

## 7. 状态管理

| 状态 | 优先使用 |
| --- | --- |
| 局部交互 | React State |
| 表单草稿及校验 | Ant Design Form |
| 需要恢复、分享的已提交查询条件 | URL |
| 跨组件、跨页面的客户端状态 | Zustand |
| 服务端数据及请求状态 | TanStack Query |

避免把所有状态集中到 Zustand，在多个工具中重复存储同一份数据，或将尚未提交的表单草稿用作正式查询条件。

## 8. HTTP 请求规范

- 浏览器业务请求复用 [Axios 实例](lib/http/client.ts)，由 `lib/http` 管理基础配置。普通业务请求沿用 `/api/backend` 前缀，业务函数只写相对路径。
- 请求函数和类型按所属模块维护。对外部响应做必要的运行时校验，查询请求按需传递 AbortSignal。
- 统一处理请求超时、异常及认证逻辑。不要静默吞掉错误、重复创建实例或硬编码后端地址。
- 服务端请求按场景使用 fetch 或服务端请求工具，避免导入客户端专属模块。代理策略见[架构文档](../docs/architecture.md)。

## 9. TanStack Query

- 服务端查询优先使用 `useQuery`，写操作优先使用 `useMutation`。写入成功后按影响范围刷新或失效相关查询。
- `queryKey` 包含影响结果的有效参数，请求函数接收并传递 `signal`。
- 处理加载、空数据、错误及重试。相同条件主动查询使用 `refetch()`，避免同一次操作同时触发自动查询和手动刷新。不要添加随机数或时间戳强制改变查询键。
- 沿用 [QueryClient 全局配置](app/providers.tsx)。特殊业务根据数据时效性单独设置缓存策略。

## 10. 列表开发

- 普通后台列表优先参考 roles 和 users。使用 `useTable` 管理查询参数和分页，组合 SearchForm 与 DataTable，由 TanStack Query 管理请求。
- 需要恢复的条件及分页同步至 URL，Zustand 记忆菜单地址。字典数据优先复用 `useDict`。
- 不默认新增独立的列表刷新按钮。复杂列表可按业务特点扩展。参照[业务开发实践](../docs/development.md)。

## 11. 路由与页面导航

- 普通页面导航优先使用 `next/link`，客户端交互跳转按需使用 `useRouter`。根据场景使用 `usePathname` 和 `useSearchParams`。服务端跳转使用 Next.js 服务端导航能力。
- 列表参数优先沿用 History API 同步方案，验证浏览器前进、后退和刷新后的状态一致性。
- 区分 Next.js 页面导航的 RSC 请求和实际业务接口请求。

## 12. 验证与交付

在本目录按影响执行 `npm run lint`、`npx tsc --noEmit`、`npm run build`。使用非默认构建方式时说明实际验证范围。

涉及页面交互时验证正常流程、加载、空数据、异常、直接刷新、客户端导航、重复提交、数据更新及相关响应式布局。交付遵循项目总则。
