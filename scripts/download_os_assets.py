import pathlib
import urllib.request

BASE_URL = "https://shreyasraj.com"
DEST_ROOT = pathlib.Path(r"e:\portfolio\public\sites\shreyasraj-os")

ASSETS = [
    "/favicon.svg",
    "/assets/cursor-default.svg",
    "/assets/cursor-pointer.svg",
    "/assets/raj-avatar.png",
    "/assets/raj-back.png",
    "/assets/raj-builder.png",
    "/assets/raj-fitness.webp",
    "/assets/raj-front.png",
    "/assets/raj-side.png",
    "/assets/raj-systems.webp",
    "/assets/raj-wave.png",
    "/assets/case-studies/imperium-marketing.png",
    "/assets/case-studies/investors-propmart.png",
    "/assets/case-studies/systems-map.png",
    "/assets/case-studies/uk-realty.png",
    "/assets/games/neon-drift.png",
    "/assets/games/viper-arena.png",
    "/assets/icons-v4/browser.png",
    "/assets/icons-v4/contact.png",
    "/assets/icons-v4/founder.png",
    "/assets/icons-v4/games.svg",
    "/assets/icons-v4/home.svg",
    "/assets/icons-v4/journey.png",
    "/assets/icons-v4/learn.svg",
    "/assets/icons-v4/projects.png",
    "/assets/icons-v4/proof.png",
    "/assets/icons-v4/revenue.png",
    "/assets/icons-v4/socials.png",
    "/assets/icons-v4/sos.svg",
    "/assets/icons-v4/systems.png",
    "/assets/icons-v4/voice.png",
    "/assets/music/encanto-kit.mp3",
    "/assets/music/flutuar-sped-up.mp3",
    "/assets/music/lina-colina-blueberry.mp3",
    "/assets/music/tomb-of-death-super-slowed.mp3",
    "/assets/photos/candid-laugh.jpg",
    "/assets/photos/deadpan.jpg",
    "/assets/photos/office-tree.jpg",
    "/assets/photos/tower-stare.jpg",
    "/assets/premium-apps/socials.png",
    "/assets/premium-dock/proof.png",
    "/assets/premium-dock/voices.png",
    "/assets/premium-world/data-beacon.png",
    "/assets/premium-world/data-modules.png",
    "/assets/premium-world/potted-plant.png",
    "/assets/premium-world/update-terminal.png",
    "/assets/premium-world/voice-lab.png",
    "/assets/wallpapers/cotton-candy-dawn.mp4",
    "/assets/wallpapers/anime-sky.mp4",
    "/assets/wallpapers/deep-space.mp4",
    "/assets/wallpapers/founder-window.mp4",
]

failed = []
for rel in ASSETS:
    url = BASE_URL + rel
    out_path = DEST_ROOT / rel.lstrip("/")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
            ctype = resp.headers.get("Content-Type", "")
            out_path.write_bytes(data)
            print(f"OK {resp.status} {rel} ({len(data)} bytes, {ctype})")
    except Exception as e:
        print(f"ERR {rel}: {e}")
        failed.append((rel, str(e)))

print("DONE. Failed:", len(failed))
if failed:
    for f in failed:
        print(" ", f)
