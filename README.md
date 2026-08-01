# tanstack-start-zh

[TanStack Start](https://tanstack.com/start/latest) 官方文档（React 版）的中文翻译站点，基于 **Fumapress + Fumadocs + Waku** 构建。

## 项目说明

- **内容**：`content/` 下 44 篇中文文档，覆盖快速开始、服务器与执行、渲染、部署与运维、认证与数据、样式与元数据、教程七大章节。
- **源版本**：基于官方文档 commit `2cb221c`（2026-08-01）翻译，由 DeepSeek V4 Flash 辅助翻译并人工校对。详见首页「翻译说明」。
- **翻译规范**：术语表、译者注与语法转换规则见 `AGENTS.md`。

## 开发

本项目使用 **pnpm**：

```sh
pnpm install      # 安装依赖
pnpm dev          # 本地预览（http://localhost:3000）
pnpm types:check  # 类型检查（fumadocs-mdx && tsc --noEmit）
pnpm build        # 生产构建
```

## 目录结构

```
content/                # 翻译文档（MDX）
  meta.json             # 根级侧边栏分组顺序
  getting-started/      # 快速开始
  server-execution/     # 服务器与执行
  rendering/            # 渲染
  deployment/           # 部署与运维
  auth-data/            # 认证与数据
  styling-metadata/     # 样式与元数据
  tutorial/             # 教程
source.config.ts        # Fumadocs 内容源配置
press.config.tsx        # Fumapress 站点配置（mode: static）
wrangler.jsonc          # Cloudflare Workers 部署配置（静态资源）
AGENTS.md               # 翻译规范与验证命令
```

## 部署（Cloudflare Workers Static Assets）

站点以 `mode: 'static'` 构建为**纯静态站点**（含静态搜索接口 `/api/search`），通过 Cloudflare Workers Static Assets 部署，无需服务器：

```sh
pnpm check              # 类型检查 + 构建 + wrangler 干跑验证
wrangler login          # 登录 Cloudflare（一次）
pnpm deploy             # 构建并部署
```

**部署前需完成：**
1. 设置域名：`src/site.config.ts` 读取 `SITE_URL` 环境变量（如 `SITE_URL=https://docs.example.com pnpm deploy`），或直接改该文件里的 `url`；`wrangler.jsonc` 中 `routes[0].pattern` 需改为同一域名，并在 Cloudflare 完成域名接入
2. 若想先临时用 `*.workers.dev` 访问，把 `wrangler.jsonc` 的 `workers_dev` 改为 `true`

## 版权与许可

本翻译基于 MIT 许可的 TanStack Start 官方文档，版权归 TanStack 所有；本翻译同样以 MIT 许可对外提供。
