ObjC.import('Cocoa');
ObjC.import('Foundation');
ObjC.import('CoreGraphics');

// A bridge call per pixel is expensive on full-resolution source PNGs.
// Read the alpha byte from CoreGraphics for standard RGBA8 layouts.
function rgbaAlpha(rep) {
  const im = rep.CGImage;
  const info = $.CGImageGetBitmapInfo(im);
  if (Number($.CGImageGetBitsPerPixel(im)) !== 32 || Number($.CGImageGetBitsPerComponent(im)) !== 8 ||
      (info !== 1 && info !== 3)) return null;
  const stride = $.CGImageGetBytesPerRow(im);
  const data = $.CGDataProviderCopyData($.CGImageGetDataProvider(im));
  const encoded = ObjC.unwrap(ObjC.castRefToObject(data).base64EncodedStringWithOptions(0));
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const table = new Uint8Array(128);
  for (let i = 0; i < 64; i++) table[alphabet.charCodeAt(i)] = i;
  // Read a single byte from its two adjacent base64 digits.
  return function(x, y) {
    const index = y * stride + 4 * x + 3;
    const offset = Math.floor(index * 4 / 3);
    const pair = (table[encoded.charCodeAt(offset)] << 6) | table[encoded.charCodeAt(offset + 1)];
    return (pair >> (4 - (index % 3) * 2)) & 255;
  };
}

function run(argv) {
  if (argv.length < 2) {
    console.log('Usage: osascript -l JavaScript compose_on_gradient.js <input-transparent.png> <output-256.png> [bust|object|sfx] [custom-bg.png]');
    return;
  }

  const inputPath = argv[0];
  const outputPath = argv[1];
  const mode = argv.length >= 3 ? argv[2] : 'bust';

  if (!['bust', 'object', 'sfx'].includes(mode)) throw new Error('Choose bust, object or sfx.');
  const isSfx = mode === 'sfx';
  const bgPath = argv.length >= 4 ? argv[3] : ObjC.unwrap($.NSFileManager.defaultManager.currentDirectoryPath) + '/assets/avatar-bg-gradient.png';

  const srcImg = $.NSImage.alloc.initWithContentsOfFile(inputPath);
  const bgImg = $.NSImage.alloc.initWithContentsOfFile(bgPath);
  if (!srcImg || !bgImg) {
    throw new Error('Failed to load input image or gradient backdrop.');
  }

  const srcTiff = srcImg.TIFFRepresentation;
  const srcRep = $.NSBitmapImageRep.imageRepWithData(srcTiff);
  const sw = srcRep.pixelsWide;
  const sh = srcRep.pixelsHigh;

  let minX = sw, minY = sh, maxX = -1, maxY = -1;
  // The row endpoints capture the farthest extent even for disconnected marks.
  const spans = [];
  const readAlpha = isSfx ? rgbaAlpha(srcRep) : null;
  for (let y = 0; y < sh; y++) {
    let first = sw, last = -1;
    for (let x = 0; x < sw; x++) {
      const alpha = readAlpha ? readAlpha(x, y) / 255 : srcRep.colorAtXY(x, y).alphaComponent;
      // Ignore near-invisible diffusion noise, including isolated alpha=1/255 specks.
      if (alpha > (isSfx ? 0.025 : 0.08)) {
        if (isSfx) {
          if (x < first) first = x;
          last = x;
        }
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    if (last >= 0) spans.push([y, first, last]);
  }

  if (isSfx && (!spans.length || minX === 0 || minY === 0 || maxX === sw - 1 || maxY === sh - 1)) {
    throw new Error('SFX requires a complete isolated silhouette with clear transparent space on all four sides. Check or regenerate the source.');
  }
  if (maxX < minX || maxY < minY) {
    throw new Error('No visible foreground.');
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;

  // Draw onto 256x256 4-channel RGBA bitmap context (required by AppKit NSGraphicsContext)
  const outSize = 256;
  const rgbaRep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, outSize, outSize, 8, 4, true, false, $.NSCalibratedRGBColorSpace, 0, 0
  );

  const ctx = $.NSGraphicsContext.graphicsContextWithBitmapImageRep(rgbaRep);
  $.NSGraphicsContext.setCurrentContext(ctx);
  ctx.imageInterpolation = $.NSImageInterpolationHigh;

  bgImg.drawInRectFromRectOperationFraction(
    $.NSMakeRect(0, 0, outSize, outSize),
    $.NSZeroRect,
    $.NSCompositingOperationCopy,
    1.0
  );

  let drawW, drawH, drawX, drawY;
  if (isSfx) {
    // Center the complete bounding box, then fit real pixel corners to the safe circle.
    const cx = minX + bw / 2, cy = minY + bh / 2;
    let radius = 0;
    for (const [y, left, right] of spans) {
      const dx = Math.max(cx - left, right + 1 - cx);
      const dy = Math.abs(y + 0.5 - cy) + 0.5;
      radius = Math.max(radius, Math.hypot(dx, dy));
    }
    const inset = Math.ceil(outSize * 0.03);
    const scale = (outSize / 2 - inset) / radius;
    drawW = bw * scale;
    drawH = bh * scale;
    drawX = (outSize - drawW) / 2;
    drawY = (outSize - drawH) / 2;
  } else if (mode === 'object') {
    const maxDim = outSize * 0.78;
    const scale = Math.min(maxDim / bw, maxDim / bh);
    drawW = bw * scale;
    drawH = bh * scale;
    drawX = (outSize - drawW) / 2.0;
    drawY = (outSize - drawH) / 2.0;
  } else {
    // Bust mode: tight top margin ~5%, exact horizontal center, bottom edge flush to y=0
    const maxH = outSize * 0.95;
    const maxW = outSize * 0.92;
    const scale = Math.min(maxH / bh, maxW / bw);
    drawW = bw * scale;
    drawH = bh * scale;
    drawX = (outSize - drawW) / 2.0;
    drawY = 0.0;
  }

  const srcRect = $.NSMakeRect(minX, sh - 1 - maxY, bw, bh);
  srcImg.drawInRectFromRectOperationFraction(
    $.NSMakeRect(drawX, drawY, drawW, drawH),
    srcRect,
    $.NSCompositingOperationSourceOver,
    1.0
  );
  ctx.flushGraphics;

  // Copy RGB channels into a 3-channel opaque bitmap (hasAlpha: no)
  const rgbRep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, outSize, outSize, 8, 3, false, false, $.NSCalibratedRGBColorSpace, outSize * 3, 24
  );
  // JXA indexed writes to bitmapData can silently produce an all-black PNG.
  let visible = false;
  for (let y = 0; y < outSize; y++) {
    for (let x = 0; x < outSize; x++) {
      const color = rgbaRep.colorAtXY(x, y);
      rgbRep.setColorAtXY(color, x, y);
      if (!visible && Math.max(color.redComponent, color.greenComponent, color.blueComponent) > 0.35) visible = true;
    }
  }
  if (!visible) throw new Error('No distinct subject visible against the gradient.');
  const pngData = rgbRep.representationUsingTypeProperties($.NSPNGFileType, $({}));
  if (!pngData.writeToFileAtomically(outputPath, true)) throw new Error('PNG write failed.');
  console.log('Composed ' + outputPath + ' (' + outSize + 'x' + outSize + ', mode=' + mode + ', hasAlpha=no)');
}
