# Inspect and recycle duplicate copies safely

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Duplicates allows deliberate cleanup on the Windows desktop. It protects at least one verified physical copy in each affected group.

1. Expand a group and examine each copy's actual location, size, dates, organization and favorite state. Use Details, preview, Go to containing folder or Favorite where offered to identify the copy you want to keep.
2. Select only unwanted copies using checkboxes, Ctrl/Shift selection or the scoped **Select all matching copies in this group** control. Check the selected count; paginated copies are not all automatically selected.
3. Leave at least one eligible, verified physical copy unselected. The Delete selected action is desktop-only; selections and operation limits apply (up to 60 selected copies per operation).

![Expand a group to compare physical copies and saved metadata.](../assets/screenshots/v0.2.0/duplicate-expanded-group.png)

*Expand a group to compare physical copies and saved metadata.*

![Protect a remaining verified physical copy before deleting duplicates.](../assets/screenshots/v0.2.0/duplicate-select-all-safety.png)

*Protect a remaining verified physical copy before deleting duplicates.*

## Review the deletion confirmation

The confirmation lists selected names/paths, estimated bytes and remaining count. If organization transfer is relevant, **Transfer organization metadata** offers to preserve supported associations (such as collection membership, tags, favorites, related relationships and applicable smart decisions) on a retained file. With one remaining eligible copy the destination can be automatic; with multiple remaining copies select the intended destination.

1. Review every selected copy and the proposed retained destination.
2. Decide whether to transfer organization; unchecked transfer does not merge it into the survivor. Metadata transfer is not a physical file copy or general identity merge.
3. Click **Recycle N copies** only when the listed effects are correct. Cancel if uncertain. Before acting, PFH revalidates identity/content and keeper availability; it can reject changed files, stale results or unsafe selections.
4. Read completion/errors, then check the group and retained copy; rescan when results are stale. Recycle Bin support depends on Windows/location; there is no silent permanent-delete fallback.

![Duplicate deletion confirmation requires a destination when transferring organization to one of several survivors; canceled.](../assets/screenshots/v0.2.0/duplicate-delete-transfer.png)

*Duplicate deletion confirmation requires a destination when transferring organization to one of several survivors; canceled.*

> **Warning**
>
> Identical files can be useful separate backups. Deleting removes physical copies and may affect other applications even when metadata is transferred. Back up important originals outside PFH and do not select all physical copies.

Related: [Duplicates](duplicates.md), [Normal Delete](../files/actions.md), [Metadata backup](../settings/backup.md).

---

[Previous: Duplicates](duplicates.md) · [Next: Local Network Sharing](../sharing/connect.md)
