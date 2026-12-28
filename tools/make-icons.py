#!/usr/bin/env python3
"""Сгенерировать набор иконок приложения из одной квадратной картинки.

    python3 tools/make-icons.py icon-source.png wardrobe-app

Кладёт в <app>/icons/ файлы icon-192.png, icon-512.png, apple-touch-icon.png
(и icon-maskable-512.png, если указать --maskable). Исходник должен быть квадратным,
не меньше 512x512. Нужен пакет Pillow (python3 -m pip … pillow).
"""
import argparse
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit('нет Pillow: установи пакет pillow для python3')

SIZES = {
    'icon-192.png': 192,
    'icon-512.png': 512,
    'apple-touch-icon.png': 180,
}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument('source')
    ap.add_argument('app_dir', help='например wardrobe-app')
    ap.add_argument('--maskable', action='store_true', help='добавить icon-maskable-512.png')
    ap.add_argument('--bg', default=None, help='цвет подложки для maskable, например #1b1440')
    args = ap.parse_args()

    src = Path(args.source)
    if not src.exists():
        sys.exit(f'нет файла: {src}')

    img = Image.open(src).convert('RGBA')
    if img.width != img.height:
        side = min(img.size)
        left = (img.width - side) // 2
        top = (img.height - side) // 2
        img = img.crop((left, top, left + side, top + side))

    out = Path(args.app_dir) / 'icons'
    out.mkdir(parents=True, exist_ok=True)

    for name, size in SIZES.items():
        img.resize((size, size), Image.LANCZOS).save(out / name, optimize=True)

    if args.maskable:
        bg = args.bg
        if not bg:
            px = img.convert('RGB').getpixel((4, 4))
            bg = '#%02x%02x%02x' % px
        base = Image.new('RGB', (512, 512), bg)
        inner = int(512 * 0.78)
        base.paste(img.convert('RGB').resize((inner, inner), Image.LANCZOS),
                   ((512 - inner) // 2, (512 - inner) // 2))
        base.save(out / 'icon-maskable-512.png', optimize=True)

    print('готово:', ', '.join(sorted(p.name for p in out.iterdir() if p.suffix == '.png')))


if __name__ == '__main__':
    main()
