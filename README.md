# UI Design Skills

面向设计师和前端开发者的 14 个 AI 技能。按要完成的工作选择技能，点击「详细说明」查看使用步骤和交付要求。

[UI（8 个）](#ui) · [运营视觉（6 个）](#运营视觉) · [一键安装](#一键安装) · [直接下载 ZIP](#直接下载-zip) · [版本发布](https://github.com/ui-design-skills/ui-design-skills.github.io/releases)

## 选择技能

### UI

| 你想完成的工作 | Skill | 输入与交付 | 详细说明 |
| --- | --- | --- | --- |
| 设计深色桌面工具弹窗 | `desktop-tool-modal` | 功能与控件需求 → Figma 弹窗、控件状态和滚动布局 | [桌面弹窗](skills/desktop-tool-modal/SKILL.md) |
| 设计营销网站、专题页或对比页 | `landing-page-design-kit` | 文案或原型 → Figma 或 Pencil 桌面网页设计稿 | [营销网页](skills/landing-page-design-kit/SKILL.md) |
| 为同一网页设计桌面版和手机版 | `responsive-web-layout` | 需求文档 → 两套响应式布局，复用组件并检查文字适配 | [响应式网页](skills/responsive-web-layout/SKILL.md) |
| 制作圆形功能入口图标 | `round-feature-icon` | 功能关键词 → 1 张 240 × 240 PNG | [圆形图标](skills/round-feature-icon/SKILL.md) |
| 为同一工具设计两种风格的图标 | `dual-style-tool-icons` | 功能描述 → 3 套方案，共 3 个可编辑 SVG 和 6 张 PNG | [双风格图标](skills/dual-style-tool-icons/SKILL.md) |
| 通过问答确定声音头像或音效图标 | `guided-voice-avatar` | 三轮问答确定形象、参考和配色 → 3 张 256 × 256 PNG | [问答式头像](skills/guided-voice-avatar/SKILL.md) |
| 用一句话生成声音头像或音效图标 | `instant-voice-avatar` | 简短描述 → 直接生成 3 张同风格的 256 × 256 PNG | [快捷头像](skills/instant-voice-avatar/SKILL.md) |
| 在手机上验收或复测界面 | `mobile-ui-review` | 设计稿与 Android 或 iOS 真机 → 本地问题记录，可按授权同步验收表 | [真机验收](skills/mobile-ui-review/SKILL.md) |

### 运营视觉

| 你想完成的工作 | Skill | 输入与交付 | 详细说明 |
| --- | --- | --- | --- |
| 设计原创 IP、品牌吉祥物或系列角色 | `brand-mascot-design` | 品牌、原型或概念 → 角色方案，可扩展表情、动作和三维材质 | [品牌 IP](skills/brand-mascot-design/SKILL.md) |
| 从需求或原型生成可编辑的 Figma 稿 | `ai-figma-design-workflow` | 需求与设计资料 → UI 样张、组件化设计稿、自动布局与自适应验收 | [AI → Figma](skills/ai-figma-design-workflow/README.md) |
| 把设计稿还原成前端，或排查还原偏差 | `figma-precision-delivery` | Figma 节点与前端项目 → 页面实现、原生素材、交互和视觉验收结果 | [Figma 还原](skills/figma-precision-delivery/README.md) |
| 从一张主视觉 KV 制作完整活动页 | `v1-activity-page` | KV 与活动配置 → 三套样张选一套，交付 1920px 静态页、分层 PNG 和整页预览 | [V1 活动页](skills/v1-activity-page/README.md) |
| 按后台规格制作单列、双列或混排活动素材 | `v2-activity-page` | KV 与后台规格 → 三套样张选一套，交付 2× 独立素材和整页预览 | [V2 活动素材](skills/v2-activity-page/README.md) |
| 修改分层 PSD 或制作多语言版本 | `photoshop-native-psd` | PSD 源文件与修改要求 → 保留可编辑文字、图层和效果的 PSD 及预览图 | [PSD 编辑](skills/photoshop-native-psd/SKILL.md) |

[查看 AI → Figma 完整工作流与示意图](skills/ai-figma-design-workflow/README.md#流程示意图)

## 一键安装

安装 Node.js 后，在终端运行以下命令，从 `main` 分支选择技能和目标客户端。

```sh
npx skills add https://github.com/ui-design-skills/ui-design-skills.github.io/tree/main
```

只想安装一个技能时，把 `--skill` 后面的名称换成表格中对应的 `Skill`。以下命令安装「桌面弹窗」。

```sh
npx skills add https://github.com/ui-design-skills/ui-design-skills.github.io/tree/main --skill desktop-tool-modal
```

只查看技能列表时，使用 `--list`。

```sh
npx skills add https://github.com/ui-design-skills/ui-design-skills.github.io/tree/main --list
```

以上命令使用 [Skills CLI](https://github.com/vercel-labs/skills)。开始任务前，请先核对[所需工具和输入](#使用前准备)。

### AI Figma 的 Codex 全局规范配置

安装或更新 `ai-figma-design-workflow` 后，执行技能附带的 `scripts/sync-global-rules.ps1`，将五项 Figma 制作规范及最终设计稿自动调用要求合并到当前用户的 Codex 全局指令。同步完成后，使用其他技能制作 Figma 时也须遵循这五项规范。

可以直接让 AI 完成配套配置。

```text
请安装或更新 ai-figma-design-workflow，并执行该技能的
scripts/sync-global-rules.ps1，同步 Codex 全局 Figma 规范，
再用 -Check 检查结果。
```

同步工具适用于 Windows PowerShell 5.1+ 或 PowerShell 7，支持指定 Codex 配置目录，重复执行更新同一规则块，保留用户原有指令。配置完成后开启新会话加载。其他客户端可按各自全局指令机制合并同一份规范，具体操作见 [安装与工具准备](skills/ai-figma-design-workflow/README.md#安装与工具准备)。

## 直接下载 ZIP

[下载全部 14 个技能（main 分支 ZIP）](https://github.com/ui-design-skills/ui-design-skills.github.io/archive/refs/heads/main.zip)。解压后打开 `skills/`，把需要的**整个技能文件夹**复制到 AI 客户端的技能目录，保留其中的参考文档、脚本和素材。

如需固定版本，可单独下载以下发布包。它们可能早于 `main` 分支中的最新修改。

| 技能 | 发布版本 | 下载 | 发布说明 |
| --- | --- | --- | --- |
| AI → Figma 设计交付 | v1.0.1 | [下载 ZIP](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/download/ai-figma-design-workflow-v1.0.1/ai-figma-design-workflow-v1.0.1.zip) | [查看 Release](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/tag/ai-figma-design-workflow-v1.0.1) |
| Figma 精准还原交付 | v1.0.0 | [下载 ZIP](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/download/figma-precision-delivery-v1.0.0/figma-precision-delivery-v1.0.0.zip) | [查看 Release](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/tag/figma-precision-delivery-v1.0.0) |
| V1 活动页制作 | v1.2.0 | [下载 ZIP](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/download/v1-activity-page-v1.2.0/v1-activity-page-v1.2.0.zip) | [查看 Release](https://github.com/ui-design-skills/ui-design-skills.github.io/releases/tag/v1-activity-page-v1.2.0) |

单独下载的发布包解压后，在版本文件夹内找到与技能同名的目录，整份复制。可用发布页的 `SHA256SUMS.txt` 核对下载包完整性。

## 复制提示词开始使用

### 桌面工具弹窗

```text
使用 $desktop-tool-modal，根据附件中的功能和控件清单，在 Figma 里设计深色工具弹窗。
保留原文案，展示控件状态，并检查内容较长时的滚动和底部按钮位置。
```

### AI → Figma 设计

附上本轮需求、原型或正式设计资料：

```text
使用 $ai-figma-design-workflow，根据这些需求完成 UI 设计。
先从精选设计/UI 平台研究参考，原型只提取业务内容，
独立制作完整功能样张，确认后交付有组件、自动布局与自适应的 Figma 稿。
```

明确要求“直接生成 Figma”时可跳过样张确认；联网研究、独立设计和验收仍需完成。PC 交互控件设计 Hover，移动端不要求 Hover。

### Figma 设计还原

附上你有访问权限的 Figma 链接，并指定目标前端项目：

```text
使用 $figma-precision-delivery，把这个 Figma 页面还原到当前前端项目。
按原生 Export/Slice 获取素材，保留组件状态、交互和动效，完成浏览器验收。
```

技能会锁定真实交付根、检查素材与组件继承，再进行实现和验收；只做诊断时，可明确要求“只读检查还原偏差”。

### KV 活动页制作

上传本次 KV 后输入：

```text
使用 $v1-activity-page，根据这张 KV 制作活动页。
保留默认的套餐售卖、盲盒抽奖和抽奖任务，先展示三套背景配轻量前景样张，
等我选择后完成正式素材。
```

技能会逐项补齐必要配置，搜索并展示相容参考，再制作三套样张。用户选定后复用所选背景，完成一套正式前景、静态页面与完整预览。

### V2 后台活动素材

```text
使用 $v2-activity-page，根据这张 KV 和后台规格制作活动素材。
先确认模块、排列、头图高度与背景方式，展示三套样张；选定后精修一套正式素材。
```

支持单列、双列及逐行混排。公开版不含私人后台资料，示例尺寸须按目标页面核实。V2 可通过[一键安装](#一键安装)或[完整 ZIP](#直接下载-zip) 获取。

## 使用前准备

| 项目 | 需要准备 |
| --- | --- |
| 桌面弹窗与网页设计 | 功能清单、文案或原型，目标 Figma 文件的读写权限。营销网页也可使用 Pencil |
| 品牌 IP 设计 | 品牌背景、角色原型或概念描述。需要出图时准备图片生成工具 |
| 分层 PSD 编辑 | Windows 版 Photoshop、可运行 JSX 脚本的环境、PSD 源文件和修改要求。多语言版本另需确认译文 |
| AI → Figma 设计 | 本轮需求与内容、搜索及看图能力、目标 Figma 读写/截图权限与对应操作技能；需生成位图时准备图片生成能力 |
| Figma 还原 | 设计文件与精确节点的访问权限、必要的 Figma 读取和导出工具、目标前端项目、浏览器验收能力 |
| 活动页制作 | 本次 KV 和业务配置、图片生成、网页搜索与图片查看、浏览器预览和截图能力 |
| 功能图标 | 支持透明背景的生图工具。合成前按对应目录下的 `scripts/requirements.txt` 安装依赖 |
| 声音头像 | 支持透明背景的生图工具。随附的合成脚本适用于 macOS，其他平台可按技能说明等效合成 |
| 移动端验收 | 可操作和截图的真机及设计依据。同步表格还需要相应的工具和授权 |
| Python 辅助脚本 | Python 3.10+、Pillow |

```sh
python -m pip install Pillow
```

安装工具支持某个客户端，不代表该客户端已经具备所有执行能力；需要按实际任务核对。活动页交付为静态展示，不包含真实登录、支付或抽奖服务。脚本检查也不能代替真实视觉验收。

## 仓库结构

`main` 分支下的 [skills/](skills/) 目录包含全部技能。每个技能以 `skills/<技能名>/SKILL.md` 为入口，按需附带参考文档、脚本、素材和客户端配置。上方的分类仅用于浏览，安装时直接使用表中的技能名。

AI → Figma 技能采用 MIT 许可，适用范围见该目录的 [LICENSE](skills/ai-figma-design-workflow/LICENSE)。

## 反馈与维护

遇到问题可 [提交 Issue](https://github.com/ui-design-skills/ui-design-skills.github.io/issues)，说明使用的技能、客户端、预期结果与实际问题。请附上可公开的示例和截图。

新增或更新技能时，请同步维护 `skills/` 下的文件和[技能索引](#选择技能)。发布新版本时，重新生成下载包并检查。

如果这些流程对你有帮助，欢迎 Star 收藏，或将仓库分享给需要设计还原与活动页制作的同学。
