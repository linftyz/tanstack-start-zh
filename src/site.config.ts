// 站点身份集中配置。
// 部署前：设置 SITE_URL 环境变量即可，无需改动此文件；
// 或直接把下方 url 改成你的真实域名。
export const siteConfig = {
  name: "TanStack Start 中文文档",
  url: process.env.SITE_URL ?? "https://tanstack-start-zh.linfty.com",
} as const;
