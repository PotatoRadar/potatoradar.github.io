# PotatoRadar Site · 海猴通鉴官网

海猴通鉴（PotatoRadar）临时宣传站点，基于 **Astro 5 + Tailwind CSS v4** 构建，面向 GitHub Pages（`https://potatoradar.github.io`）部署。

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

## 部署到 GitHub Pages

1. 将本仓库推送至 `PotatoRadar/potatoradar.github.io` 的 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。
3. 推送到 `main` 后，[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 会自动构建并部署到 `https://potatoradar.github.io`。

## 协议与说明

站点素材与产品信息来自开源项目 [Simohara/potato-radar](https://github.com/Simohara/potato-radar)（主程序遵循 GPL-3.0）。
