from pathlib import Path
from PIL import Image

IMAGES = Path(__file__).resolve().parents[1] / "public" / "images"

for name in ("gallery-port", "gallery-line", "gallery-3pl"):
    source = IMAGES / f"{name}.jpg"
    with Image.open(source) as image:
        image = image.convert("RGB")
        for width in (640, 1200):
            if image.width > width:
                height = round(image.height * width / image.width)
                resized = image.resize((width, height), Image.Resampling.LANCZOS)
            else:
                resized = image.copy()
            resized.save(IMAGES / f"{name}-{width}.webp", "WEBP", quality=82, method=6)

for name in ("lumenix-reversed", "lumenix-master"):
    source = IMAGES / f"{name}.png"
    with Image.open(source) as image:
        width = 640
        height = round(image.height * width / image.width)
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        resized.save(IMAGES / f"{name}-640.webp", "WEBP", quality=90, method=6)

print("Generated responsive WebP images.")
