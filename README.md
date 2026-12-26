# PotatoRadar Site · 海猴通鉴官网

海猴通鉴（PotatoRadar）临时宣传站点，基于 **Astro 5 + Tailwind CSS v4** 构建，同步发布到 [GitHub Pages](https://potatoradar.github.io/) 和 [Cloudflare Pages](https://potatoradar.pages.dev/)。

## 特性

- **简洁克制**：沿用应用图标的海事橙（`#d9762b` / `#e5863c`）与深海蓝灰配色，无冗余装饰
- **明暗切换**：默认跟随系统偏好，支持手动切换并记忆（首屏无闪烁）
- **四语支持**：简体中文（`/`）、繁體中文（`/zh-tw/`）、English（`/en/`）、日本語（`/ja/`），首次访问自动按浏览器语言跳转
- 四种语言共用**站内脚本、样式和团队头像**，字体由系统提供。浏览页面无需连接 GitHub 或公共 CDN。
- 点击“查看版本”、移动指针到下载按钮上或用键盘聚焦下载按钮时，页面会**查询版本和文件大小**。

## 本地开发

需要 Node.js 22+（或 LTS）：

```bash
npm ci
npm run dev      # 启动本地预览
npm run check    # 类型与 Astro 检查
npm run build    # 构建静态站点至 dist/
npm test         # 对构建结果运行无头浏览器测试，需安装 Google Chrome
```

## 日常维护

### 1. 修改团队成员与寄语
编辑 [`src/data/team.ts`](src/data/team.ts) 中的 `TEAM_MEMBERS` 数组，可增删成员并填写四个语种下的分工（`role`）与寄语（`note`）。将头像保存在 `public/images/team/` 下，并把 `avatarUrl` 设为对应的 `/images/team/文件名`。更新头像时替换本地文件。

### 2. 修改文案或截图
- 文案位于 [`src/i18n/`](src/i18n/)：
  - `zh-cn.ts`（简体中文）
  - `zh-tw.ts`（繁體中文）
  - `en.ts`（English）
  - `ja.ts`（日本語）
- 应用截图位于 `public/images/screenshots/`，可直接替换同名文件。

### 3. 版本发现与下载线路
EXE 和简体中文镜像使用固定的最新版下载入口，不必随客户端发版修改官网。首次点击 ZIP 时，若版本还未确定，最多等 2.5 秒。缺少可用的 ZIP 信息或禁用 JavaScript 时，链接指向最新发布页。

[版本查询脚本](src/scripts/release.js) 在访客操作时并发查询 GitHub Releases API 和镜像。浏览器支持 Ed25519 验签时才查询镜像，并分别验证 EXE 和 ZIP 元数据。首次得到有效结果后，最多再等 1.5 秒选出最新版本。结果在当前标签页内缓存 10 分钟。查询失败可以手动重试。镜像列表和公钥见 [release.ts](src/data/release.ts)。

## 双站发布

推送到 `main` 会触发 [GitHub Actions](.github/workflows/deploy.yml)。工作流在 Node.js 22 下检查并构建一次，将同一份静态文件并行发布到两个站点。PR 只做检查、构建和测试，不发布站点。手动发布时，在 Actions 中选择 **Build and deploy Pages**，选择 `main` 运行。

- **GitHub Pages** 在仓库 Settings → Pages 中选择 GitHub Actions 作为来源。
- **Cloudflare Pages** 使用 Direct Upload 项目 `potatoradar`。在仓库 Settings → Environments 中将 `cloudflare-pages` 限制为仅允许 `main` 分支部署。将账户 ID 和仅有 Pages Write 权限的令牌分别存入该环境的 `CLOUDFLARE_ACCOUNT_ID` 和 `CLOUDFLARE_API_TOKEN` 密钥。只有发布到 Cloudflare 的步骤会使用这两个值。
- **重试** 若一个站点发布失败，另一个会继续发布。构建产物未过期时可在 Actions 中重跑本次失败的任务。产物过期后从最新的 `main` 手动运行整个工作流。

## 协议与说明

站点素材与产品信息来自开源项目 [Simohara/potato-radar](https://github.com/Simohara/potato-radar)（主程序遵循 GPL-3.0）。
