# Find exact duplicates

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Duplicates finds distinct physical files whose complete contents match. It uses size grouping, partial hashing and full-content verification with persistent hash caching; it is not similar-photo, AI or whole-computer scanning. Virtual membership in multiple collections and multiple links to the same physical identity are not independent copies.

1. Open **Duplicates** → **Find duplicates** (or Scan options).
2. For Scan scope select All indexed folders or Selected source folders, then choose the desired sources. Only eligible available tracked files are candidates. File filters narrow File type and minimum/maximum size.
3. Click **Start scan**. Scan progress reports processing stages; Cancel scan requests cancellation. Previous results remain if a scan is canceled.
4. Use **Scan again** or Scan options after library changes or a stale result notification. A refreshed scan is necessary before relying on old results for cleanup.

![Choose indexed source folders and filters for a duplicate scan.](../assets/screenshots/v0.2.0/duplicate-scan-options.png)

*Choose indexed source folders and filters for a duplicate scan.*

## Review groups

The Duplicates tab shows group count, matching files and estimated recoverable storage (not a guaranteed free-space saving). Ignored Groups shows ignored group/copy counts. Expand a group on its arrow, separately from selecting individual copies. Review representative filename/icon and locations. Search finds matching names/locations even inside collapsed groups. Result Filters: File type, Source folder and Size; these refine displayed results, not scan configuration. Sort groups by Name, File Size, Number of Copies, Recoverable Space, Date Created, Date Modified or Date Added with direction. Choose list/grid for copies. Navigate groups in pages of 30 and eligible copies in pages of up to 60.

![Review exact duplicate groups and estimated recoverable storage.](../assets/screenshots/v0.2.0/duplicate-groups.png)

*Review exact duplicate groups and estimated recoverable storage.*

![Expand a group to compare physical copies and saved metadata.](../assets/screenshots/v0.2.0/duplicate-expanded-group.png)

*Expand a group to compare physical copies and saved metadata.*

## Ignore or restore a group

If duplicate copies are intentional (e.g. independent backup copies), choose **Ignore group** from the group's three-dot menu. This is a grouping decision, not deletion or Stop Tracking; the files remain in the ordinary library. Open **Ignored Groups** and choose **Restore group** to review it again. Saved ignored decisions persist, but new matching physical copies can become reviewable rather than being ignored merely because they share content.

![Review ignored groups and restore groups for review.](../assets/screenshots/v0.2.0/duplicate-ignored-groups.png)

*Review ignored groups and restore groups for review.*

> **Tip**
>
> Review locations and organization, especially across different drives. A matching hash is not a reason to remove a deliberate independent copy. See [Safe duplicate deletion](duplicate-delete.md) before selecting anything to recycle.

---

[Previous: Import and export rules](rule-transfer.md) · [Next: Safe duplicate deletion](duplicate-delete.md)
