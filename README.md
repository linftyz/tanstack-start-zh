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
press.config.tsx        # Fumapress 站点配置
AGENTS.md               # 翻译规范与验证命令
```

## 版权与许可

本翻译基于 MIT 许可的 TanStack Start 官方文档，版权归 TanStack 所有；本翻译同样以 MIT 许可对外提供。
