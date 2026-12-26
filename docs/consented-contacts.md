# Contact attribution release checks

The estimate and booking cards use their stable card IDs. The shared footer uses
`footer` for telephone clicks and the gallery uses `project_gallery`. WhatsApp
opens a draft. Customers attach their own photos and decide whether to send it.

After analytics opt-in, the handler obtains the exact path list from a static
same-origin JSON resource generated from the sitemap. No catalogue module is
bundled into the browser. The URL must match the canonical of the current route.
Incoming tracking parameters and fragments are never used as entry values.
Stored values and internal destinations must be exact catalogue members. A
failed catalogue request suppresses custom events for this document. Test this
case when interpreting drops in counts. A click before loading finishes can be
lost on full navigation.

`consented_entry_path` is the first approved tab path, distinct from the GA4
session landing page. It expires after 30 minutes since initialization or the
last tracked interaction. A document with an opener ignores inherited storage.
Without sessionStorage the value only survives within that document. Revocation
clears accessible storage and memory, invalidates pending requests and signals
other tabs. Inaccessible storage cannot be erased while blocked.

Run `node --test scripts/lead-entry.test.cjs` after `pnpm build`. Test with
external requests denied, an isolated ID and synthetic markers. Include refusal,
late consent, multiple tabs, revocation, storage failures and both project templates.

## Required before release

Verify the real tag in a separate test stream matching Enhanced Measurement.
Block every collector including beacon requests. Inspect decoded page views,
history changes, referrers, outbound clicks, form and search events. Reject
personal details, raw queries, fragments, form values, phone numbers, message
text, duplicate contact events and any collection outside consent. Local queue
tests cannot establish this. Do not equate clicks with messages or orders.
