# PotatoRadar Site · 海猴通鉴官网

海猴通鉴（PotatoRadar）临时宣传站点，基于 **Astro 5 + Tailwind CSS v4** 构建，同步发布到 [GitHub Pages](https://potatoradar.github.io/) 和 [Cloudflare Pages](https://potatoradar.pages.dev/)。

## 特性

- **简洁克制**：沿用应用图标的海事橙（`#d9762b` / `#e5863c`）与深海蓝灰配色，无冗余装饰
- **明暗切换**：默认跟随系统偏好，支持手动切换并记忆（首屏无闪烁）
- **四语支持**：简体中文（`/`）、繁體中文（`/zh-tw/`）、English（`/en/`）、日本語（`/ja/`），首次访问自动按浏览器语言跳转
- **自动更新下载链接**：首屏内置最新已验证版本作为兜底，运行时自动请求 GitHub Releases API 更新版本号、下载链接与文件大小
- **团队与寄语**：集中配置，方便成员随时补充或修改内容

## 本地开发

需要 Node.js 22+（或 LTS）：

```bash
npm install
npm run dev      # 启动本地预览
npm run check    # 类型与 Astro 检查
npm run build    # 构建静态站点至 dist/
```

## 日常维护

### 1. 修改团队成员与寄语
编辑 [`src/data/team.ts`](src/data/team.ts) 中的 `TEAM_MEMBERS` 数组，可增删成员并填写四个语种下的分工（`role`）与寄语（`note`）。

### 2. 修改文案或截图
- 文案位于 [`src/i18n/`](src/i18n/)：
  - `zh-cn.ts`（简体中文）
  - `zh-tw.ts`（繁體中文）
  - `en.ts`（English）
  - `ja.ts`（日本語）
- 应用截图位于 `public/images/screenshots/`，可直接替换同名文件。

### 3. 版本发现与下载线路
首屏静态链接直接使用无版本号的永久入口（`/releases/latest/download/radar-app.exe`），不需要每次发版手动改版本号。运行时会与 `radar-app` 客户端一样并发请求 GitHub API 与支持 CORS 的镜像 `latest.json`（1.5s 择优窗口取最高版本，并使用 Ed25519 公钥验签）。如需调整镜像列表或公钥，请编辑 [`src/data/release.ts`](src/data/release.ts)。

## 双站发布

推送到 `main` 会触发 [GitHub Actions](.github/workflows/deploy.yml)。工作流在 Node.js 22 下检查并构建一次，将同一份静态文件并行发布到两个站点。PR 只做检查和构建。手动发布时，在 Actions 中选择 **Build and deploy Pages**，选择 `main` 运行。

- **GitHub Pages** 在仓库 Settings → Pages 中选择 GitHub Actions 作为来源。
- **Cloudflare Pages** 使用 Direct Upload 项目 `potatoradar`。在仓库 Settings → Environments 中将 `cloudflare-pages` 限制为仅允许 `main` 分支部署。将账户 ID 和仅有 Pages Write 权限的令牌分别存入该环境的 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN` 密钥。只有发布到 Cloudflare 的步骤会使用这两个值。
- **重试** 若一个站点发布失败，另一个会继续发布。构建产物未过期时可在 Actions 中重跑本次失败的任务。产物过期后从最新的 `main` 手动运行整个工作流。

## 协议与说明

站点素材与产品信息来自开源项目 [Simohara/potato-radar](https://github.com/Simohara/potato-radar)（主程序遵循 GPL-3.0）。
