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

## Production prerequisites (separate approval)

1. Verify the canonical www host and Vercel aliases, GitHub repository, Site audit workflow ID, project/team names and Vercel bot ID. The observed Production record has a false production_environment flag. The gate uses the explicit environment name, bot identity, latest deployment and status, deployment URL pattern, Vercel project commit status and main SHA. This does not prove which alias a user reaches after a manual rollback. Leave disabled if deployment metadata or alias control is uncertain.
2. Generate an independent 32-character lowercase hex IndexNow ownership key. It is public proof, never reuse any credential. Serve its exact ASCII contents at https://www.pinturatorrevieja.com/KEY.txt with HTTP 200 without redirects. A separately reviewed static public file can provide this. Confirm it externally. Store the same value as Actions secret INDEXNOW_KEY for masking. Neither the file nor the secret is provisioned here.
3. Only after approval set Actions variable INDEXNOW_ENABLED to true. The next successful push audit on main must run with the flag enabled to produce the candidate. A workflow_run job accepts only that repository's successful main push audit. No PR artifact is used. It checks Vercel independently. If Vercel is late or GitHub is unavailable, the job fails closed. Re-run the delivery workflow once the same SHA is verified and the candidate still exists. Do not manually change the branch or publish to trigger it.
4. First successful run stores the current state without submitting URLs. The immutable candidate is retained for seven days. The last successful delivery artifact holds public URLs and hashes only, retained for up to 90 days under repository policy. Actions, deployments, statuses and contents permissions are read-only. Artifact transfer uses the runner artifact service. No repository write token or external database is needed.

## Operations

One serial job per repository. Pending runs can coalesce. Each delta is relative to the last successful run. Missing/expired artifacts for a known successful run stop the job. If history itself is erased, the next run bootstraps silently with respect to IndexNow and reports initialization in Actions. Preserve history. For expiry or large legitimate changes, review the delta and plan a separately approved baseline recovery. Never fall back to sending the entire sitemap.

A single sorted list combines new, modified and removed URLs. No changes means no POST. At most 100 URLs per batch, at most three attempts (10 and 30 second waits for transient errors). No immediate retry on 429. Review the provider response and wait before another run. Only HTTP 200/202 allow the delivery artifact to advance. 202 can still mean ownership verification is pending. Neither response guarantees indexing. Timeouts or failure after acceptance but before saving state can repeat a notification. Exactly-once delivery is not guaranteed. Verify removed pages return 404/410 or the intended redirect separately.

To pause, disable INDEXNOW_ENABLED and cancel any in-flight delivery job. No scheduled submissions. Artifacts and runners consume existing GitHub allowances. No paid indexing API or changes to Vercel settings are required. See https://www.indexnow.org/documentation .
