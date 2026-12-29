# Back up and restore library organization

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## What a backup contains

A portable **.pfhbackup** is a metadata backup. It stores organization and saved references, not your physical documents, photos or music.

| Included | Not included |
|---|---|
| Indexed sources and saved file metadata/references; regular and smart collections, memberships and overrides | Original file contents or copies of physical folders |
| Tags/assignments, favorites, relationships, pins | Thumbnail cache, derived duplicate hash/scan results |
| Recorded activity and its retention setting | LAN device credentials/session records, browser or local theme preferences |
| Tracking policy, hidden records/decisions and history; duplicate ignored decisions | External software, Windows settings or unrelated personal data |

Keep independent filesystem backups. A metadata backup can contain filenames, paths and sensitive organizational choices; store it privately.

## Create a backup

1. Open Settings → **Backup & Restore**. Review Last manual backup.
2. Click **Create Backup**, choose a new save filename on Windows (existing backups are not overwritten) (or download in an eligible approved LAN browser), and finish without interrupting other library operations.
3. Check that the .pfhbackup file exists, and store another copy safely. The application verifies the package on creation; an external filesystem backup is still necessary.
4. Make a new backup before major cleanup, upgrade or restoration. Backups are manual; there is no scheduled backup setting.

![Create Backup and Import Backup controls; the screenshot is not proof of a new save.](../assets/screenshots/v0.2.0/backup-create.png)

*Create Backup and Import Backup controls; the screenshot is not proof of a new save.*

## Import and inspect

1. Click **Import Backup**; select the .pfhbackup in the file picker or authorized browser upload.
2. The preview confirms **Integrity verified**, shows its timestamp, App version, Format and Schema (v0.2.0 uses Format 1, Schema 18). Compare counts for Source Folders, Regular/Smart Collections, Indexed files, Tags, Favorites, rules, decisions and relationships where displayed. Review the tracking replacement notice if present.
3. **Dismiss** if you only intended to inspect, or if the backup is not the correct one. The staging preview expires after five minutes; import again if it expires.
4. Do not assume integrity verification means the backup contains the original file content or that it has already been restored.

![Actual verified metadata backup preview, format 1, schema 18, including library counts; this backup contains no active tracking rules.](../assets/screenshots/v0.2.0/backup-preview.png)

*Actual verified metadata backup preview, format 1, schema 18, including library counts; this backup contains no active tracking rules.*

## Restore and reconnect

> **Warning: Restore replaces organization**
>
> Restore is not a merge. It replaces current saved metadata and tracking configuration with the backup, and excludes original file data. The application creates a verified mandatory safety backup before replacement. Keep your own independent backup as well.

1. Close ongoing scans or other library operations where practical; import and inspect the chosen backup.
2. Click **Restore Backup** and read the affected organization warning. Choose **Replace Organization** only if you intend this replacement.
3. Wait for validation, mandatory safety backup and atomic restoration. If an operation conflict or restoration error is reported, read the actual reason; do not force it or reset the database. The restore mechanism validates and rolls back failed changes.
The safety copy is saved under the app-local data directory in the `restore-safety` subfolder, with a `before-restore-….pfhbackup` filename. Preserve it. The application reloads after successful restore.
4. Check collection structure, membership, tags, favorites, pins and relationships. Restored root sources are **disconnected**; saved unavailable references should be visible in organization views before physical reconnection.
5. On Windows open My Folders, Reconnect each intended source and allow identity verification. Replacement files do not automatically inherit old organization. Review unavailable entries before Forget.

![Replace your saved organization confirmation; actual restoration success is separately recorded.](../assets/screenshots/v0.2.0/backup-restore-confirm.png)

*Replace your saved organization confirmation; actual restoration success is separately recorded.*

![Manage connected and disconnected indexed sources.](../assets/screenshots/v0.2.0/settings-my-folders.png)

*Manage connected and disconnected indexed sources.*

Desktop limits: portable backup up to 1 GiB, with 32 MiB per-record/structure safeguards. LAN transfer limit is 32 MiB. A large or malicious structure may be rejected below the overall limit; inspect the reported actual limit and size, and use desktop for eligible large backups. LAN backup export rejects tracking policy/hidden records/history; remote import/restore rejects incompatible tracking state. If tracking changes after preview, import again. Existing compatible format backups are supported subject to integrity/schema checks; do not edit them manually.

Troubleshooting: for concurrent-operation conflicts, finish/cancel active work and retry; for corrupt/unsupported/oversized backup, use an intact verified version and supported environment. Keep safety backups private. See [Troubleshooting](../reference/troubleshooting.md), [LAN backup](../sharing/browser.md), [Sources](../files/sources.md).

---

[Previous: Appearance, cache and activity](appearance-storage.md) · [Next: Practical workflows](../guides/workflows.md)
