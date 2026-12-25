import json
import re
import sys
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ROUTES = [
    "/",
    "/supplier-verification-china/",
    "/weekly-replenishment-china/",
    "/china-sourcing-agent-cost/",
    "/case-studies/ppe-certificate-check/",
    "/guides/clothing-supplier-comparison/",
    "/guides/multi-sku-reorder-management/",
    "/about/",
    "/china-sourcing-for-established-brands/",
    "/after-commission-savings-calculator/",
    "/resources/",
    "/sourcing-agent-vs-factory-direct/",
    "/privacy/",
    "/terms/",
]
FORBIDDEN = re.compile(r"\bwatch(?:es)?\b|austin|tudor|wieslaw|dulepa|pepquality|shallia|zertix|1688|alibaba|cixi|aiwen", re.I)
errors = []
reports = []
titles = {}
descriptions = {}

for route in ROUTES:
    file = DIST / ("index.html" if route == "/" else f"{route.strip('/')}/index.html")
    if not file.exists():
        errors.append(f"{route}: missing generated HTML")
        continue
    soup = BeautifulSoup(file.read_text(encoding="utf-8"), "html.parser")
    text = soup.get_text(" ", strip=True)
    if FORBIDDEN.search(text):
        errors.append(f"{route}: forbidden public term found: {FORBIDDEN.search(text).group(0)}")
    h1 = soup.find_all("h1")
    if len(h1) != 1:
        errors.append(f"{route}: expected one H1, found {len(h1)}")
    title = soup.title.get_text(strip=True) if soup.title else ""
    description_tag = soup.find("meta", attrs={"name": "description"})
    description = description_tag.get("content", "") if description_tag else ""
    canonical_tag = soup.find("link", rel="canonical")
    canonical = canonical_tag.get("href", "") if canonical_tag else ""
    expected_canonical = f"https://lumenixsourcing.com{route}"
    if canonical != expected_canonical:
        errors.append(f"{route}: canonical {canonical!r} != {expected_canonical!r}")
    if not soup.find("meta", attrs={"name": "viewport"}):
        errors.append(f"{route}: viewport missing")
    if title in titles:
        errors.append(f"{route}: duplicate title with {titles[title]}")
    if description in descriptions:
        errors.append(f"{route}: duplicate description with {descriptions[description]}")
    titles[title] = route
    descriptions[description] = route
    schemas = []
    for tag in soup.find_all("script", attrs={"type": "application/ld+json"}):
        try:
            data = json.loads(tag.get_text())
            graph = data.get("@graph", [])
            schemas.extend(item.get("@type") for item in graph if isinstance(item, dict))
        except Exception as exc:
            errors.append(f"{route}: invalid JSON-LD: {exc}")
    if "ProfessionalService" not in schemas or "BreadcrumbList" not in schemas and route != "/":
        errors.append(f"{route}: required schema missing ({schemas})")
    for image in soup.find_all("img"):
        if not image.has_attr("alt"):
            errors.append(f"{route}: image missing alt")
        src = image.get("src", "")
        if src.startswith("/") and not (DIST / src.lstrip("/")).exists():
            errors.append(f"{route}: image missing on disk {src}")
    for anchor in soup.find_all("a", href=True):
        href = anchor["href"]
        if href == "#":
            errors.append(f"{route}: placeholder link")
        if href.startswith("#") and not soup.find(id=href[1:]):
            errors.append(f"{route}: missing anchor target {href}")
    reports.append({
        "route": route,
        "words": len(text.split()),
        "title_chars": len(title),
        "description_chars": len(description),
        "h1": h1[0].get_text(" ", strip=True) if h1 else "",
        "schema": sorted(set(schemas)),
        "links": len(soup.find_all("a", href=True)),
    })

for file in list((ROOT / "src").rglob("*")) + list((ROOT / "public").rglob("*")):
    if file.is_file() and file.suffix in {".ts", ".tsx", ".css", ".txt", ".xml", ".svg"}:
        match = FORBIDDEN.search(file.read_text(encoding="utf-8"))
        if match:
            errors.append(f"source {file.relative_to(ROOT)}: forbidden term {match.group(0)!r}")

print(json.dumps({"routes": reports, "errors": errors}, indent=2))
sys.exit(1 if errors else 0)
