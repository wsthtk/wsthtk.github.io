# wsthtk.github.io

基于 [Fuwari](https://github.com/saicaca/fuwari)（Astro + Tailwind CSS）搭建的个人公开博客，部署于 GitHub Pages（`https://wsthtk.github.io`）。

## 目录说明

- `AGENTS.md`（仅留本地，已加入 `.gitignore`）：公开仓安全脱敏、路径规范与推送前自检红线
- `src/config.ts`：站点标题、语言（`zh_CN`）、主题色相、头图、头像、导航与社交链接
- `src/content/posts/`：**文章正文存放区**（支持多分类 `category`、多标签 `tags`、KaTeX 数学公式、代码高亮）
- `src/content/spec/about.md`：关于页
- `src/assets/images/`：头像与 Banner 头图
- `public/`：静态资源（如 favicon）
- `.github/workflows/deploy.yml`：GitHub Actions 自动构建并发布到 GitHub Pages

## 日常写作与本地预览

```bash
# 本地启动实时预览
corepack pnpm dev

# 新建一篇文章（也可直接在 src/content/posts/ 下新建 .md）
corepack pnpm new-post my-first-post

# 本地完整构建检查（含 Pagefind 搜索索引）
corepack pnpm build
```

文章头部（Frontmatter）示例：

```yaml
---
title: 文章标题
published: 2027-01-06
description: 一句话摘要（首页卡片显示）
# image: ./cover.png   # 可选；不填也正常排版
category: 工程复盘      # 单主分类（想加多少种都可以，侧栏自动聚合）
tags: [Astro, 开源]     # 多标签
draft: false           # true 为草稿，不会构建发布
---
```

> 推送前请逐项过一遍 `AGENTS.md` 中的 **5 条硬门禁**（隐私脱敏、密钥零残留、版权边界、全小写英文文件名与相对路径、观感自检）。

## 上线 Checklist（考后 2 分钟搞定）

1. **替换占位信息（可选但推荐）**：
   - 替换 `src/assets/images/demo-avatar.png`（头像）与 `demo-banner.png`（头图，不想用头图可在 `src/config.ts` 设 `banner.enable: false`）
   - 在 `src/config.ts` 与 `src/content/spec/about.md` 补全标题、简介与公开联系方式
   - 在 `src/content/posts/` 放入 1~2 篇正式定稿（删除或保留 `draft: true` 模板均可）
2. **创建 GitHub 仓库并推送**：
   - 在 GitHub（账号 `wsthtk`）新建 **Public** 仓库，名称严格设为 `wsthtk.github.io`（**不要勾选**自带 README / License / .gitignore）
   - 在本目录执行：
     ```bash
     git add .
     git commit -m "init: fuwari blog scaffold"
     git remote add origin https://github.com/wsthtk/wsthtk.github.io.git
     git push -u origin main
     ```
3. **开启 GitHub Pages 自动构建**：
   - 打开仓库 `Settings → Pages → Build and deployment → Source`，从默认的 `Deploy from a branch` 改为 **`GitHub Actions`**
   - 等待 Actions 跑绿，即可访问 `https://wsthtk.github.io`
