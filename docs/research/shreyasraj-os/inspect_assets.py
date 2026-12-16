import pathlib
import re

raw = pathlib.Path(r"e:\portfolio\docs\research\shreyasraj-os\raw")
assets = set()
routes = set()
ext_urls = set()

for p in raw.iterdir():
    if p.is_file():
        txt = p.read_text(encoding="utf-8", errors="ignore")
        for m in re.findall(r"""["'(](\.?/assets/[^"')\s\\]+(?:\\.[^"')\s\\]*)*)""", txt):
            assets.add(m.lstrip("."))
        for m in re.findall(r"""["'](\./[a-zA-Z0-9_/-]+(?:\.[a-zA-Z0-9]+)?/?)["']""", txt):
            routes.add(m)
        for m in re.findall(r"""["'](/[a-zA-Z0-9_/-]+(?:\.[a-zA-Z0-9]+)?/?)["']""", txt):
            if not m.startswith("/assets/"):
                routes.add(m)
        for m in re.findall(r"""https?://shreyasraj\.com[^\s"')`<>\\]*""", txt):
            ext_urls.add(m)

print("ASSETS COUNT:", len(assets))
for a in sorted(assets):
    print("  ASSET:", a)
print("ROUTES COUNT:", len(routes))
for r in sorted(routes):
    print("  ROUTE:", r)
print("SHREYASRAJ URLS:", len(ext_urls))
for u in sorted(ext_urls):
    print("  URL:", u)
