# 三轮问答

## Operating Rules

- Ask one question only in each assistant turn. Do not append a second question, a checklist, or a request for future information.
- Accept a direct reply, an option number, or free text. Record values already provided without asking again.
- Use the pop sticker style and bundled gradient.
- Do not generate an image before the third answer.
- Keep every question short, in Chinese, and usable by a non-technical user.

## Question 1: Subject

Ask exactly:

```text
对象（画风已固定为多巴胺潮玩贴纸 Q 版波普 + 统一渐变底板）：
1. 真人：填名字/称呼
2. 游戏角色：填角色名 + 游戏名（可加皮肤/版本）
3. 动漫角色：填角色名 + 动漫名（可加版本）
4. 物品：填名称
5. 其他：说明是什么
6. 音效模板：填声音名称，例如鼓声、雷声、笑声
```

Recognize sound effects from free text. If a field is missing, clarify it within the same step. Use only the supplied context and authorized references.

## Question 2: Reference Image

Ask exactly:

```text
有外观参考图吗？上传后回复：
1. 有（参考外观/特征）
2. 无
```

Inspect provided references for distinctive shapes and colors. For a sound effect, identify its source or action.

## Question 3: Optional Extra Brief

For sound effects ask “补充声音特点、想突出的物件或表情、配色和需要避开的元素。没有就回‘无’。” Otherwise ask exactly:

```text
补充：声音感觉、表情、配色、服装/标志细节、不要什么。没有就回“无”。
```

Parse the answer into the character lock. If the user says `无`, use restrained defaults consistent with the locked house art style and subject. After this answer, do not ask for confirmation: generate the three files.
