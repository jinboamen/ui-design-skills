# UI Design Skills 静态站

[正式站](https://ui-design-skills.github.io/) · [源仓库](https://github.com/ui-design-skills/ui-design-skills.github.io)

## 本地复现

在完整克隆的仓库根目录运行，使用 Git 和 Node.js 24。

```sh
git fetch --all --prune --tags
git remote set-head origin --auto
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
node --test site/test/pages.mjs
npm run preview
```

预览仅监听本机，在 [根路径](http://127.0.0.1:4189/) 检查 `dist/`。如端口占用，可用 `npm run preview -- 4190`。构建只读本地已有 Git 引用，离线重建时可跳过前两行。脚本每次重建 `dist/`，该目录不要保存手写内容。

## 数据和资源

- 构建从 `refs/heads`、`refs/remotes` 的提交树发现 `skills/<slug>/SKILL.md` 和 `<slug>/SKILL.md`，跳过符号引用及 `gh-pages`。目录名按 Skill 的小写字母、数字及单连字符规范检查，最长 64 个字符。工作区未提交的 Skill 修改不会进入站点。
- 同名技能依次比较该目录最近一次提交的时间戳、默认分支、origin、标准目录结构及名称。日期保留提交者时区。默认分支优先读取 Actions 传入的 `DEFAULT_BRANCH`，本地取 `origin/HEAD`。本地镜像只链接内容完全一致的公开 Git 树。没有公开副本时，本地可通过预览 ZIP 体验，隐藏远程入口，Actions 拒绝发布此类条目。
- 贡献者取自首次引入该技能目录的提交作者。后续翻译和文档维护会更新正文与日期，署名仍归原作者。优先采用 GitHub noreply 身份，对其他作者只匹配历史中已出现的同名 GitHub 账号。缺少可识别账号时告警，不把作者邮箱写进页面。新贡献者宜使用已关联账号的 GitHub noreply 提交地址。版本取自 frontmatter 或最新的 `<slug>-vX.Y.Z` 标签。缺版本仅提示并隐藏。
- 构建按入选 Skill 的 GitHub 登录名去重，校验并复用 `dist/assets/avatars/<login>.png`。首次构建、新账号或缓存损坏时从 GitHub 下载，JPEG 会转换为 PNG。需要更新已有头像时可删除对应缓存文件再构建。缺图或下载失败不会阻止构建，浏览器先加载站内图片，失败后向 GitHub 请求一次，仍失败时才显示缩写。
- `editorial.json` 按定稿顺序提供中文编辑文案、分类和连续的卡片简介。此表不决定上架名单、作者、日期、文件或源地址。已收录项目更新用途时也应校对该表。新目录自动入库，支持 YAML frontmatter、正文标题和小节、`agents/openai.yaml`。推荐提供 `name`、`description`、`title`、`category`、`input`、`output`、`scenario`、`dependencies`、`promptExample`、`tip`、`version`。格式错误或信息不足时有告警和回退。
- 封面优先取该目录的 `preview-dark.png` 或 `preview-light.png`，再取 `preview.png`、`site/covers-v9-final/{dark,light}/<slug>.png`，最后显示中性图标。PNG 保持原文件，前端等比裁切。
- 每个 ZIP 只有一个同名根文件夹。构建直接读取 Git blob，逐文件解压比对，不运行 Skill 的脚本。拒绝链接、子模块、危险路径、大小写冲突及空 SKILL.md。每个 `/documents/<slug>.json` 同时提供 Markdown 与排版结果，来自同一选中目录的完整 README（若有）和去掉 frontmatter 的 SKILL.md。网页展示的 README 会将旧安装命令与发布链接中的仓库名更新为 `ui-design-skills/ui-design-skills.github.io`，ZIP 保留原文件。正文按需加载，源 HTML 转义，相对链接按对应公开提交中的实际路径解析。公开包会原样包含目录内文件，发布前应审查所有候选分支的内容及授权。

## GitHub Pages 启用条件

1. 评审后由维护者将站点文件与工作流合入**实际默认分支**，保留其现有技能。工作流始终从默认分支检出站点代码。仓库须允许 GitHub Actions 和使用到的官方 actions。当前抓取步骤面向公开仓库。
2. 仓库 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。Settings → Environments → github-pages 配置允许部署的触发分支及所需审批。仅部署 job 拥有 `pages: write` 和 `id-token: write`。
3. 在 Actions 选择 Build and deploy UI Design Skills，先从默认分支 Run workflow。工作流会在上传前检查根路径资源和下载文件。部署时将 `dist/` 的内容直接发布到域名根路径 `/`，核对 [安装与使用指南](https://ui-design-skills.github.io/#/guide)、深浅图、`/#/skill/<slug>` 和 `/downloads/<slug>.zip`。其他平台自动构建需要完整 Git 历史和全部分支引用。
4. `push` 匹配除 `gh-pages` 外的分支。GitHub 按事件所在的提交查找工作流。每个需自动触发的分支都须有同路径工作流，且环境允许该分支部署。允许触发的分支需受信任，其工作流本身可随提交变化。未分发工作流或未获环境授权时，从默认分支手动运行同一工作流即可重新汇总所有分支。仅推标签不触发。

[GitHub 工作流选择规则](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) · [手动运行条件](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch) · [Pages 工作流与授权](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
