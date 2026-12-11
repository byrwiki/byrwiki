# BYR.WIKI

BYR.WIKI 澳洲精选收录澳洲本地服务、产品选购、设计项目与公共平台的文章和指南。文章在 `scripts/articles.mjs`，页面模板在 `scripts/editorial.mjs`，样式及其他静态文件在 `public/`。构建输出在 `dist/`。旧版北邮人导航位于 `/legacy/`，原项目说明见 [旧站 README](public/legacy/README.md)。

## 本地开发

需要 Node.js 22 或更高版本。

```sh
npm ci
npm run dev
```

浏览器打开 `http://localhost:8787/` 和 `http://localhost:8787/legacy/`。

## Cloudflare 发布

GitHub Actions 会在 `master` 更新后运行 `npm ci` 和 `npm run deploy`，把站点发布到 Cloudflare Workers 的 `byrwiki`。工作流位于 `.github/workflows/deploy.yml`。它读取仓库的 Actions Secrets `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。部署令牌的作用范围为 `byrwiki`。

域名与证书在 Cloudflare 管理。具备该 Worker 发布权限的维护者可通过 GitHub Actions 手动触发 `Deploy BYR.WIKI`，也可以登录 Wrangler 后执行 `npm run deploy`。

旧链接的迁移规则在 `public/_redirects`，旧留言和统计组件已停用。历史外部链接仍取决于原服务。

## 新增文章

在 `scripts/articles.mjs` 添加文章记录，填写发布日期、摘要、正文、对照表与官网来源。编辑 `scripts/editorial.mjs` 内的首页栏目，给新文章安排入口。构建自动生成文章页、网站地图、页面摘要和结构化数据。

## 访问统计

Wrangler 构建会给生成的文章和从 `public/` 发布的 HTML 页面加入统一的 GA4 加载器，包含旧站和后续新增页面。新增静态页面使用带 `<head>` 的完整 HTML 文档。统计在 `byr.wiki` 和 `www.byr.wiki` 启用，测量 ID 在 `public/directory/analytics.js` 中维护。
