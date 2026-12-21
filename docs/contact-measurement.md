# Photo estimates and contact measurement

The gallery link reuses the project-specific WhatsApp draft. Customers attach their own photos in WhatsApp. No uploads, new vendors, automatic messages or additional Google events are introduced.

Use GA4 Traffic acquisition with **Session source / medium**, **Session default channel group** and the standard **Landing page** dimension for session attribution. Do not assign channels from the last visited page, referrer guesses or language. Check Enhanced Measurement for duplicate outbound events. Count sessions with at least one contact action separately from raw event totals.

Existing events include whatsapp_click and phone_click. source_page_path and page_language describe the current canonical page. cta_position now distinguishes project_gallery, booking and estimate. project_id is available on projects. target_city describes the page rather than the customer's address.

After consent, consented_entry_path records the first measured canonical path in this tab, without query or fragment. It expires after 30 minutes between observed page starts or tracked actions and is cleared on withdrawal. Session storage may be unavailable, copied into a new tab or cleared. With late consent earlier pages are unknown. This field cannot replace GA4 session attribution. Review the additional storage with the owner before release. If approved, register the parameter as an event-scoped custom dimension only where useful. No property settings were changed.

Validate with an isolated mock tag and external navigation blocked. Cover refusal, acceptance, reload, navigation to a project, footer phone, withdrawal and storage denial. Do not include phone numbers, outbound URLs, messages or images in event parameters. Inspect analytics consent before any production rollout.

Reconcile distinct eligible enquiries, answered calls, estimates, appointments and completed jobs separately using the workshop's approved records. Never treat a link click as a confirmed enquiry or order.
