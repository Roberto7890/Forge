# Draws Forge's app icons (run by .github/workflows/icons.yml).
from PIL import Image, ImageDraw
import os

os.makedirs('icons', exist_ok=True)

def icon(size, pad_frac, rounded, name):
    S = size * 4
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if rounded:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * .22), fill=(242, 102, 27, 255))
    else:
        d.rectangle([0, 0, S, S], fill=(242, 102, 27, 255))
    g = S * (1 - 2 * pad_frac); x0 = (S - g) / 2; y0 = (S - g) / 2
    fl = g * .2; web = g * .24; white = (255, 255, 255, 255)
    d.rounded_rectangle([x0, y0, x0 + g, y0 + fl], radius=int(fl * .25), fill=white)
    d.rounded_rectangle([x0, y0 + g - fl, x0 + g, y0 + g], radius=int(fl * .25), fill=white)
    d.rectangle([S / 2 - web / 2, y0 + fl * .8, S / 2 + web / 2, y0 + g - fl * .8], fill=white)
    r = g * .09; cx = x0 + g * .86; cy = y0 + g * .5
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(255, 194, 26, 255))
    im.resize((size, size), Image.LANCZOS).save('icons/' + name, optimize=True)

icon(192, .2, True, 'icon-192.png')
icon(512, .2, True, 'icon-512.png')
icon(180, .2, False, 'apple-touch-icon.png')
icon(512, .3, False, 'icon-maskable-512.png')
print('Icons drawn.')
