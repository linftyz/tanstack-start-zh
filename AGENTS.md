# TanStack Start 中文文档 · 翻译规范

本项目将 TanStack Start 官方文档（React 版）翻译为中文，托管在 Fumapress + Fumadocs 站点上。

## 验证命令

- 本地预览：`pnpm dev`
- 类型检查（含重新生成 `.source`）：`pnpm types:check`（即 `fumadocs-mdx && tsc --noEmit`）
- 生产构建：`pnpm build`
- 依赖安装：`pnpm install`（本项目使用 **pnpm**，不是 npm）

## 内容位置

- 翻译产物统一放在 `content/` 下的对应目录，文件扩展名为 `.mdx`。
- 本项目基于官方文档 commit `2cb221c`（2026-08-01）翻译（详见首页「翻译说明」）。升级上游时：拉取对应版本官方仓库的 `docs/start/framework/react` 目录，对比新旧差异后，再更新 `content/` 中受影响页面，并同步更新首页「翻译说明」里的 commit 与日期。
- 目录结构：`getting-started/`、`server-execution/`、`rendering/`、`deployment/`、`auth-data/`、`styling-metadata/`、`tutorial/`，各目录内有 `meta.json` 控制侧边栏顺序与分组标题。
- `source.config.ts` 通过 `defineConfig` 全局配置了 `mdxOptions.remarkImageOptions.external: false`（构建时不联网获取远程图片尺寸，避免网络波动导致构建失败）。**必须用全局 `defineConfig` 配置，不能放在集合级 `docs.mdxOptions` 里**——集合级 mdxOptions 会禁用 Fumadocs 默认插件（代码标签分组、GFM 表格、语法高亮等全部失效）。

## 语法转换规则（TanStack 自定义语法 → Fumadocs）

| 源语法 | 转换后 |
| --- | --- |
| `> [!NOTE]` | `<Callout type="info" title="注意">` |
| `> [!TIP]` | `<Callout type="info" title="提示">` |
| `> [!WARNING]` | `<Callout type="warn" title="警告">` |
| `> [!IMPORTANT]` | `<Callout type="warn" title="重要">` |
| `<!-- ::start:tabs variant="bundler" -->`（`# Vite` / `# Rsbuild` 子块） | 纯代码块 → 相邻代码块用 `tab="Vite"` / `tab="Rsbuild"` 元数据；含散文 → 文件顶部 `import { Tabs, Tab } from 'fumadocs-ui/components/tabs'` 后使用 `<Tabs items={["Vite","Rsbuild"]}>` + `<Tab value="Vite">`（Tabs/Tab 不在默认注册组件里，必须显式导入） |
| frontmatter `id:`、`redirect_from:` | 删除 |
| frontmatter `title:` | 翻译为中文标题 |
| `<iframe>`（YouTube、partners 等） | YouTube 视频一律转为链接（`[▶ 观看演示视频（YouTube）](https://www.youtube.com/watch?v=<id>)`），不嵌入 iframe；非视频 iframe（如 partners-embed）保留，但 `style="..."` 字符串须改为对象形式 `style={{ aspectRatio: '16/9', width: '100%' }}`（React 19 要求） |
| 原生 HTML 标签（`<img>`、`<source>` 等） | 必须自闭合（`<img ... />`、`<source ... />`），MDX 按 JSX 解析，非自闭合的 void 元素会报错 |

## 翻译风格

- **中文母语者表达**，避免机翻腔；句子通顺自然，不为逐字对应原文。
- **术语**：首次出现用「中文（English）」，后续只用中文。术语表见下。
- **代码块**：一律保持英文原样，包括代码注释，不翻译。
- **链接**：站内相对链接（`./guide/xxx` 或 `../xxx`）按新目录结构调整为正确的相对路径；指向源文档中不存在页面的链接按实际情况处理。
- **标题**：简洁、口语化但不失准确，避免 AI 式堆砌。

## 译者注规范

- 使用 `<Callout type="info" title="译者注">` 卡片，紧跟相关段落之后。
- 适用场景：
  - 易混淆概念辨析（如 SSR/SSG/ISR 的区别、水合 vs 选择性 SSR）
  - 关键背景知识（TanStack Router 底层概念、边缘运行时限制等）
  - 与 Next.js / Remix 等框架的对比
  - 安全边界与常见坑（如 CSRF、环境变量泄露、缓存跨租户泄漏）
- 每个文件 1~4 处为宜，避免喧宾夺主；能通过正文清楚表达的就不加注。

## 术语表（持续补充）

| 英文 | 中文 |
| --- | --- |
| Server Functions | 服务器函数 |
| Server Routes / API Routes | 服务器路由 / API 路由 |
| Streaming | 流式传输 |
| Hydration | 水合 |
| Deferred Hydration | 延迟水合 |
| Selective SSR | 选择性服务端渲染 |
| Static Prerendering (SSG) | 静态预渲染 |
| ISR | 增量静态再生成 |
| Middleware | 中间件 |
| Loader | 加载器 |
| Search Params | 搜索参数 |
| Path Params | 路径参数 |
| Route | 路由 |
| Router | 路由实例/路由器 |
| CSR (Client-Side Rendering) | 客户端渲染 |
| SSR (Server-Side Rendering) | 服务端渲染 |
| RSC (React Server Components) | React 服务器组件 |
| Environment Variables | 环境变量 |
| Edge Runtime | 边缘运行时 |
| Request / Response | 请求 / 响应 |
| Error Boundary | 错误边界 |
| Not Found | 未找到 |
| Redirect | 重定向 |
| Validation | 校验/验证 |
| Serialization | 序列化 |
| CSRF | 跨站请求伪造 |
| Cache | 缓存 |
| Prerender | 预渲染 |
| Deploy / Hosting | 部署 / 托管 |
| Observability | 可观测性 |
| SEO | 搜索引擎优化 |
| GEO | 生成式引擎优化 |
| Tutorial | 教程 |
| Getting Started | 快速开始 / 上手 |
