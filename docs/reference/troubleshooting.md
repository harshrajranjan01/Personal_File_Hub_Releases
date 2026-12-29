# Troubleshooting

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Start by noting the exact version (Settings → About), error and source state. Do not reset the library, edit migration checksums, change database permissions or delete database files to clear an error.

| Symptom | What to check and do |
|---|---|
| Could not load the library / Database unavailable | Close and restart PFH once; ensure the same Windows account and local profile storage are accessible. If it persists, report the exact error and version. Preserve database and known backups; do not reset. |
| No results | Check source connection, scan progress, active search/filter chips and Search's default Available status. Clear filters or choose correct availability. |
| Source offline / scanning failed | Check that disk/folder and access are available; see File Scanning for attention details, reconnect or rescan the intended source. |
| Available file after earlier unavailable event | Historical status may differ from current availability; inspect Details before acting. |
| Unknown size/date or missing thumbnail | Metadata may be absent or content unsupported/unavailable. Rescan accessible original if necessary; use details or external viewer. |
| PDF/video/audio/text won't preview | Confirm supported type/codec or preview limit. Use an installed application or authorized download; opening requires current safe availability. |
| Selection action disabled | Check count, mixed types, root restrictions, current availability, selected page/all-matching scope and operation limits. Clear then select only eligible records. |
| File at saved location / identity cannot be verified / original present | Rescan the correct source and inspect whether original has returned, replacement is identified or identity is ambiguous. Do not delete the replacement or bypass validation to forget an old record. |
| Tracking preview stale or invalid | Refresh preview, recheck scope and reasons. Apply only the latest accurate preview. |
| Pending verification | Follow the actual reason: reconnect a wanted source, locate original, wait for verification or rescan. A forgotten-only source should not contribute an actionable pending row. |
| No duplicate groups | Verify scan scope, types/sizes and source availability. Only distinct exact copies qualify, not similar photos or virtual memberships; rescan if stale. |
| Backup exceeds limit | Review reported actual size/limit. Desktop allows larger packages than LAN, subject to record/structure caps. Use desktop for eligible backups; keep original package and never manually trim its contents. |
| Another library operation is active | Read the blocking operation, wait for it to complete or cancel it through the UI, then retry. A persistent conflict should be reported. |
| Invalid or expired backup preview | Use an intact compatible package; import again for expiration or if policy changed, and inspect integrity. Do not force restore. |
| Restore completed but files cannot open | Roots are disconnected by design; check organization metadata before reconnecting them in Windows. |
| Browser cannot pair / access ended | Check host actively sharing, trusted common network, pending approval code and expiration. Retry or pair via current QR/link. Do not forward ports or disable protections. |
| Updater failed | Check connectivity and official release status; retry later. Verify official installer and checksum if using a manual upgrade. |

![A collection retains references even when their files are unavailable.](../assets/screenshots/v0.2.0/disconnected-mixed-collection.png)

*A collection retains references even when their files are unavailable.*

![File Scanning shows that indexed files are up to date and the last successful scan.](../assets/screenshots/v0.2.0/settings-file-scanning.png)

*File Scanning shows that indexed files are up to date and the last successful scan.*

![Pending verification for a genuinely disconnected source in the rule removal preview; canceled.](../assets/screenshots/v0.2.0/pending-conflict-preview.png)

*Pending verification for a genuinely disconnected source in the rule removal preview; canceled.*

![Revoke actually ended browser access; the current host pairing link is required to request approval again.](../assets/screenshots/v0.2.0/mobile-ended-session.png)

*Revoke actually ended browser access; the current host pairing link is required to request approval again.*

![Actual verified metadata backup preview, format 1, schema 18, including library counts; this backup contains no active tracking rules.](../assets/screenshots/v0.2.0/backup-preview.png)

*Actual verified metadata backup preview, format 1, schema 18, including library counts; this backup contains no active tracking rules.*

If a problem persists, record reproducible steps with fictional disposable files, expected/actual behavior and the exact relevant error. See [Support](support.md) and [Backup](../settings/backup.md).

---

[Previous: Keyboard and accessibility](shortcuts.md) · [Next: FAQ and glossary](faq.md)
