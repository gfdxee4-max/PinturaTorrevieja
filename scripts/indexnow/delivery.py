"""Opt-in delivery. This module has no network side effects on import."""
import http.client
from email.utils import parsedate_to_datetime
from math import ceil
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


def vercel_get(path):
    token = os.environ.get("VERCEL_READ_TOKEN")
    require(token, "Missing Vercel read access")
    conn = http.client.HTTPSConnection("api.vercel.com", timeout=12)
    try:
        conn.request("GET", path + ("&" if "?" in path else "?") + "slug=pinturatorrevieja",
                     headers={"Authorization": "Bearer " + token})
        result = conn.getresponse()
        require(result.status == 200, "Vercel read failed")
        return json.loads(result.read())
    finally:
        conn.close()


def production(sha, get=api, read=vercel_get):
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
    # Production records alone can remain successful after a rollback.
    info = read("/v9/projects/pintura-torrevieja?rollbackInfo=true")
    project = info["id"]
    job = info["lastAliasRequest"]
    require(info["autoAssignCustomDomains"] is True and
            (job is None or (job["jobStatus"] == "succeeded" and job["type"] == "promote")),
            "Alias assignment paused or unresolved")
    require(re.fullmatch("prj_[a-zA-Z0-9]+", project), "Wrong project")
    deployment = read(f"/v7/deployments?projectId={project}&target=production&limit=1")["deployments"][0]
    require(deployment["name"] == "pintura-torrevieja"
            and deployment["target"] == "production" and deployment["readyState"] == "READY"
            and deployment["readySubstate"] == "PROMOTED"
            and info["targets"]["production"]["id"] == deployment["uid"]
            and not deployment.get("aliasError")
            and deployment["meta"]["githubCommitSha"] == sha
            and deployment["url"] == status["environment_url"].split("//")[1],
            "Latest deployment mismatch or not READY")
    alias = read("/v4/aliases/" + HOST)
    require(alias["alias"] == HOST and alias["projectId"] == project and not alias.get("deletedAt") and alias["deploymentId"] == deployment["uid"]
            and alias["deploymentId"] and not alias.get("redirect")
            and not alias.get("microfrontends") and not alias.get("redirectStatusCode"),
            "Canonical alias mismatch")
    require(get("git/ref/heads/main")["object"]["sha"] == sha, "Superseded commit")


def request(host, path, body=None):
    # Fixed HTTPS origins, no redirects and no GitHub credentials sent.
    conn = http.client.HTTPSConnection(host, timeout=15)
    try:
        conn.request("GET" if body is None else "POST", path, body,
                     {"Content-Type": "application/json; charset=utf-8"} if body else {})
        response = conn.getresponse()
        return response.status, response.read(256), response.getheader("Retry-After")
    finally:
        conn.close()


def delay(header, attempt):
    if header is None:
        return (10, 30)[attempt]
    seconds = (int(header) if re.fullmatch(r"[0-9]{1,6}", header)
               else ceil(parsedate_to_datetime(header).timestamp() - time.time()))
    require(seconds <= 60, "Retry-After exceeds budget")
    return max(seconds, 1)


def proof(key, send):
    require(re.fullmatch("[a-f0-9]{32}", key), "Invalid ownership key")
    path = "/" + key + ".txt"
    code, content, _ = send(HOST, path)
    require(code == 200 and content == key.encode(), "Public key verification failed")
    return ORIGIN + path


def deliver(previous, current, sha, key, *, check=production, send=request, sleep=time.sleep):
    require(previous is not None, "Missing checkpoint: explicit reset required")
    urls = changes(previous, current)
    old, new = pages(previous), pages(current)
    print(f"added={len(new.keys()-old.keys())} deleted={len(old.keys()-new.keys())} "
          f"changed={sum(old[u]!=new[u] for u in old.keys() & new.keys())}")
    require(len(urls) <= MAX_BATCH, "Large delta: stop and review")
    check(sha)
    if not urls:
        print("unchanged posts=0")
        return 0
    location = proof(key, send)
    body = json.dumps(dict(host=HOST, key=key, keyLocation=location, urlList=urls)).encode()
    for attempt in range(3):
        check(sha)
        try:
            code, _, retry = send("api.indexnow.org", "/indexnow", body)
        except (OSError, http.client.HTTPException):
            code, retry = 0, None
        print(f"attempt={attempt+1} status={code or 'transport_error'} urls={len(urls)}")
        if code in (200, 202):
            print("accepted" if code == 200 else "pending_verification")
            return len(urls)
        if code not in (0, 408, 429, 500, 502, 503, 504) or attempt == 2 or (
                code == 429 and retry is None):
            raise RuntimeError("Delivery failed")
        seconds = delay(retry, attempt)
        print(f"retry_seconds={seconds}")
        sleep(seconds)


def checkpoint(current, sha, key, previous, reset, *, check=production, send=request):
    require(len(pages(current)) >= 900, "Incomplete build")
    if reset:
        require(reset == "RESET " + sha and previous is None, "Reset not confirmed")
        check(sha)
        proof(key, send)
        check(sha)
        print("Explicit reset: pending delta waived, posts=0")
    else:
        deliver(previous, current, sha, key, check=check, send=send)
    return dict(current, sha=sha)


def main():
    env = os.environ
    require(env.get("INDEXNOW_ENABLED") == "true" and env.get("GITHUB_REPOSITORY") == REPO
            and env.get("GITHUB_REF") == "refs/heads/main", "Delivery disabled")
    event = env["GITHUB_EVENT_NAME"]
    data = json.loads(Path(env["GITHUB_EVENT_PATH"]).read_text())
    reset = ""
    if event == "workflow_dispatch":
        reset = data["inputs"]["confirmation"]
        require(reset and data["inputs"]["audit_id"].isdigit(), "Reset only")
        run = api("actions/runs/" + data["inputs"]["audit_id"])
        require(run["head_sha"] == env["GITHUB_SHA"], "Wrong reset SHA")
    else:
        require(event == "workflow_run", "Unsupported event")
        run = data["workflow_run"]
    require(run["head_repository"]["full_name"] == REPO and run["event"] == "push"
            and run["head_branch"] == "main" and run["conclusion"] == "success"
            and run["workflow_id"] == 434790287, "Untrusted build")
    sha = run["head_sha"]
    require(subprocess.check_output(["git", "rev-parse", "HEAD"]).decode().strip() == sha,
            "Checkout mismatch")
    current = json.loads(Path("candidate/manifest.json").read_text())
    previous = None
    if not reset:
        previous = json.loads(Path("previous/checkpoint.json").read_text())
        prior = previous["sha"]
        require(re.fullmatch("[0-9a-f]{40}", prior), "Invalid checkpoint")
        require(api(f"compare/{prior}...{sha}?per_page=1")["status"] in ("ahead", "identical"),
                "Checkpoint not ancestor")
    result = checkpoint(current, sha, env.get("INDEXNOW_KEY", ""), previous, reset)
    Path("checkpoint.json").write_text(json.dumps(result, sort_keys=True))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        raise SystemExit("Delivery aborted: " + type(exc).__name__) from None
