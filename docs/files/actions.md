# File and folder operations

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Choose the correct action

Open the three-dot menu or right-click the eligible file/folder. Actions depend on item type, availability, selection and desktop/LAN mode.

| Action | Effect |
|---|---|
| Quick preview | Show supported file content in PFH |
| Browse | Enter physical folder |
| Details | See metadata and organization |
| Open in Default Application | Launch a verified file externally on desktop; review confirmation |
| Show in Explorer | Reveal an eligible file or folder in Windows Explorer |
| Copy path / Copy name | Copy text, not file contents |
| Go to containing folder | Navigate to the source context where offered |
| Pin to Home | Create a shortcut to an eligible folder |
| Download (LAN) | Transfer an authorized available file to the browser device |

Ordinary folders primarily offer browsing/pin/tracking actions; do not assume all file operations apply to physical directories. Registered roots use source management. Verified excluded items have a separate restricted local workflow, including folder-operation safeguards. See [Excluded items](../maintenance/excluded.md).

![Choose an eligible file action from its context menu.](../assets/screenshots/v0.2.0/file-context-menu.png)

*Choose an eligible file action from its context menu.*

![Review confirmation before launching an external application.](../assets/screenshots/v0.2.0/open-windows-confirm.png)

*Review confirmation before launching an external application.*

## Rename a file

1. Select a single verified available file and choose **Rename**.
2. In **Rename File**, edit New name (the base name is initially selected). Preserve the extension unless you intentionally need a different one; renaming does not convert the file format.
3. Confirm. The name must be valid on Windows and not collide with another entry. Resolve a conflict rather than overwriting a different file.
4. Check the updated name and any collection membership. PFH reconciles reliably verified physical identity; organization should follow the same original.

![Edit a file name without moving it to another directory.](../assets/screenshots/v0.2.0/rename-file-dialog.png)

*Edit a file name without moving it to another directory.*

## Delete (Recycle Bin)

1. Select only unwanted available files and choose **Delete**.
2. Review **Move to Recycle Bin**, the affected count and warnings. Cancel if the path or item is wrong.
3. Confirm the recycle operation. PFH revalidates files before operating; it does not silently fall back to permanent deletion.
4. Read success or per-item failure results (a batch can be partial); choose Done and refresh the view as necessary. Saved references/organization may remain as unavailable entries. Restoring a file from the Windows Recycle Bin and rescanning may reconcile the original when identity can be verified.

![Review the selected files before moving them to the Recycle Bin.](../assets/screenshots/v0.2.0/recycle-confirmation.png)

*Review the selected files before moving them to the Recycle Bin.*

> **Warning: Physical file changes**
>
> Delete changes the physical filesystem and affects other applications that use the same file. Removing from a collection, Stop Tracking, or Forget are different operations. Recycle Bin availability depends on the location and Windows; never treat it as a guaranteed permanent backup.

See [Forget and availability](availability.md), [Sources](sources.md), [Duplicate deletion](../maintenance/duplicate-delete.md).

---

[Previous: Previews and file details](preview.md) · [Next: Manage indexed folders](sources.md)
