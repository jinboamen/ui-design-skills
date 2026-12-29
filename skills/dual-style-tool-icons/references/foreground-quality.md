# Generated foreground quality

Use this gate for Frost foregrounds and any independently image-generated Color foreground. It does not authorize using the new Color SVG as the PNG source.

The default fast workflow generates three neutral contours shared across both PNG treatments. Approve each contour once, then check each product's material/composition separately. Do not perform a second generation solely because the product name changes.

## Generate a usable contour

### Geometric UI construction (default)

**Filled-icon requirement:** the main object's body must be a filled area, not a hollow perimeter. Reject line-art and outlined icons even when their symmetry and edge quality are good. A clock must have a solid filled face/body with small contrasting hands; do not ask for an open dial or broad empty face. A map uses filled panels; a wrench uses a filled silhouette. Negative space serves functional detail, not replacement of the main body. Template gradient outlines are edge decoration on a filled shape.

Foregrounds must look like a consistent production UI icon set, not hand-drawn illustrations. Express cuteness through compact proportions and rounded geometry; do not use wobbly contours, arbitrary tilts, unequal paired parts, irregular gaps, or freehand curves.

- Define a construction spec before generation: final silhouette bounds, centre axis, repeated-part size, corner radius, rim/line width, and minimum negative-space gap. Use circles, concentric rounded rectangles, straight round-capped segments and controlled arcs where the object calls for them.
- At the 40px design scale, use a 0.5px placement grid, one primary line/rim width (normally 1.5–2px) and a consistent radius family; Color SVG corners remain at least 1px. Do not force curved antialiasing onto the pixel grid.
- For paired elements, use mirrored geometry with equal size and equal distance from the centre axis. A clock's bells and feet must be equal pairs; its dial must be concentric with its body; hands must meet at the dial centre. Default to upright orthographic views, not arbitrary lean or perspective.
- Three options should vary intentional construction (for example round, rounded-square and wide rounded-rectangle clock bodies), while preserving common alignment, line weight and proportions. Random deformation is not a distinct concept.
- Generate PNG foregrounds with this explicit geometry spec. Reuse approved generation results; inspect at final size and 8× for consistent curves, not merely absence of noise. Where a source was explicitly designed to be bilateral-symmetric, pixel-mask mirroring about the measured centreline can normalize the pair, provided it preserves the requested semantics and is documented. Do not mirror an asymmetric functional detail such as nonsymmetric clock hands; request symmetric hands or keep that detail on a separate layer.
- For SVGs, construct equal pairs from reused shapes/transforms and shared numeric tokens. For PNGs, never substitute the newly authored SVG as the source. If the image-generated contour still cannot meet the geometry spec after targeted correction, report that limitation; do not call a wholly hand-authored replacement image-generated.

- Define the subject, intended connected parts and meaningful holes before generation. Use one primary shape and only details that survive at the actual final size. For a chest, begin with lid, body and a simple centred clasp; straps, rivets and decorative keyholes are optional, not mandatory.
- For Frost, request only a flat, smooth filled pictogram with genuine transparency. Exclude baseplate, lighting, outline, shadows, texture, bevels, distressed edges and fine engraved lines. Template colours and effects are applied after contour approval.
- Do not start with a detailed rendered object and threshold its brightness to obtain the silhouette. Highlights, seams and dark materials turn into unintended holes and jagged edges.
- If a contrasting background is needed, use a single solid colour distinct from the foreground. Extract the background connected to the canvas boundary; preserve intended internal holes separately. Do not globally treat every dark pixel as transparent. Do not infer transparency from the viewer's black or checkerboard backdrop.

## Inspect the actual pixels

1. Inspect RGB and alpha separately. An alpha channel can still be fully opaque. Show the extracted contour against both light and dark backgrounds to detect opaque backdrops, halos and missing pieces.
2. Preview the contour at its intended size inside an 80×80 icon, then enlarge that same preview 8×. Judge recognition at actual size and edge integrity in the enlarged view. Do not reject a clean small-size result solely because a high-resolution source has subpixel roughness.
3. Reject unintended detached specks, broken seams, ragged or doubled outlines, accidental holes, asymmetric clasp/detail placement, and details that disappear or fuse when reduced. Also reject uneven circular/rounded-rectangle rims, mismatched mirrored parts, off-centre hands, inconsistent gaps and arbitrary tilts. Preserve intentional gaps and detached supporting motifs; do not remove every small component automatically.
4. If the defect is limited to extraction, correct extraction and recheck. If it is in the generated drawing, use an image-generation edit or regenerate with fewer details. Do not blur the entire icon to hide the defect, redraw the baseplate, or present a hand-drawn substitute as image-generated.
5. Make at most two targeted revisions per failing concept during one test run. Each revision must address a named defect. If it still fails, report the failed gate and retain the intermediate outside the delivery folder. Do not run identical prompts indefinitely or claim completion.

## Apply effects only after approval

For Frost, treat the approved contour as a mask for the confirmed template's gradient fill and inner outline. Apply the two recorded shadow recipes in their original order, scaling widths, offsets, blur and spread consistently from the source template size to the working size. Preserve outline opacity separately from fill opacity. Do not put shadows or highlights into the silhouette mask itself. Never apply the template effects on top of a generated material that already contains its own lighting.

For Color, preserve independent image-generation provenance; follow its own style reference and full-canvas/no-padding PNG rule. Do not import Frost materials or shadows into Color.

## Report a test accurately

Track three distinct results: generation service responded; contour passed; final product icons passed. Full success requires final dimensions, alpha/edge checks, original-template comparison for Frost, and visual review of all requested deliverables. A white mask, template export or single intermediate is not a finished product icon. Save prompt, source path, template provenance and pass/fail notes outside the delivery folder.
