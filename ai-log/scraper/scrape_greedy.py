"""
Lightweight scraper used to extract verified packages, prices, FAQs,
media URLs, and cancellation terms from https://greedyadventures.com/.
"""

import html
import json
import re
import urllib.request
from pathlib import Path

URLS = [
    "https://greedyadventures.com/destinations/dubai/palm-tandem-skydive-dubai",
    "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya",
    "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving",
    "https://greedyadventures.com/destinations/nepal/tandem-skydive-pokhara-nepal",
    "https://greedyadventures.com/destinations/pattaya/a-license-course-pattaya",
    "https://greedyadventures.com/destinations/pattaya/aff-course-pattaya",
    "https://greedyadventures.com/cancellations",
    "https://greedyadventures.com/destinations/dubai",
    "https://greedyadventures.com/destinations/pattaya",
    "https://greedyadventures.com/destinations/mount-abu",
    "https://greedyadventures.com/destinations/nepal",
]


def clean(markup: str) -> str:
    markup = re.sub(r"<script[\s\S]*?</script>", " ", markup, flags=re.I)
    markup = re.sub(r"<style[\s\S]*?</style>", " ", markup, flags=re.I)
    markup = re.sub(r"<[^>]+>", "\n", markup)
    markup = html.unescape(markup)
    lines = [line.strip() for line in markup.splitlines() if line.strip()]
    return "\n".join(lines)


def main() -> None:
    results = {}
    for url in URLS:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        raw = urllib.request.urlopen(req, timeout=12).read().decode("utf-8", errors="ignore")
        imgs = sorted(
            set(
                re.findall(
                    r"https://v2studio\.greedyadventures\.com/api/public/media/[a-z0-9-]+",
                    raw,
                    re.I,
                )
            )
        )
        results[url] = {"text": clean(raw)[:6500], "media": imgs}
        print(f"OK {url.split('/')[-1]} (media: {len(imgs)})")

    out_path = Path("scraped-greedyadventures.json")
    out_path.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {out_path}")


if __name__ == "__main__":
    main()
