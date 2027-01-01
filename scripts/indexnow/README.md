# PaintLab IndexNow

Off by default. PRs and previews only compute local hashes and run tests. There is no live key or manual submission command in this change.

## Offline checks (Python 3.11+)

Run from the root after a production build. For the last command use another checkout with its own public files and production build.

```sh
python3 -B -m unittest discover -s scripts/indexnow -v
python3 -B scripts/indexnow/manifest.py > /tmp/paintlab-manifest.json
python3 -B scripts/indexnow/dry_run.py /path/to/previous-checkout
```

The dry run substitutes a mock transport and deployment check. No traffic is sent. The fingerprint covers the canonical URL, title, description, robots meta, main text, link destinations, image src/alt and the hashes of local sitemap images. It ignores build IDs, lastmod, styles and hydration. Schema-only, layout-only and non-sitemap image byte changes at stable URLs may be missed. Changes in shared visible text can exceed the batch limit.

## Activation runbook (separate approval required)

1. Leave INDEXNOW_ENABLED absent or false. Verify the GitHub repository, main protection, workflow ID, bot identity and Vercel team/project. Confirm the Vercel API contract with read-only access before activation. Supply an approved least-privilege VERCEL_READ_TOKEN to the delivery step only. If suitably restricted access is unavailable, keep disabled. GitHub Production success alone cannot establish domain routing.
2. In an approved private provisioning session generate a fresh independent 128-bit random value with a cryptographic generator (Python secrets.token_hex(16)). Pass directly to masked INDEXNOW_KEY and the reviewed production-only static-file provisioning step. Never print it, include it in commands, commit it, expose it to PRs, client bundles, logs or artifacts, or reuse any credential. Publish only /<value>.txt on https://www.pinturatorrevieja.com as text/plain, exactly 32 lowercase hex ASCII bytes without BOM or newline. This ownership proof and its path are inherently public, including possible access logs. Independently verify DNS/TLS and exact bytes from outside. No provisioning or settings changes in this PR.
3. Before enabling, verify no previous successful checkpoint exists for a new installation. Pause unrelated pushes. After approval set INDEXNOW_ENABLED=true. A successful main push Site audit produces an immutable candidate for seven days. Re-run the trusted current main push audit if needed. PR, preview and manual audit artifacts are ineligible. An automatic first delivery fails closed. For an existing installation with a valid checkpoint, enabling can resume delivery immediately.
4. For initial setup or approved recovery only, run **IndexNow production** manually on main. Enter the successful main push Site audit numeric run ID and the literal RESET followed by a space and the complete 40-character deployed main SHA. Verify candidate, deployment, previous checkpoint and pending delta independently before approval. This operation checks the public proof and deployment twice, intentionally waives ALL pending changes, sends zero notifications and records a fresh checkpoint. Record operator, reason, old/new SHA and run links. Verify checkpoint.json in indexnow-delivered before resuming. Never use reset as an automatic retry.
5. For a late deployment, failed build, rollback, metadata mismatch or unreadable API, stop. Check GitHub Production, Vercel READY, canonical alias and main independently. Once aligned, re-run the failed job only if the candidate is still current and no POST could have succeeded. Otherwise reconcile first. Re-run the trusted push audit for an expired candidate. Missing/expired checkpoint artifacts block delivery. Preserve workflow history and do not rerun successful deliveries. Deleted workflow history cannot be reliably detected from Actions alone. Stop if history was altered and use the explicit recovery procedure.
6. Above 100 changes, no verification or submission requests and no checkpoint advancement. Inspect both manifests offline, especially shared template churn, removals and intended redirects/404/410. Correct erroneous changes via review. For legitimate bulk changes use ordinary crawling and a separately approved reset waiving the delta. Never replay the sitemap or split automatically.
7. Disable by setting INDEXNOW_ENABLED=false and cancelling pending/running jobs. Inspect the last successful artifact and status before restarting. No scheduled submissions. Retire proof and credentials separately under approval.

## Delivery semantics and cost

A single sorted delta covers additions, edits and deletions. The latest successful main workflow checkpoint includes its SHA and is retained for up to 90 days. Missing state is fatal. Verify ancestry and current main. Require matching GitHub deployment and Vercel project status, newest production deployment READY with matching URL and SHA, and canonical alias bound to that deployment ID. The alias lookup is control-plane evidence, not proof of every edge response. Exclude split traffic and custom routing operationally. Repeat checks before each POST. There is a residual race after the final check.

Each gate uses four GitHub reads and three Vercel API reads. No production page crawl. Unchanged runs perform one gate. A changed batch normally uses two gates and one canonical proof GET, plus one IndexNow POST. With retries there are up to four gates, one proof GET and three POSTs. Reset uses two gates and one proof GET. These are modeled counts. PR tests use zero live delivery requests.

200 accepted and 202 pending verification both permit checkpoint upload, neither guarantees indexing. Inspect pending ownership separately. On transport errors, 408 or selected 5xx wait 10 then 30 seconds unless Retry-After specifies a wait of at most 60 seconds. Retry 429 only with valid Retry-After. Larger or invalid waits stop the job. Inspect 400/403/422 before retrying. Never log response bodies, proof paths or credentials. A timeout, cancelled run or failed checkpoint upload after remote acceptance can duplicate delivery. No external exactly-once guarantee. Check Actions usage and retention limits before enabling.

https://www.indexnow.org/documentation

### Manual promotion and rollback

https://vercel.com/docs/instant-rollback describes asynchronous reassignment of production aliases. A rollback can disable automatic domain assignment. Pause delivery and cancel outstanding jobs before either operation. A READY build, even one previously promoted, is insufficient. Every gate reads project rollbackInfo=true, checks lastAliasRequest, automatic assignment, the current production target, latest READY/PROMOTED build and the exact www alias. A pending, in-progress, skipped, failed or unknown job, last rollback, missing required evidence, split release or different alias blocks delivery. After a rollback keep disabled until an independently approved successful promotion restores assignment, all IDs agree, and external routing has been checked. The workflow never promotes or rolls back. Confirm response shapes against the actual project before activation (reviewed against @vercel/sdk 1.28.82).
