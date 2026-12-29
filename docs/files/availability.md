# Availability, file identity and forgetting references

[Manual home](../manual.md) · [Contents](../manual.md#contents)

PFH separates a file's identity, physical availability and tracking policy. Paths are locations, not permanent identities. Two different files can have the same name or bytes, and a replacement at the original path is not automatically the same original.

| Status or situation | Meaning and next step |
|---|---|
| Available | Original identity and access currently verified; eligible content actions |
| Disconnected | Registered source deliberately disconnected; reconnect if you need the original |
| Offline source | Device/path inaccessible; restore access and verify/rescan |
| Unavailable in connected folder / Missing | Original cannot be located or verified in active source; check move/rename, then rescan |
| Original replaced / Replacement file | The old record is unavailable; a different available identity occupies the path. No automatic metadata transfer |
| Now available | Historical Recent Files event may refer to a currently restored original |
| Unverified | Tracking-specific status where identity/access could not be confirmed; investigate rather than force access |
| Untracked | Exclusion policy hides content from ordinary library; may still be physically available |
| Forgotten | No longer in active library management; normal re-index cannot recreate intentionally purged organization |

A reliably verified rename, move or in-place modification can preserve organization; moving outside indexed coverage may leave an unavailable record until the original returns. Ambiguous identities must not be merged merely by path or hash. Cross-volume copies and moves into completely unknown policy-pruned branches may require further verification or a targeted rescan; identity continuity cannot be guaranteed. Overlapping active sources protect items that another root still covers. See [Disconnect/reconnect](sources.md) and [Tracking](../maintenance/untracked.md).

![A collection retains references even when their files are unavailable.](../assets/screenshots/v0.2.0/disconnected-mixed-collection.png)

*A collection retains references even when their files are unavailable.*

![Mixed availability prevents unsafe bulk actions.](../assets/screenshots/v0.2.0/unavailable-mixed-selection.png)

*Mixed availability prevents unsafe bulk actions.*

## Forget an unavailable file or selection

Choose **Forget File** (or **Forget Selected**) in eligible unavailable views: for example a disconnected item in a collection or missing entry in Recent Files. Unlike Delete, this removes PFH references and their associated organization/history rather than the original filesystem file.

1. Verify the saved name, path and source status; rescan the relevant connected source if the original may have returned.
2. Select only genuinely unavailable references. Mixed selections containing available or ineligible records cannot be forgotten as one operation.
3. Review the Forget confirmation, item counts and warning about lost metadata. Confirm only if you no longer need that reference.
4. Check the refreshed list. If a file exists at the saved location, PFH must distinguish a verified replacement from the original or an ambiguous identity; a stale or ambiguous identity may block Forget with the affected file/reason. Rescan and inspect status before retrying.

![Forget eligible unavailable references without physically deleting files.](../assets/screenshots/v0.2.0/forget-files-confirm.png)

*Forget eligible unavailable references without physically deleting files.*

> **Warning: Permanent metadata removal**
>
> Forget removes organization associated with the forgotten record; normal re-indexing does not restore it. Original filesystem contents and independent replacement-file metadata are protected. To temporarily hide an entire source, use Disconnect. To remove a single collection membership, use Organize rather than Forget.

For recovery see [Troubleshooting](../reference/troubleshooting.md) and [Backup](../settings/backup.md).

---

[Previous: Manage indexed folders](sources.md) · [Next: Collections](../organization/collections.md)
