"""Opt-in delivery. This module has no network side effects on import."""
import http.client
import json
import os
import re
import subprocess
import time
from pathlib import Path

from manifest import HOST, ORIGIN, require, route

REPO = "gfdxee4-max/PinturaTorrevieja"
PROJECT = "https://vercel.com/pinturatorrevieja/pintura-torrevieja/"
MAX_BATCH = 100


def pages(manifest):
    require(manifest.get("version") == 1, "Unsupported baseline")
    values = manifest["pages"]
    require(isinstance(values, dict) and 0 < len(values) <= 10000, "Invalid page count")
    for url, digest in values.items():
        route(url)
        require(re.fullmatch("[a-f0-9]{64}", digest), "Invalid fingerprint")
    return values


def changes(previous, current):
    new = pages(current)
    if previous is None:
        return []
    old = pages(previous)
    return sorted(url for url in old.keys() | new.keys() if old.get(url) != new.get(url))


def api(path):
    result = subprocess.run(["gh", "api", f"repos/{REPO}/{path}"], capture_output=True,
                            timeout=25, check=True)
    return json.loads(result.stdout)


def vercel(actor):
    return actor.get("login") == "vercel[bot]" and actor.get("id") == 35613825


def production(sha, get=api):
    require(re.fullmatch("[0-9a-f]{40}", sha), "Invalid revision")
    latest = get("deployments?environment=Production&per_page=1")[0]
    require(latest["sha"] == sha and latest["environment"] == "Production"
            and vercel(latest["creator"]), "Not current Vercel Production")
    status = get(f"deployments/{latest['id']}/statuses?per_page=1")[0]
    require(vercel(status["creator"]) and status["environment"] == "Production"
            and status["state"] == "success" and re.fullmatch(
                r"https://pintura-torrevieja-[a-z0-9]+-pinturatorrevieja\.vercel\.app",
                status["environment_url"]), "Production not ready")
    combined = get(f"commits/{sha}/status")
    require(any(s["context"] == "Vercel" and s["state"] == "success"
                and s["target_url"].startswith(PROJECT) for s in combined["statuses"]),
            "Wrong Vercel project or status")
    require(get("git/ref/heads/main")["object"]["sha"] == sha, "Superseded commit")


def request(host, path, body=None):
    # Fixed HTTPS origins, no redirects and no GitHub credentials sent.
    conn = http.client.HTTPSConnection(host, timeout=15)
    try:
        conn.request("GET" if body is None else "POST", path, body,
                     {"Content-Type": "application/json; charset=utf-8"} if body else {})
        response = conn.getresponse()
        return response.status, response.read(256)
    finally:
        conn.close()


def deliver(previous, current, sha, key, *, check=production, send=request, sleep=time.sleep):
    urls = changes(previous, current)
    require(len(urls) <= MAX_BATCH, "Large delta: review before continuing")
    check(sha)
    if not urls:
        return 0
    require(re.fullmatch("[a-f0-9]{32}", key), "Invalid ownership key")
    path = "/" + key + ".txt"
    code, content = send(HOST, path)
    require(code == 200 and content in (key.encode(), key.encode()+b"\n"),
            "Public key verification failed")
    body = json.dumps(dict(host=HOST, key=key, keyLocation=ORIGIN+path, urlList=urls)).encode()
    for attempt in range(3):
        check(sha)
        try:
            code, _ = send("api.indexnow.org", "/indexnow", body)
        except (OSError, http.client.HTTPException):
            code = 503
        if code in (200, 202):
            return len(urls)
        if code not in (408, 500, 502, 503, 504) or attempt == 2:
            raise RuntimeError(f"Delivery not accepted ({code})")
        sleep((10, 30)[attempt])


def main():
    env = os.environ
    require(env.get("INDEXNOW_ENABLED") == "true" and env.get("GITHUB_REPOSITORY") == REPO
            and env.get("GITHUB_EVENT_NAME") == "workflow_run", "Delivery disabled")
    run = json.loads(Path(env["GITHUB_EVENT_PATH"]).read_text())["workflow_run"]
    require(run["head_repository"]["full_name"] == REPO and run["event"] == "push"
            and run["head_branch"] == "main" and run["conclusion"] == "success"
            and run["workflow_id"] == 434790287, "Untrusted build")
    sha = run["head_sha"]
    require(subprocess.check_output(["git", "rev-parse", "HEAD"]).decode().strip() == sha,
            "Checkout mismatch")
    current = json.loads(Path("candidate/manifest.json").read_text())
    previous = None
    if env.get("PREVIOUS_RUN"):
        previous = json.loads(Path("previous/manifest.json").read_text())
    require(len(pages(current)) >= 900, "Incomplete build")
    count = deliver(previous, current, sha, env.get("INDEXNOW_KEY", ""))
    print("Baseline initialized without submission" if previous is None else f"Accepted URLs: {count}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        # Never output request paths, tokens, response bodies or page lists.
        raise SystemExit(str(exc) if type(exc) in (ValueError, RuntimeError) else "Delivery aborted") from None
