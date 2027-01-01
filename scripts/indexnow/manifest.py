"""Fingerprint public, canonical content from the local Next.js production build."""
import hashlib
import json
import re
import xml.etree.ElementTree as ET
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path

HOST = "www.pinturatorrevieja.com"
ORIGIN = "https://" + HOST
BUILD = Path(".next/server/app")
PUBLIC = Path("public")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def route(url):
    require(isinstance(url, str) and re.fullmatch(
        re.escape(ORIGIN) + r"/[a-z0-9-]+(?:/[a-z0-9-]+)*", url
    ), "Unexpected public URL")
    return url[len(ORIGIN) + 1:]


class Content(HTMLParser):
    # Ignore build IDs, React hydration, CSS classes and generated resource hints.
    def __init__(self):
        super().__init__()
        self.fields = []
        self.canonicals = []
        self.main = self.title = self.script = False
        self.found_main = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.found_main = self.main = True
        elif tag == "title":
            self.title = True
        elif tag in ("script", "style"):
            self.script = True
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href"))
        elif tag == "meta" and a.get("name") in ("description", "robots"):
            require("noindex" not in a.get("content", "").lower() or a["name"] != "robots",
                    "Unexpected noindex")
            self.fields.append((a["name"], a["content"]))
        elif self.main and tag == "a":
            self.fields.append(("href", a.get("href")))
        elif self.main and tag == "img":
            self.fields.append(("image", a.get("src"), a.get("alt")))

    def handle_endtag(self, tag):
        if tag == "main":
            self.main = False
        elif tag == "title":
            self.title = False
        elif tag in ("script", "style"):
            self.script = False

    def handle_data(self, data):
        if (self.main or self.title) and not self.script and data.strip():
            self.fields.append(("text", " ".join(data.split())))


@lru_cache(maxsize=512)
def image_digest(url):
    require(url.startswith(ORIGIN + "/images/") and ".." not in url, "Unsafe image")
    return hashlib.sha256((PUBLIC / url[len(ORIGIN)+1:]).read_bytes()).hexdigest()


def fingerprint(url, markup, images):
    page = Content()
    page.feed(markup)
    page.close()
    require(page.found_main and page.canonicals == [url], "Invalid canonical or main")
    payload = [url, page.fields, sorted(set(images))]
    return hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()


def build():
    pages = {}
    root = ET.parse(BUILD / "sitemap.xml.body").getroot()
    for entry in root:
        url = entry.findtext("{*}loc")
        path = BUILD / (route(url) + ".html")
        images = [(n.text, image_digest(n.text)) for n in entry.findall("{*}image/{*}loc")]
        digest = fingerprint(url, path.read_text(encoding="utf-8"), images)
        require(pages.setdefault(url, digest) == digest, "Conflicting duplicate")
    require(900 <= len(pages) <= 10000, "Check sitemap size")
    return {"version": 1, "pages": pages}


if __name__ == "__main__":
    print(json.dumps(build(), sort_keys=True))
