# Delivery contract

For a tool named `<工具名称>`, deliver exactly this structure:

```text
<工具名称>/
├── Color/
│   ├── Color<工具名称>1.svg
│   ├── Color<工具名称>1.png
│   ├── Color<工具名称>2.svg
│   ├── Color<工具名称>2.png
│   ├── Color<工具名称>3.svg
│   └── Color<工具名称>3.png
└── Frost/
    ├── Frost<工具名称>1.png
    ├── Frost<工具名称>2.png
    └── Frost<工具名称>3.png
```

All PNG files must be exactly 80×80 pixels with alpha and natural transparent corners.

- Color PNG: no 1px padding. Fit the complete circular baseplate to the full canvas, preserve its rim and natural antialiasing, and never crop or erase edge pixels. Edge alpha is allowed at the circle's tangency points.
- Frost PNG: retain the fully transparent outer one-pixel border on all four sides. Fit the unchanged approved baseplate and foreground inside this layout safety area before rendering; never clear, trim, or mask the final outer row to manufacture a margin.
- Color SVG: native SVG with `viewBox="0 0 40 40"`, full-canvas original baseplate from the 24-item catalogue, no safety margin. Same-number SVG and PNG must use the same approved original. The SVG baseplate group must declare its catalogued `data-template-id`; provenance and fidelity checks remain outside the delivery folder.

Do not put a README, contact sheet, prompt log, or hidden helper file inside the delivery folder. Keep template provenance and production evidence outside it.

Every number is one concept. Color SVG and PNG with the same number use the same function brief but are made by independent production paths.

## Final response

Show the finished preview image, followed by a clickable absolute local directory link labelled `打开<工具名称>文件夹`. The link must point to the actual delivery directory directly containing the Color and Frost subfolders, not its parent, a working-records directory, or a ZIP file. Confirm that both product subfolders exist before providing the link.

Use Markdown image syntax with the preview's absolute path and a normal Markdown link with the directory's absolute path. Keep the preview outside the delivery folder. Do not create or offer a ZIP by default, and do not label the directory link as a download. Create an archive only when the user explicitly requests one.
