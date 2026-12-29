---
name: instant-voice-avatar
description: "根据一句话直接生成三张同风格声音头像或音效图标，跳过分轮问答。"
---

# 快捷声音头像

根据一条需求立即生成三张独立图片。跳过引导问答、提示词确认和方案选择。

## 先确定构图，再编写提示词

根据用户希望图标表现的内容，对每条请求或电子表格的每一行分别归类。用户明确表达的意图优先。处理混合类型的表格时，结合名称、所属模块及描述判断。

- **音效（`sfx`）** — 表现能听见的事件，例如笑声或雷声。阅读 [sound-effects.md](references/sound-effects.md)。完整呈现代表声音的图形，不套用人像裁切或肩部规则。
- **半身人像（`bust`）** — 表现声音人设或角色。例如，鼓手归为人像，鼓声归为音效。
- **独立物品（`object`）** — 对于没有音效表达意图的其他物品，沿用现有的物品模式。对于混合列表，绝不能给整份文件套用同一种布局。只有确实无法确定要表现的主体时才提问。

## 插画风格

统一采用二维波普贴纸风格。外轮廓流畅圆润，使用深墨色描边、大色块、双色硬边赛璐璐着色和少量利落的高光。选用两种高饱和糖果色，搭配一种较柔和的点缀色。把头发和配饰概括成易辨认的块面。避免照片质感、亮面 3D 渲染、过多细节、字母、标志和场景背景。背景使用随附的渐变图。用户提供的参考图仅用于指导外观。

## 单行关键词模板

用户需要帮助撰写需求时，提供以下模板。

```text
对象：[真人姓名｜游戏角色+游戏名｜动漫角色+动漫名｜音效名｜物品]；特征：[外观、表情、气质]；服装/配色：[内容]；参考图：[外观参考，可选]；不要：[内容，可选]
```

示例如下。

```text
对象：戴耳机的橘猫；特征：自信；配色：薄荷绿与橙色；不要：文字
```

也接受用自然语言写成的一句话需求。非关键字段缺失时，采用克制且符合主体和既定统一画风的默认设定。若无法识别主体，生成前简短地问一个澄清问题。

## 一致性

使用用户提供的需求和已获授权的参考资料。避免搜索私人姓名或将参考照片上传到其他地方。三套方案保持相同的轮廓、配色和服装，仅改变表情或细微动作。半身人像的面部和肩膀应正对镜头。

## 输出要求与严格构图限制

交付的每张图片均须满足以下条件。

- 每张都是独立的 `256 x 256` 不透明 PNG（`hasAlpha: no`）。只生成三个文件，禁止使用拼贴图、缩略图总览或含多个头像的画布。
- 使用**完全一致的标准深蓝绿色渐变背景**（`assets/avatar-bg-gradient.png`，从顶部的纯黑色 `#000000` 平滑过渡至底边中央柔和的深青绿色光晕 `#18495B`）。**禁止使用纯黑色 `#000000` 作为单色背景**，须确保每张头像的渐变背景完全一致。不得提供透明边角或圆形蒙版，宿主应用会自行应用圆形蒙版。
- 只有一个清晰、居中的主体，不含文字、编号、标志、水印、边框、无关物品或额外角色。

`sfx` 使用上文的音效构图与检查规则。以下构图要求适用于人像。

1. **头部占比高度统一。** 所有头像的头部（面部加头发或主要头饰）须统一占**画布高度的约 68%–74%**，在圆形框内饱满醒目，绝不能因头部过小而留白过多。
2. **严格水平居中，视觉中心对齐。** 主体必须**严格水平居中（`X center = 50%`）**，头部或面部中心正对画布的视觉中心（垂直方向约 45%–50% 处）。不得有任何左右偏移。
3. **底部贴底延展，颈肩露出量统一。**
   - 人物或人形角色仅露出紧凑且高度一致的一小段颈部、衣领和肩部上缘（**位于底部，约占画布高度的 18%–22%**）。不得有的头像只露出脖子，有的却露出整个胸部或上臂。
   - 底部衣领或肩部边缘必须**无缝延展至方形画布的最底边（`y = 100%`）**，**不留间隙、不留空条，不得出现水平、弧形或悬空的裁切缺口**，避免在 UI 圆形蒙版内出现底部截断条。
   - 在头部细节的最高点上方预留紧凑的 **4%–6% 安全净空**（即 `10–15 px`，按 256 px 画布计算），左右两侧各留出 **6%–10% 的净空**，确保整个头部、头发、耳朵和头饰都在圆形裁切范围内，同时让面部足够大且醒目。
4. **统一渐变底板。** 始终将主体合成到 `assets/avatar-bg-gradient.png` 上，或严格匹配这张背景图。

## 生成与交付

分别发起三次生图请求。每张最终的方形 PNG 都单独交付。新修订的图片另存为独立文件。合成方法见下文。

## 人像提示词核心模板（sfx 使用 references/sound-effects.md）

每次直接调用生图工具时，将单行需求解析后填入以下结构。

```text
Asset type: one direct mobile voice-avatar PNG
Subject: the described character and its approved identifying features.
Style/medium: bright two-dimensional chibi illustration with clean ink contours and graphic two-tone highlights.
Layout: one image, one strictly centered avatar, one square canvas; no grid, collage, divider, label, number, or frame
Camera: exact straight-on front-facing view; face, headwear, and shoulders strictly parallel to the image plane; zero head turn, tilt, side view, or three-quarter view
Composition: strictly horizontally centered (X center = 50%), head positioned squarely in the visual center; consistent large chibi head proportion (head + hair/headwear ~68%–74% of canvas height); compact uniform neck + collar + upper-shoulder edge band (~18%–22% at bottom, never bare neck only and never full chest/upper arms) extending seamlessly flush to the very bottom edge (y = 100%) with zero bottom gap or cutout; reserve tight 4%–6% top margin and 6%–10% side margins
Backdrop: transparent outside the sticker silhouette. Apply the gradient during composition.
Constraints: one subject only; no text, logos, watermarks, extra characters, or unrelated props; preserve key identity anchors with charming comic-portrait likeness (recognizable without literal copying)
Avoid: 3D render, photorealism, realistic skin, literal photo tracing, stiff exact copy of reference image, soft airbrush gradients on character, painterly shading, glossy anime rendering, messy sketchy lines, glow aura, solid plain pure-black #000000 background, off-center positioning, tiny head, bottom gap under shoulders, floating curved bust cutout, full chest or upper arms, <user exclusions plus relevant defaults>
```

## 本地合成

每次调用生图工具时，要求只生成一张主体居中的透明 PNG。临时源文件存放在技能目录之外。每个结果都使用新的输出路径。在 macOS 上，将 SOURCE_PNG 和 FINAL_PNG 分别设为技能目录之外的输入和输出文件绝对路径。在技能目录中运行下列命令。

```sh
osascript -l JavaScript scripts/compose_on_gradient.js "$SOURCE_PNG" "$FINAL_PNG" bust "$PWD/assets/avatar-bg-gradient.png"
```

底部对齐的半身人像用 `bust`，独立物品的最大跨度不得超过画布的 78%，使用 `object` 模式，声音图形用 `sfx`，其完整轮廓须位于半径 120 px 的圆内。在 macOS 以外的平台上，使用等效的合成工具并沿用这些尺寸。若生图工具只能输出不透明图像，提供随附的背景图作为参考，并明确检查结果是否有偏差。不得将近似背景称为精确匹配。

检查每张方形 PNG 的尺寸均为 256 × 256 且不含 alpha 通道。用临时圆形蒙版分别在 52 和 76 px 下查看预览，核对主体、边距和颜色一致性。交付三张不带蒙版的方形图片。输出文件名不得包含参考素材信息或可识别身份的名称。
