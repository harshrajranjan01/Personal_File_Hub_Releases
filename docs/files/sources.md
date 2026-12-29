# Indexed sources and file scanning

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Manage My Folders

Open Settings → **My Folders** (also reachable from My Files and Home). Connected and disconnected sources are grouped. See source name/path, status, file counts and scan details. Add Folder registers a location. Use Browse, Rescan, Details/Info, Pin to Home, Disconnect, Reconnect or Forget as available for the particular state. A registered root is a source, not an ordinary subfolder to manually Stop Tracking.

![Manage connected and disconnected indexed sources.](../assets/screenshots/v0.2.0/settings-my-folders.png)

*Manage connected and disconnected indexed sources.*

## Index, monitor and rescan

1. Add a folder or choose **Rescan** for an accessible registered source.
2. Read the scanning/queued progress; Cancel requests stopping, and a stopped scan can be run again. Check Completed or an error/attention state rather than assuming that all files have been examined.
3. Settings → **File Scanning** shows scan status, last successful scan and attention/error information. **Manage Folders** returns to sources.
4. PFH watches connected indexed folders for changes; if a change was missed, perform a targeted rescan and check the results. Disconnected/offline roots cannot be scanned as if connected.

![File Scanning shows that indexed files are up to date and the last successful scan.](../assets/screenshots/v0.2.0/settings-file-scanning.png)

*File Scanning shows that indexed files are up to date and the last successful scan.*

## Disconnect versus reconnect

To temporarily stop managing a source (e.g. an external drive):

1. Find it under Connected and choose **Disconnect**.
2. Read the Disconnect Folder confirmation. Saved collection memberships, tags, favorites, relationships, activity and pins remain; physical access is disabled for items without other valid coverage.
3. When the source is accessible again choose **Reconnect**. Select/confirm the appropriate original source when prompted and allow verification/indexing to finish.
4. Check original identities and statuses; files covered by another connected source may have stayed available. Replacement files need their own references instead of the original's organization.

An offline device can cause temporary unavailability without a deliberate disconnect. After restoring metadata from a backup, sources start disconnected and require local reconnection.

![Disconnect a source while keeping saved organization.](../assets/screenshots/v0.2.0/disconnect-confirm.png)

*Disconnect a source while keeping saved organization.*

## Forget a folder permanently from the library

1. Disconnect the registered source if it is still connected.
2. In the disconnected source list, choose **Forget** and inspect the Forget Folder confirmation.
3. Confirm only if you intend to permanently remove the source and metadata belonging exclusively to its files. This includes file memberships, individual tag assignments, favorites, relationships, recent references and applicable pins; shared collection/tag definitions and records covered by other valid sources are protected.
4. Re-adding the same location later indexes it under current policy; do not expect the forgotten organization to return.

![Review the metadata consequences before forgetting a source.](../assets/screenshots/v0.2.0/forget-folder-confirm.png)

*Review the metadata consequences before forgetting a source.*

> **Warning**
>
> Forget never deletes original filesystem files. It is nevertheless a permanent library metadata operation. Make a [backup](../settings/backup.md) before forgetting. It is not a substitute for Disconnect if you plan to resume management later.

Related: [Availability](availability.md), [Untracked Items](../maintenance/untracked.md), [Privacy](../reference/privacy.md).

---

[Previous: File operations](actions.md) · [Next: Availability and identity](availability.md)
