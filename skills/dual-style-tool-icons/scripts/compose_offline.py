#!/usr/bin/env python3
"""Compose prepared alpha foregrounds with bundled bases; never uses a network."""
import argparse
import hashlib
import json
import math
from pathlib import Path
from PIL import Image, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent


def template(template_id):
    entries = json.loads((ROOT / 'assets/manifest.json').read_text())['templates']
    entry = next((e for e in entries if e['id'] == template_id), None)
    if entry is None:
        raise ValueError(f'Template {template_id} is not bundled. Do not connect to Figma or invent it.')
    for kind, expected in entry['hashes'].items():
        if hashlib.sha256((ROOT / entry[kind]).read_bytes()).hexdigest() != expected:
            raise ValueError(f'Bundled {kind} asset hash mismatch: {template_id}')
    return entry


def paint(size, spec):
    if spec.get('blendMode', 'NORMAL') != 'NORMAL':
        raise ValueError('Unsupported foreground blend mode; no silent substitution')
    out = Image.new('RGBA', (size, size))
    opacity = spec.get('opacity', 1)
    if spec['type'] == 'SOLID':
        c = spec['color']
        return Image.new('RGBA', out.size, tuple(round(c[k]*255) for k in ('r','g','b')) + (round(opacity*255),))
    if spec['type'] != 'GRADIENT_LINEAR':
        raise ValueError('Unsupported foreground paint')
    stops = sorted(spec['gradientStops'], key=lambda s: s['position'])
    transform = spec['gradientTransform'][0]
    px = out.load()
    for y in range(size):
        for x in range(size):
            t = transform[0]*(x+.5)/size + transform[1]*(y+.5)/size + transform[2]
            lo, hi = stops[0], stops[-1]
            if t <= lo['position']: hi = lo
            elif t >= hi['position']: lo = hi
            else:
                for a,b in zip(stops, stops[1:]):
                    if a['position'] <= t <= b['position']: lo,hi=a,b;break
            f = 0 if hi['position']==lo['position'] else (t-lo['position'])/(hi['position']-lo['position'])
            c = [lo['color'][k]*(1-f)+hi['color'][k]*f for k in ('r','g','b','a')]
            px[x,y] = tuple(round(v*255) for v in c[:3])+(round(c[3]*opacity*255),)
    return out


def painted_mask(mask, paints):
    out = Image.new('RGBA', mask.size)
    for spec in paints:
        if not spec.get('visible', True): continue
        layer = paint(mask.width, spec)
        layer.putalpha(ImageChops.multiply(layer.getchannel('A'), mask))
        out = Image.alpha_composite(out, layer)
    return out


def compose(template_id, foreground, output):
    entry = template(template_id)
    source = Image.open(foreground).convert('RGBA')
    alpha = source.getchannel('A')
    if alpha.getextrema()[0] != 0 or alpha.getextrema()[1] == 0:
        raise ValueError('Prepared foreground must have real transparent background and visible content')
    if entry['product'] == 'color':
        bg = Image.open(ROOT/entry['png']).convert('RGBA')
        if bg.size != (80,80): raise ValueError('Color base must be the bundled 80px base')
        fg = source.copy(); fg.thumbnail((50,50),Image.Resampling.LANCZOS)
        bg.alpha_composite(fg, ((80-fg.width)//2,(80-fg.height)//2))
        bg.save(output)
        return
    # Render only foreground effects locally. The original base pixels are never repainted.
    unit=8; canvas=36*unit; glyph=23*unit
    mask=alpha.resize((glyph,glyph),Image.Resampling.LANCZOS)
    rec=entry['foreground']
    fg=painted_mask(mask,rec['fills'])
    radius=max(1,round(rec['strokeWeight']*unit))
    inner=ImageChops.subtract(mask,mask.filter(ImageFilter.MinFilter(2*radius+1)))
    fg=Image.alpha_composite(fg,painted_mask(inner,rec['strokes']))
    fullalpha=Image.new('L',(canvas,canvas));fullalpha.paste(mask,(round(6.5*unit),round(6.5*unit)))
    shadows=Image.new('RGBA',(canvas,canvas))
    # Figma lists top effects first; composite from back to front.
    for effect in reversed(rec['effects']):
        if not effect.get('visible',True):continue
        if effect['type']!='DROP_SHADOW' or effect.get('spread',0)!=0 or effect.get('blendMode','NORMAL')!='NORMAL':
            raise ValueError('Unsupported effect recipe')
        blurred=fullalpha.filter(ImageFilter.GaussianBlur(effect['radius']*unit/2))
        shifted=Image.new('L',blurred.size);shifted.paste(blurred,(round(effect['offset']['x']*unit),round(effect['offset']['y']*unit)))
        if not effect.get('showShadowBehindNode',True):shifted=ImageChops.multiply(shifted,ImageChops.invert(fullalpha))
        c=effect['color'];shifted=shifted.point(lambda a:round(a*c['a']))
        layer=Image.new('RGBA',shadows.size,tuple(round(c[k]*255) for k in ('r','g','b'))+(0,));layer.putalpha(shifted)
        shadows=Image.alpha_composite(shadows,layer)
    shadows.alpha_composite(fg,(round(6.5*unit),round(6.5*unit)))
    overlay=shadows.resize((78,78),Image.Resampling.LANCZOS)
    bg=Image.open(ROOT/entry['png']).convert('RGBA').resize((78,78),Image.Resampling.LANCZOS)
    bg=Image.alpha_composite(bg,overlay)
    final=Image.new('RGBA',(80,80));final.alpha_composite(bg,(1,1));final.save(output)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('template_id');parser.add_argument('foreground',type=Path);parser.add_argument('output',type=Path)
    args=parser.parse_args();args.output.parent.mkdir(parents=True,exist_ok=True)
    compose(args.template_id,args.foreground,args.output)
    print(f'Saved {args.output}')
