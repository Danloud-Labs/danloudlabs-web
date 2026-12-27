#!/usr/bin/env python3
"""Converts the My Plant Simulator art into assets/apps/plantsim for /ios/myplantsimulator.

    python3 tools/plantsim_assets.py [game repo] [folder with the App Store screenshots]

The game repo defaults to ../MyPlantSimulator. The screenshots folder (optional) holds
`screenshots/iphone_6.9` (plain phones, cropped to the screen) and `screenshots-v2/iphone_6.9`
(the painted App Store cards). The app icon goes to assets/apps/plantsim-icon.webp; the 16:9
banner is rendered apart, by tools/plantsim_banner.mjs.
"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
GAME = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'MyPlantSimulator'
SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
CATALOG = GAME / 'App/MyPlantSimulator/Assets.xcassets'
OUT = ROOT / 'assets/apps/plantsim'

# Species of the "seed to bloom" stage, and the ones on the plant wall (keep in step with worker/plantsim.js).
STAGES = ['daisy', 'tulip', 'rose', 'lavender', 'orchid', 'bonsai']
WALL = ['succulent', 'daisy', 'lavender', 'monstera', 'hydrangea', 'strawberry', 'venus_flytrap', 'lotus',
        'peony', 'aloe_vera', 'hibiscus', 'sakura_bonsai', 'bird_of_paradise', 'lemon_tree', 'calathea', 'iris',
        'dahlia', 'moon_cactus', 'bluebell', 'japanese_maple', 'christmas_cactus', 'african_violet', 'olive_tree', 'snake_plant']
HERO = ['sunflower', 'rose', 'tulip', 'lavender', 'orchid', 'daisy', 'monstera', 'succulent', 'peony']
PRODUCE = ['tomato', 'carrot', 'corn', 'lettuce', 'bell_pepper', 'potato', 'wheat', 'pumpkin']
ICONS = ['water', 'food', 'fertilizer', 'sun', 'pest', 'sing', 'photo', 'timelapse', 'guide', 'bell', 'pollinate', 'coin', 'pots', 'decor']
SCREENS = ['patio', 'plant', 'window', 'winter', 'field', 'paris', 'garden', 'guide']
TIMES = ['sunrise', 'day', 'sunset', 'night']


def save(im, name, quality=84):
    path = OUT / f'{name}.webp'
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, 'WEBP', quality=quality, method=4)


def catalog(name):
    return Image.open(next((CATALOG / f'{name}.imageset').glob('*.png'))).convert('RGBA')


def fit(im, size):
    im = im.copy()
    im.thumbnail((size, size), Image.LANCZOS)
    return im


def trim(im):
    """Cuts the empty border, ignoring the faint shadow around it."""
    return im.crop(im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox())


def band(path, top, bottom):
    im = Image.open(path).convert('RGB')
    return im.crop((0, round(im.height * top), im.width, round(im.height * bottom)))


def mirrored(im):
    """The scene next to its mirror image: symmetrical, and it repeats without a seam."""
    wide = Image.new('RGB', (im.width * 2, im.height))
    wide.paste(im, (0, 0))
    wide.paste(ImageOps.mirror(im), (im.width, 0))
    return wide


def scale(im, factor):
    return im.resize((round(im.width * factor), round(im.height * factor)), Image.LANCZOS)


def brand():
    icon = Image.open(CATALOG / 'AppIcon.appiconset/icon.png').convert('RGB')
    icon.resize((256, 256), Image.LANCZOS).save(OUT.parent / 'plantsim-icon.webp', 'WEBP', quality=90, method=4)
    save(fit(trim(Image.open(GAME / 'Assets/Branding/logo_transparent.png').convert('RGBA')), 900), 'logo', 88)


def garden(time, name):
    im = band(GAME / f'Assets/BigGarden/garden_{time}.png', .248, .57)
    save(mirrored(im.crop((26, 0, im.width, im.height))), name)   # without the tips of the vines at the edge


def patio(time):
    save(band(GAME / f'Assets/Patio/patio_{time}.png', .13, .70), f'scene/patio-{time}', 80)


def stages(species):
    # One crop for the five stages, so the pot never moves.
    frames = [Image.open(GAME / f'Assets/Plants/{species}_stage{n}.png').convert('RGBA') for n in range(1, 6)]
    boxes = [f.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox() for f in frames]
    middle = frames[0].width // 2
    half = max(max(middle - b[0], b[2] - middle) for b in boxes)
    top, bottom = min(b[1] for b in boxes), max(b[3] for b in boxes)
    for n, frame in enumerate(frames, 1):
        save(fit(frame.crop((middle - half, top, middle + half, bottom)), 640), f'stages/{species}-{n}')


def hero(species):
    # Same factor for all, so every pot keeps its real size next to the others.
    # Cropped evenly from the middle, where the pot is, so the pots line up when the art is centered.
    im = Image.open(GAME / f'Assets/Plants/{species}_stage5.png').convert('RGBA')
    left, top, right, bottom = im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
    half = max(im.width // 2 - left, right - im.width // 2)
    save(scale(im.crop((im.width // 2 - half, top, im.width // 2 + half, bottom)), .5), f'hero/{species}')


def home(name):
    save(fit(trim(catalog(f'Property_{name}')), 440), f'homes/{name.replace("_", "-")}')


def screenshots(n, name):
    plain = Image.open(next((SHOTS / 'screenshots/iphone_6.9').glob(f'0{n}_*.jpg'))).convert('RGB')
    save(plain.crop((170, 598, 1150, 2726)).resize((640, 1390), Image.LANCZOS), f'screens/{name}', 82)
    card = Image.open(SHOTS / f'screenshots-v2/iphone_6.9/0{n}_1320x2868.jpg').convert('RGB')
    save(card.resize((720, 1564), Image.LANCZOS), f'cards/{name}', 82)


def main():
    homes = [f.name.removeprefix('Property_').removesuffix('.imageset') for f in CATALOG.glob('Property_*.imageset')]
    jobs = [(brand,), (garden, 'day', 'scene/garden'), (garden, 'sunset', 'scene/garden-sunset')]
    jobs += [(patio, t) for t in TIMES] + [(stages, s) for s in STAGES] + [(hero, s) for s in HERO] + [(home, h) for h in homes]
    jobs += [(lambda s: save(fit(catalog(f'Thumb_{s}'), 260), f'plants/{s}'), s) for s in WALL]
    jobs += [(lambda s: save(fit(catalog(f'Icon_produce_{s}'), 200), f'icons/{s}'), s) for s in PRODUCE]
    jobs += [(lambda s: save(fit(Image.open(GAME / f'Assets/Icons/{s}.png').convert('RGBA'), 200), f'icons/{s}'), s) for s in ICONS]
    jobs += [(lambda s: save(catalog(f'Fx_{s}'), f'icons/{s}'), s) for s in ['butterfly', 'petal', 'leaf']]
    if SHOTS:
        jobs += [(screenshots, n, name) for n, name in enumerate(SCREENS, 1)]
    with ThreadPoolExecutor(4) as pool:
        for done in [pool.submit(*job) for job in jobs]:
            done.result()


main()
