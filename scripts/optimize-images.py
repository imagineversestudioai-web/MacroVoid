from pathlib import Path
from PIL import Image
import io
import base64

src = Path(r"C:\arsal\public\images")
blurs: dict[str, str] = {}

for f in sorted(src.glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    im.thumbnail((1280, 1280))
    out = f.with_suffix(".webp")
    im.save(out, "WEBP", quality=72, method=4)
    tiny = im.copy()
    tiny.thumbnail((16, 16))
    buf = io.BytesIO()
    tiny.save(buf, "WEBP", quality=30, method=4)
    blurs[f"/images/{out.name}"] = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()
    print(f"{f.name:16} {f.stat().st_size/1024:6.1f}KB -> {out.name:16} {out.stat().st_size/1024:6.1f}KB  {im.size[0]}x{im.size[1]}")

lib = Path(r"C:\arsal\lib\blur.ts")
lines = ["export const blurData: Record<string, string> = {"]
for key, value in blurs.items():
    lines.append(f'  "{key}": "{value}",')
lines.append("};")
lines.append("")
lib.write_text("\n".join(lines), encoding="utf-8")
print("wrote", lib)
