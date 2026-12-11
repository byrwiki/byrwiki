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

GitHub Actions 会在 `master` 更新后运行 `npm ci` 和 `npm run deploy`，把 `public/` 发布到 Cloudflare Workers 的 `byrwiki`。工作流位于 `.github/workflows/deploy.yml`。它读取仓库的 Actions Secrets `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN`。部署令牌的作用范围为 `byrwiki`。

域名与证书在 Cloudflare 管理。具备该 Worker 发布权限的维护者可通过 GitHub Actions 手动触发 `Deploy BYR.WIKI`，也可以登录 Wrangler 后执行 `npm run deploy`。

旧链接的迁移规则在 `public/_redirects`，旧留言和统计组件已停用。历史外部链接仍取决于原服务。
