# BYR.WIKI

BYR.WIKI 正在重构为项目推荐网站。站点的静态发布目录为 `public/`。旧版北邮人导航位于 `/legacy/`，原项目说明见 [旧站 README](public/legacy/README.md)。旧站源文件和提交历史可在 [迁移前的版本](https://github.com/byrwiki/byrwiki/tree/d1aabfbb4bbb1f8d5154fe9df22682f32635c877) 查看。

## 本地开发

需要 Node.js 22 或更高版本。

```sh
npm ci
npm run dev
```

浏览器打开 `http://localhost:8787/` 和 `http://localhost:8787/legacy/`。

## Cloudflare 发布

在 Cloudflare Workers & Pages 中，将 Worker `byrwiki` 与 GitHub 的 `byrwiki/byrwiki` 仓库连接。生产分支使用 `master`，项目根目录为仓库根目录，Build command 留空，Deploy command 使用 `npm run deploy`。Workers Builds 安装依赖，Wrangler 根据 `wrangler.jsonc` 上传 `public/` 中的文件。Git 集成以外也可用 `npm run deploy` 手动发布，需要先登录有权限的 Cloudflare 账号。

先通过 Cloudflare 分配的 `workers.dev` 地址检查首页、`/legacy/` 和旧链接。在阿里云导出并核对完整 DNS 记录，确保 Cloudflare 中的邮箱及子域记录齐全，再把权威 nameserver 改为 Cloudflare 分配的两条记录。等区域生效后，在 Worker 的 **Settings → Domains & Routes** 添加 `byr.wiki` 和 `www.byr.wiki`。绑定时需处理与这两个主机名冲突的旧网站记录。生产域名验收后，再停用 GitHub Pages 的旧发布。

旧链接的迁移规则在 `public/_redirects`，旧留言和统计组件已停用。历史外部链接仍取决于原服务。
