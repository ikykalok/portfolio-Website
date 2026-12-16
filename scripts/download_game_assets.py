import pathlib
import re
import urllib.request

BASE = "https://shreyasraj.com"
DEST = pathlib.Path(r"e:\portfolio\public\sites\shreyasraj-os")

# First download core game files for viper-arena and fangs-io
CORE_FILES = [
    "/games/viper-arena/index.html",
    "/games/viper-arena/style.css",
    "/games/viper-arena/chapter.css",
    "/games/viper-arena/engine.js",
    "/games/viper-arena/maps/maps.js",
    "/games/viper-arena/sim.js",
    "/games/viper-arena/render.js",
    "/games/viper-arena/audio.js",
    "/games/viper-arena/main.js",
    "/games/viper-arena/audio/menu.mp3",
    "/games/viper-arena/audio/combat.mp3",
    "/games/viper-arena/audio/boss.mp3",
    "/games/fangs-io/index.html",
    "/games/fangs-io/css/style.css",
    "/games/fangs-io/js/game.js",
]

def fetch(rel):
    url = BASE + rel
    out = DEST / rel.lstrip("/")
    out.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = r.read()
        out.write_bytes(data)
        print(f"OK {rel} ({len(data)} bytes)")
        return data

for f in CORE_FILES:
    try:
        fetch(f)
    except Exception as e:
        print(f"ERR {f}: {e}")

# Scan viper-arena files for ./assets/ or assets/ or maps/ references
viper_dir = DEST / "games/viper-arena"
extra = set()
for p in viper_dir.rglob("*"):
    if p.is_file() and p.suffix in {".html", ".css", ".js"}:
        txt = p.read_text(encoding="utf-8", errors="ignore")
        for m in re.findall(r"""["'(](\.?/?assets/[^"')\s]+)["')]""", txt):
            clean = "/" + "games/viper-arena/" + m.lstrip("./")
            extra.add(clean)
        for m in re.findall(r"""["'(](\.?/?maps/[^"')\s]+)["')]""", txt):
            clean = "/" + "games/viper-arena/" + m.lstrip("./")
            extra.add(clean)

fangs_dir = DEST / "games/fangs-io"
for p in fangs_dir.rglob("*"):
    if p.is_file() and p.suffix in {".html", ".css", ".js"}:
        txt = p.read_text(encoding="utf-8", errors="ignore")
        for m in re.findall(r"""["'(](\.?/?assets/[^"')\s]+)["')]""", txt):
            clean = "/" + "games/fangs-io/" + m.lstrip("./")
            extra.add(clean)
        for m in re.findall(r"""from\s+["'](\./[^"']+)["']""", txt):
            rel = str((p.parent / m).relative_to(DEST)).replace("\\", "/")
            extra.add("/" + rel)

print("EXTRA GAME ASSETS:", len(extra))
for e in sorted(extra):
    try:
        fetch(e)
    except Exception as ex:
        print(f"ERR {e}: {ex}")
