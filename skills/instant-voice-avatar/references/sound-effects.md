# 音效图标

先选取能够识别出声音的主体或动作。参考素材只用于判断相关特征。

- 鼓声用鼓面、鼓身和短鼓槌，雷声用积云和粗闪电，笑声用弯眼和张嘴大笑的独立表情。
- 实物和自然现象默认不加眼睛、嘴巴或表情。先保留决定识别度的结构，再用饱满比例、柔和圆角、简洁亮色做出可爱感。比如扩音器要保留喇叭口和短握把，闹铃突出表盘和铃铛。避免圆润过头把不同物件画成一样的球。
- 情绪、拟声动物、必须靠神态才能传达的台词梗可使用独立表情。不要额外给道具画脸，也不要套人物半身构图。
- 每张只保留一个核心图形。用最清楚的角度表达，必要时加一两条短动作线。不要给所有声音都套上麦克风、波形或同一张脸。多张方案保持同一音效，可变化动作强度、角度或配色，表情类可变化神态。
- 将主物、描边、突出的尖角及必要的附属元素视作整体，水平和垂直中心均为 50%。配件尽量靠拢，若视觉偏心，调整构图。四边各至少留 3% 的纯底板区域。256×256 时每边至少 8 px。等比尽量放大，长条形或斜向造型允许另一方向多留白。完整轮廓必须放得进产品的圆形遮罩。不得挤压拉伸、裁边或贴底。人物头顶留白、头身比例和肩颈规则均不适用。

## 音效专用提示词

用以下内容替代整段人物提示词，填入本次音效特征。实物或符号加入 “No facial features, eyes, mouths or anthropomorphism. Make it cute with plump forms and softly rounded corners while preserving its unmistakable functional silhouette.” 表情类只让主体表达情绪。保持统一的多巴胺潮玩贴纸风格。

```text
One isolated square sound-effect icon for <sound>. Show <one immediately legible source, action or expression and its key identifying details>. Use the clearest silhouette and a balanced visual center. Chunky smooth rounded dark ink #1C1830 outlines, bright candy color blocks, crisp two-tone hard cel shading, clean 2D dopamine-pop vector sticker. Keep it readable at 52 px.
Center the entire motif at (50%, 50%) including all extremities, outlines and action marks. Keep everything complete inside the inscribed circle. Scale proportionally for maximum legibility with at least 3% clear space on EACH of the four sides. No edges touching, clipping, bottom anchoring, portrait bust, shoulders, scene, text, labels, logos, frame, glow, drop shadow or extra subjects. Transparent background outside the entire graphic. No circular crop.
```

## 合成与验收

```bash
osascript -l JavaScript "$SKILL_DIR/scripts/compose_on_gradient.js" "$SOURCE_PNG" "$FINAL_PNG" sfx "$SKILL_DIR/assets/avatar-bg-gradient.png"
```

请将 SKILL_DIR、SOURCE_PNG、FINAL_PNG 分别设为本技能目录、透明源图和新成品的绝对路径。
为合成保留透明源图，四周都应有透明余量。调用当前技能的合成脚本，第三个参数传 `sfx`。若输入已被裁断，重新生成完整源图。源图不支持透明时，替换提示词的透明背景要求，直接使用标准渐变底板作为参考，按主流程缩放并检查以下各项。

1. 成品为 256×256 不透明方形 PNG，保持 `assets/avatar-bg-gradient.png` 深青渐变。可见轮廓的外接框中心在 (128, 128) 附近，左右及上下余量分别对称，四边均不少于 8 px。
2. 实物先确认关键形状可辨、没有无关五官或拟人表情。
3. 同时看方图及 52、76 px 圆形预览，检查鼓槌、闪电尖、泪滴等没有缺失。圆形只用于预览。隐藏名称后检查能否一眼辨认声音。若不清楚，先简化、放大关键特征或重构紧凑轮廓，再复核。不要靠加字解释。
