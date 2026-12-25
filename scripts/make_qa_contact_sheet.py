from pathlib import Path
from tempfile import gettempdir
from PIL import Image, ImageDraw

root = Path(gettempdir())
for device in ("desktop", "mobile"):
    files = sorted(root.glob(f"lumenix-{device}-*.jpg"))
    files = [p for p in files if "full" not in p.name and "menu" not in p.name and "scaled" not in p.name and "contact" not in p.name]
    thumb_w, thumb_h, label_h = 600, 420, 36
    sheet = Image.new("RGB", (thumb_w * 2, (thumb_h + label_h) * 5), "white")
    draw = ImageDraw.Draw(sheet)
    for index, path in enumerate(files[:10]):
        image = Image.open(path).convert("RGB")
        image.thumbnail((thumb_w, thumb_h))
        x = (index % 2) * thumb_w
        y = (index // 2) * (thumb_h + label_h)
        sheet.paste(image, (x, y))
        draw.text((x + 8, y + thumb_h + 8), path.stem, fill="black")
    sheet.save(root / f"lumenix-{device}-contact.jpg", quality=82)

    full = Image.open(root / f"lumenix-{device}-home-full.jpg").convert("RGB")
    width = 800
    full = full.resize((width, round(full.height * width / full.width)), Image.Resampling.LANCZOS)
    full.save(root / f"lumenix-{device}-home-full-scaled.jpg", quality=82)

print("Created desktop and mobile QA contact sheets and scaled homepages.")
