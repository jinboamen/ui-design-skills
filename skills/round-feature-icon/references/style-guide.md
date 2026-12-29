# Style Guide And Prompt Template

## Current Icon Style Summary

The default icons share a fixed dark circular background: a black to charcoal circle with a subtle bottom blue glow. The foreground is a centered soft 2.5D / lightly raised symbol, usually glossy plastic or soft clay, with rounded shapes, shallow bevel highlights, restrained highlights, ambient occlusion, and a soft contact shadow. The subject is simple and readable: one main object, occasionally one small support element. Colors are vivid and playful, often mixing green, orange, blue, purple, pink, or yellow. The look is premium, utility, friendly, and app-icon-like rather than flat UI iconography, but not a hyper-realistic pure 3D product render.

Keep the foreground large but not crowded. At 320px source size, most subjects visually sit inside roughly a 195-230px box. At final 240px output, details must still be legible.

Use the silhouette of the subject as the anchor. For a bookmark, use a single wide ribbon with a short V-shaped notch.

## Background And Edge Handling

The final background must always be `assets/icon-background.png`. Do not use an image-model-generated background as the final background.

For generation, use one of these approaches:

1. Real transparent PNG with alpha.
2. If real alpha is not available, generate the foreground on a solid near-black temporary matte (`#101414` or pure black), then remove that matte and composite onto the fixed background.

Do not request or accept white, gray, light, or checkerboard backgrounds for foreground generation. When checkerboard is baked into an RGB image, extraction creates obvious white/gray edge halos. If a generated foreground has visible halos after compositing, reject it and regenerate with the near-black matte instruction.

## Chinese Prompt Template

```text
只生成一个图标主体，不要生成圆形底图、边框或外发光底座。

主题关键词：[具体（不要抽象描述）的图标，比如：会员、客服、充值、任务中心]
主色方向：[可选，比如：自由发挥、绿色+黄色、蓝色+青色、橙色+粉色]

风格要求：
柔和 2.5D / 轻微立体软糖/软黏土手机应用图标风格，接近现有图标，不要纯 3D 产品渲染感，不要过度真实。以正面图形为主，只保留轻微厚度和浅倒角；高光要克制，材质不要太亮太玻璃。高饱和渐变色，轻微环境遮蔽和很柔和的接触阴影，干净高级的应用工具类图标质感。主体居中，轮廓简洁，远看可识别，适合最终缩小到 240x240。

构图要求：
方形画布，以正面构图为主，只露出一点顶部/侧面厚度，不要明显等距透视或强俯视角。主体占画面约 62%-72%，四周留出安全边距。最多一个主物体加一个小辅助元素，不要太多细节装饰。不要文字，除非关键词本身必须出现极短字符。

背景/抠图要求：
如果可以输出真正透明 PNG，就使用透明背景。如果不能输出真正透明 alpha，请使用纯黑色或接近固定背景的深黑绿色临时背景（#101414），不要用棋盘格、白底、灰底或浅色背景。临时背景后续会被抠掉并替换成固定“图标背景”。

禁止：
不要生成黑色圆形背景，不要改变固定背景，不要生成照片写实风，不要纯 3D 产品渲染感，不要等距玩具渲染感，不要厚重挤出体积，不要强景深，不要玻璃反光，不要过多真实材质细节，不要扁平线性图标，不要手绘/程序绘制感，不要硬描边，不要细线条，不要复杂小细节，不要水印，不要多余文字，不要棋盘格背景、白底、灰底或浅色底。
```

## English Prompt Template

```text
Generate ONLY the foreground object for a mobile app icon. Square canvas, no circular background, no frame.

Subject: [specific concrete icon object, for example: membership, customer service, recharge, task center]
Color direction: [optional, for example: free choice, green + yellow, blue + cyan, orange + pink]

Style: soft 2.5D / lightly raised soft-clay/plastic app icon, mostly flat front-facing rounded shapes, shallow bevels, vivid saturated gradients, low-gloss restrained highlights, subtle ambient occlusion and very soft contact shadow, clean premium utility aesthetic. Centered simplified silhouette, readable when resized to 240x240. Only slightly dimensional, not hyper-realistic or pure 3D product-rendered.

Composition: square canvas, mostly front-facing icon render with only slight top/side thickness, subject fills about 62%-72% of the canvas, safe margins on all sides, one main object plus at most one small supporting element, minimal decorative detail.

Background/matte: true transparent alpha PNG if supported. If true transparency is not supported, use a solid near-black temporary matte (#101414 or pure black). Never use checkerboard, white, gray, or light background.

Avoid: fixed dark circular background, final background replacement, photorealism, pure 3D product-render look, isometric toy render, thick extrusion, overly strong depth, glassy reflections, too many realistic material details, flat line icon, hand-drawn/procedural illustration look, hard outlines, thin line details, dense tiny details, watermark, extra text or letters, checkerboard background, white/gray/light background.
```

## Final Composition

After image generation, composite the transparent foreground over `assets/icon-background.png` and export the final image at `240x240`.
