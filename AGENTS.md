<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## 1. 工作范围与 Git

- 只允许在本地修改任务所需的文件。保留用户已有改动，避免顺手重构、全量格式化或升级依赖。
- 禁止执行任何 Git 操作，包括 `git status`、`git diff`、`git add`、`git commit`、`git push`、`git reset`、`git checkout`、`git stash`、`git rebase` 和 `git merge`。
- 禁止创建或切换分支，禁止修改 `.git` 目录下的任何内容。
- 由用户自行提交。交付时列出修改的文件、已执行的验证及结果，并给出建议的提交信息。

## 开工前检查

- 先读取 `package.json`、锁文件和相关配置，确认 Next.js、React、Ant Design、Tailwind CSS 的版本，以及已有脚本、路径别名和包管理器。
- 从受影响的路由、组件和调用方入手，复用现有主题、请求层、组件和工具。新增依赖须有明确用途，并使用项目已有的包管理器维护锁文件。
- 沿用现有目录结构。新增代码时，路由入口放在 `app/`，业务实现放在对应模块，跨业务复用的组件和工具放在现有共享目录。若项目使用 `src/`，沿用该布局。
- 路由文件负责处理路由参数、读取页面所需数据和组合界面。复杂业务逻辑放在对应业务模块。共享层不得反向依赖具体页面或业务模块。

## Next.js 与 TypeScript

- App Router 的页面和布局默认保留为 Server Component。在需要状态、事件、效果、浏览器 API 或客户端上下文的入口使用 `'use client'`，尽量将边界收在交互组件或 Provider。
- 服务端访问数据库、内部接口和私密环境变量。只供服务端使用的模块可用 `server-only` 明确边界。传给 Client Component 的数据必须可被 React 序列化，并且只包含页面需要公开的字段。
- Server Component 优先调用已有的服务端数据函数。供浏览器或外部调用方使用的 HTTP 接口按项目约定放在 Route Handler。写操作沿用项目现有的 Server Action 或接口方案。
- 服务端对外部输入做运行时校验，并在读取或写入受保护资源时校验权限。维护调用方依赖的响应结构和错误语义。
- 修改数据读取或写入时，检查缓存范围、用户隔离和更新后的失效行为。用户私有数据禁止进入跨用户共享的缓存。
- 保持 TypeScript 类型检查。外部输入先校验再收窄。禁止通过 `any`、双重断言或关闭检查绕过类型错误。

## Ant Design 与 Tailwind CSS

### 样式职责

- 新增页面或较大改版时，先给出「区域 → 组件」映射表（区域 / 使用组件 / 关键 props），确认后再进入实现；小改动不要求。
- Ant Design 提供 Button、Form、Table、Select、Modal、Drawer 等交互组件。优先使用组件公开的属性和行为接口。
- Tailwind CSS 负责页面布局、网格、间距、宽高、断点和自定义内容的样式。布局样式优先落在业务容器上，例如用外层 `flex flex-wrap items-center gap-3` 排列工具栏按钮。
- 通过现有 `ConfigProvider` 集中配置 Ant Design 的主题和语言。品牌色等需要在两套系统中共用的值，沿用已有设计变量或主题入口，避免在页面里各维护一份。
- 定制 Ant Design 组件外观时，优先使用主题 Token 或组件 Token。局部定制用 `classNames` / `styles` 语义槽；`className` 只用于布局类（外边距、宽度等），改颜色、圆角、边框等组件已声明的属性不生效。
- 禁止依赖内部 DOM 结构、运行时生成的类名或全局 `.ant-*` 覆盖。
- Tailwind 条件样式使用包含完整类名的静态映射，例如 `{ success: 'text-green-600', error: 'text-red-600' }`。运行时才确定的值可通过 `style` 或 CSS 变量传入。

### SSR、基础样式与层叠顺序

- 沿用现有 Provider 和 SSR 样式入口。App Router 使用 Ant Design CSS-in-JS 且需要新建首屏样式注入时，按当前版本的官方集成方式接入 `@ant-design/nextjs-registry`。主题 Provider 可以封装成 Client Component，根布局继续保留服务端边界。
- 全局 CSS 集中管理。改动 Tailwind Preflight、Ant Design `reset.css` 或 CSS 层叠顺序前，先确认现有的基础样式来源。新增第二套 reset 时，明确它的级联层和启用原因。
- 使用 CSS `@layer` 协调优先级时，同时核对 Ant Design 样式的入层方式和 Tailwind 主版本。SSR 时确认层顺序声明早于对应层的注入样式。避免通过全局 `!important` 解决样式冲突。
- 现状已确认：Tailwind 4 的 preflight 输出在 `@layer base` 内，Ant Design 的 CSS-in-JS 样式未分层；未分层样式优先于一切分层样式，因此 preflight 不会覆盖组件样式。不要为此删除 preflight，也不要引入 scoped-preflight 之类插件。
- 不要用 `StyleProvider` 的 `layer` 能力把 Ant Design 样式塞进 CSS 层：组件库会据此关闭运行时样式注入，弹层和按需挂载的组件可能丢失样式。
- 改动 Provider、主题或全局样式后，验证直接刷新和客户端路由跳转。重点检查 Button、Form、Table，以及 Select、Modal 等弹层的首屏样式、定位和层级。

## 数据、表单与交互

- Ant Design Form 管理表单字段值、校验和错误提示。服务端写入时再校验一次。提交期间提供加载反馈，并根据操作性质防止重复提交。
- 交互页面按实际场景处理加载、空数据、失败和成功状态。请求失败后保留可继续编辑的输入，并提供适当的重试入口。
- 远程筛选、分页和排序保持同一查询状态来源。需要刷新恢复、分享或支持前进后退时，将这些状态同步到 URL。
- 保留语义标签、键盘操作和可见的焦点状态。纯图标按钮提供可访问名称。表单错误应与字段对应。
- 密钥和服务端凭据只保存在服务端。仅对可公开的值使用 `NEXT_PUBLIC_`。日志和错误响应不得输出凭据或用户敏感数据。

## 验证与交付

- 以 `package.json` 的实际脚本为准，执行与本次改动相关的 lint、类型检查、测试和构建。已有脚本或校验流程优先复用。
- 涉及业务流程时，通过正常页面入口验证主流程与受影响的异常分支。涉及布局或全局样式时，检查窄屏、桌面和受影响的键盘交互。
- 修改权限、数据写入或缓存行为时，覆盖对应的权限边界、重复操作和数据刷新场景。修复回归时，优先使用现有测试覆盖缺失的用例。
- 交付说明包含变更文件、行为变化、验证结果和建议提交信息。如有验证无法执行，写明具体原因。
