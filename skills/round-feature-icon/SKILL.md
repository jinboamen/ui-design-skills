---
name: round-feature-icon
description: "根据关键词制作一枚 240×240 PNG 功能入口图标，使用固定圆形底图。"
---

# 圆形功能入口图标

根据用户提供的简短关键词或提示词，生成一张 `240x240` 的 PNG 成品图标。

## 核心规则

- 最终背景始终使用 `assets/icon-background.png`。绝不能让生图模型重绘、重新演绎、改色、裁切、模糊处理或替换背景。
- 优先只生成透明 PNG 格式的前景符号，再用 `scripts/finalize_icon.py` 将其合成到固定背景上。
- 使用风格指南和本次请求提供的所有已获授权的参考资料。
- 最终只输出一张 `240x240` 的 PNG。
- 除非用户要求，或图标概念需要 `CDK`、`译`、`G` 等极短标记，否则不要添加文字。
- 避免白色或灰色边缘光晕。如果生图工具无法返回带真实 alpha 通道的 PNG，要求它在接近黑色的临时纯色底（`#101414` 或纯黑色）上生成前景，不得使用白色、灰色或棋盘格背景。合成到固定背景前先去除临时底色。
- 若生图功能不可用、触发限流或无法生成合适的前景，除非用户明确同意采用备选方案，否则不得将手绘或本地程序模拟的近似图作为最终图标交付。

## 视觉风格

- 使用深色圆形应用图标背景，顶部和中央为黑色或炭灰色，底边带有淡淡的蓝色光晕。
- 主体居中，呈柔和的 2.5D 效果或轻微浮起感。贴近指南示例，以接近平面的正视造型为主，略带厚度，避免强烈的 3D 渲染感。
- 几何造型圆润亲和，搭配浅倒角、低光泽高光、柔和的环境光遮蔽和极淡的接触阴影。
- 使用明亮的渐变和高饱和度点缀色，可选绿色、橙色、青色、蓝色、紫色、粉色、黄色。
- 使用一个主符号，偶尔搭配一个小型辅助符号。细节精简，确保在 240px 下仍易于辨认。
- 主体占比约为 62-72%（以 320px 画布为准），沿圆形边界留出舒适的安全边距。
- 优先采用接近正视的角度，顶部或侧面只略微可见。避免明显的等距视角纵深、夸张透视和厚重的挤出体积。
- 避免可见的草稿线、扁平描边、程序生成感强的矢量形状、细轮廓线、多余的装饰条纹、复杂飘带、大量细碎装饰、纯 3D 产品渲染、玻璃质感反光以及强烈的 3D 写实感。

## 工作流程

1. 从用户提示词中提取图标主体关键词及可选的修饰信息。
2. 使用 `references/style-guide.md` 中的提示词模板。
3. 按以下优先顺序生成前景。
   - 首选带真实 alpha 通道的透明 PNG，主体在透明方形画布上居中。
   - 若输出为 RGB 图像，或带有棋盘格、白色或灰色背景，则弃用该结果，改用接近黑色的临时纯色底（`#101414` 或黑色）重新生成。不得接受棋盘格或白色背景，它们会使提取后的前景边缘出现明显白色光晕。
4. 合成前仔细去除临时的近黑色底，清理边缘杂色，确保不留白色或灰色轮廓。
5. 运行以下命令。

```bash
python3 scripts/finalize_icon.py --foreground foreground.png --output final-icon.png
```

需使用 Python 3.10+ 和 Pillow。在技能目录中运行命令。在虚拟环境中使用 `python3 -m pip install -r scripts/requirements.txt` 安装依赖。

6. 若生图工具只能返回完整的图标图片，重新生成或编辑，直至能单独取得前景。仅在别无选择时使用 `--mode full-icon` 辅助调整尺寸，因为此模式无法保证保留固定背景。
7. 核实输出尺寸为 `240x240`，格式为 PNG。
8. 交付前对照风格指南检查结果。若主体有明显的白色或灰色边缘光晕，过于接近纯 3D 渲染、过于写实、过厚、光泽过强、细节过多、过小、过薄、扁平、像线稿，或与已确认的风格有实质性差异，则弃用该结果并重新生成。

## 提示词框架

使用以下结构，替换方括号中的字段。

```text
Generate ONLY the foreground object for a mobile app icon, square canvas.
Subject: [具体（不要抽象描述）的图标，比如：会员、客服、充值、任务中心].
Style: soft 2.5D / lightly raised app icon, mostly flat front-facing rounded shapes, shallow bevels, clean simplified silhouette, bright saturated gradients, low-gloss restrained highlight, subtle ambient occlusion, very soft contact shadow, friendly premium utility aesthetic. Slightly dimensional only, not a pure 3D render.
Composition: centered mostly front-facing icon render with only slight top/side thickness, subject fills about 62-72% of the canvas, readable at 240px, no outer circle, no frame.
Background for generation: true transparent alpha PNG if supported. If true transparency is not supported, use a solid near-black temporary matte (#101414 or black), never checkerboard, white, gray, or light background.
Color direction: [可选，比如：自由发挥、绿色+黄色、蓝色+青色、橙色+粉色].
Avoid: photorealism, pure 3D product-render look, isometric toy render, thick extrusion, overly strong depth, glassy reflections, complex tiny decorations, flat vector line icon, hand-drawn/procedural illustration look, hard black outlines, thin line details, extra text, letters, watermark, checkerboard background, white/gray background, changing the fixed dark circular background.
```

需要更多细节或中文措辞时，阅读 `references/style-guide.md`。
