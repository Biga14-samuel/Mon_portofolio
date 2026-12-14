"""CISA Known Exploited Vulnerabilities feed — cache & parsing logic."""

import logging
import threading
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone

import requests
from fastapi import HTTPException, status

logger = logging.getLogger("uvicorn.error")

_CISA_URL = (
    "https://www.cisa.gov/sites/default/files/feeds/"
    "known_exploited_vulnerabilities.json"
)
_TRANSLATE_URL = "https://translate.googleapis.com/translate_a/single"
_MYMEMORY_URL = "https://api.mymemory.translated.net/get"
_CACHE_TTL = 120  # seconds
_FR_CACHE: dict[str, str] = {}


def _translate_to_french(cve_id: str, text: str) -> str:
    """Translate a short CVE description from English to French with fallback."""
    if not text:
        return ""
    if cve_id and cve_id in _FR_CACHE:
        return _FR_CACHE[cve_id]

    translated = ""
    try:
        resp = requests.get(
            _TRANSLATE_URL,
            params={"client": "gtx", "sl": "en", "tl": "fr", "dt": "t", "q": text},
            timeout=3,
        )
        resp.raise_for_status()
        segments = resp.json()[0]
        translated = "".join(seg[0] for seg in segments if seg and seg[0]).strip()
    except Exception as exc:
        logger.warning("Google translate fallback for %s: %s", cve_id, exc)

    if not translated or translated == text:
        try:
            resp = requests.get(
                _MYMEMORY_URL,
                params={"q": text[:500], "langpair": "en|fr"},
                timeout=3,
            )
            resp.raise_for_status()
            mm_text = resp.json().get("responseData", {}).get("translatedText", "").strip()
            if mm_text and mm_text.upper() != "NO QUERY SPECIFIED":
                translated = mm_text
        except Exception as exc:
            logger.warning("MyMemory translate fallback for %s: %s", cve_id, exc)

    if translated and translated != text and cve_id:
        _FR_CACHE[cve_id] = translated
    return translated or text


def _parse_cisa_feed(data: dict, url: str, now: float) -> dict:
    vulnerabilities = (
        data.get("vulnerabilities", []) if isinstance(data, dict) else []
    )
    vulnerabilities = sorted(
        [v for v in vulnerabilities if isinstance(v, dict)],
        key=lambda v: (v.get("dateAdded") or "", v.get("cveID") or ""),
        reverse=True,
    )
    top_vulns = vulnerabilities[:12]
    missing = [v for v in top_vulns if v.get("cveID") and v.get("cveID") not in _FR_CACHE]
    if missing:
        def _bg_translate(vulns: list[dict]) -> None:
            with ThreadPoolExecutor(max_workers=4) as pool:
                list(pool.map(lambda v: _translate_to_french(v.get("cveID", ""), v.get("shortDescription", "")), vulns))

        threading.Thread(target=_bg_translate, args=(missing,), daemon=True).start()

    items = [
        {
            "cveID": vuln.get("cveID", ""),
            "vendorProject": vuln.get("vendorProject", ""),
            "product": vuln.get("product", ""),
            "vulnerabilityName": vuln.get("vulnerabilityName", ""),
            "dateAdded": vuln.get("dateAdded", ""),
            "shortDescription": vuln.get("shortDescription", ""),
            "shortDescriptionFr": _FR_CACHE.get(vuln.get("cveID", ""), ""),
            "requiredAction": vuln.get("requiredAction", ""),
            "dueDate": vuln.get("dueDate", ""),
        }
        for vuln in top_vulns
    ]
    return {
        "catalogVersion": data.get("catalogVersion", ""),
        "dateReleased": data.get("dateReleased", ""),
        "count": data.get("count", len(vulnerabilities)),
        "sourceUrl": url,
        "items": items,
        "updatedAt": now,
        "stale": False,
    }


def get_veille_payload(app_state: object, limit: int = 8) -> dict:
    """Return CISA KEV feed, using in-memory cache when fresh."""
    limit = max(1, min(limit, 12))
    now = datetime.now(timezone.utc).timestamp()

    cached = getattr(app_state, "veille_cache", None)
    if cached and now < cached.get("expires_at", 0):
        result = dict(cached["payload"])
        result["items"] = result.get("items", [])[:limit]
        return result

    try:
        response = requests.get(
            _CISA_URL,
            timeout=20,
            headers={"Accept": "application/json"},
        )
        response.raise_for_status()
        payload = _parse_cisa_feed(response.json(), _CISA_URL, now)
        app_state.veille_cache = {
            "payload": payload,
            "expires_at": now + _CACHE_TTL,
        }
        result = dict(payload)
        result["items"] = payload["items"][:limit]
        return result
    except Exception as exc:
        logger.exception("Échec de récupération de la veille CISA: %s", exc)
        cached = getattr(app_state, "veille_cache", None)
        if cached:
            stale = dict(cached["payload"])
            stale["items"] = stale.get("items", [])[:limit]
            stale["stale"] = True
            return stale
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=(
                "Impossible de récupérer la veille automatique pour le moment."
            ),
        ) from exc
