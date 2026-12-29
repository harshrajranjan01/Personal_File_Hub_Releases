# Privacy, security and data ownership

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Personal File Hub is local-first: it maintains file metadata and virtual organization in a SQLite database and keeps derivative thumbnails locally. The application identifier is `com.personalfilehub.desktop`; on Windows the app-specific local profile data is normally under `%LOCALAPPDATA%\com.personalfilehub.desktop`. Do not manually edit or delete database files as routine troubleshooting.

You choose indexed source folders; PFH is not a whole-computer scanner. It verifies identities and coverage before sensitive filesystem actions. Tracking exclusions protect normal views, previews/cache and LAN access, while dedicated local management can expose verified excluded entries. Independent valid source coverage is considered when roots overlap. Your original file contents remain at their actual physical locations unless you explicitly perform a physical action or another application changes them.

| User action | Consequence |
|---|---|
| Organize, tag, favorite, pin, link | Local library metadata |
| Disconnect | Temporarily remove source access; save organization |
| Forget | Permanent removal of eligible references/associated metadata, no physical deletion |
| Stop Tracking | Exclude from normal library access, preserve applicable identity and decisions |
| Rename / Recycle | Physical filesystem change, requires validation and confirmation as applicable |
| Enable Sharing | Intentional local HTTP access; approve each requested browser |
| Create Backup | Portable metadata package; not a copy of original files |

> **Important**
>
> A metadata package and screenshots can expose file names, personal paths and organizational information. Use independently backed-up originals and protect the backup destination. Do not share tokens, pairing links/codes, private paths, database files or sensitive screenshots. HTTP sharing is not encrypted; stay on a trusted private network and disable it when finished. PFH does not provide a password-protected vault or general remote internet access.

Related: [Backup](../settings/backup.md), [LAN sharing](../sharing/connect.md), [Availability](../files/availability.md), [File operations](../files/actions.md).

---

[Previous: Practical workflows](../guides/workflows.md) · [Next: Keyboard and accessibility](shortcuts.md)
