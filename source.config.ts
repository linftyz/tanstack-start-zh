import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { metaSchema, pageSchema } from "fumapress/adapters/mdx/schema";

export default defineConfig({
  mdxOptions: {
    // external: false 表示构建时不再联网获取远程图片尺寸，避免网络波动导致构建失败。
    // 通过全局 defineConfig 配置会走 Fumadocs 默认预设，保留全部默认 MDX 插件。
    remarkImageOptions: {
      external: false,
    },
  },
});

export const docs = defineDocs({
  dir: "content",
  docs: {
    async: true,
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});
