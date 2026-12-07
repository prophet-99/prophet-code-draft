"""Render VIDDS WebP posters from the documented local PNG frames."""
from pathlib import Path
from PIL import Image, ImageDraw

output = Path("public/projects/drowsiness-project")
with Image.open("/tmp/vidds-tracker-frame.png") as frame:
    poster = frame.crop((20, 169, 1800, 769)).convert("RGB")
    draw = ImageDraw.Draw(poster)
    for left, right in [(20, 250), (285, 530), (575, 820), (875, 1220), (1350, 1765)]:
        draw.rectangle((left, 190, right, 305), fill="white")
    poster.save(output / "frontend-tracker-poster.webp", "WEBP", quality=82)

with Image.open("/tmp/vidds-field-frame.png") as frame:
    frame.convert("RGB").save(output / "vidds-demo-poster.webp", "WEBP", quality=82)
