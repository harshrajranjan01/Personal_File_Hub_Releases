# Sorting, views and selection

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Sort results

Use the Sort selector and ascending/descending button. List column headers also provide sorting where supported.

| Option | What it orders |
|---|---|
| Name | File or folder name |
| File Type | File category/type (folders by name in physical Browse) |
| Size | File bytes (not recursive folder contents) |
| Date Created | Filesystem creation time, when known |
| Date Modified | Filesystem modification time |
| Date Added | Library indexing/addition time |
| Last Opened | Recorded opening activity, where known |
| Activity Date | Recent Files event time (Recent only) |

In My Files → Browse, folders are always first, even descending. Folder Name is used when sorting by Name, File Type, Size, Date Added or Last Opened; folders sort by their own creation or modification date for those two date options. Files use the selected option. Unavailable timestamps are not fabricated. Other pages can offer meaningful alternatives (e.g. duplicate group recoverable space, collection Direct Files). Sorting precedes pagination. Preferences persist where supported.

![Compare file metadata in folders-first list view.](../assets/screenshots/v0.2.0/my-files-list.png)

*Compare file metadata in folders-first list view.*

![Sort results and select a subset of the visible page.](../assets/screenshots/v0.2.0/sort-and-select-list.png)

*Sort results and select a subset of the visible page.*

## Views and pages

Select Grid or List without changing the result set. Normal file browsers show up to 60 records per page; Previous/Next change page, and counts summarize results. Some special views have different page sizes or expandable content. Use breadcrumbs/navigation rather than treating a page as a folder.

![Browse a physical folder in grid view.](../assets/screenshots/v0.2.0/my-files-grid.png)

*Browse a physical folder in grid view.*

## Select files deliberately

| Action | Result |
|---|---|
| Click or checkbox | Make/toggle selection according to current mode |
| Ctrl+Click | Toggle an additional item |
| Shift+Click | Select a contiguous range from the anchor |
| Header checkbox or grid Select all on this page | Select the visible page; mixed mark indicates partial selection |
| Ctrl+A in the file browser | Select current page, not the entire disk |
| Select all matching results (when offered) | Explicitly extend to matching results across pages |
| Clear selection / Escape as applicable | Clear current selection |

For cross-page selection, first apply the intended search, folder and filters, then select the page and use the explicit all-matching action. Wait for selection progress or cancel the expansion. Check the selected count and any off-page/collapsed-item warning. In Search and other browsers that include folders, the matching selection counts both eligible folders and files, not just file records. For example, 119 files and 44 folders produce 163 selected items; the off-page count is 103 when the first page holds 60 items. A large mixed selection may offer Stop Tracking but disable file-only operations. Sorting or changing view preserves selection where safe; navigation, new filters or availability changes may clear or constrain it. Never assume hidden items are selected.

![Select all matching results across pages; the selected count reflects matching file and folder rows.](../assets/screenshots/v0.2.0/cross-page-selection.png)

*Select all matching results across pages; the selected count reflects matching file and folder rows.*

## Selection toolbar

Review the count before choosing an operation. **Organize** edits eligible virtual membership; **Rename** is a single eligible file action; **Delete** requires verified physical availability; **Forget** requires eligible unavailable records; **Stop Tracking** is restricted to eligible files/subfolders. More can expose Quick preview, Browse or Details for an appropriate single item. Ineligible mixed selections disable actions or disclose skipped registered roots before preview. Physical operations allow up to 60 targets per operation; tracking previews accept up to 1,000 known items. Other limits may depend on context. A large selection is not permission to bypass confirmation or backend checks.

Example: in Documents filter PDF, select three results, Organize and assign them to “Reading list”; for physical cleanup, separately review all selected paths and availability.

![Mixed availability prevents unsafe bulk actions.](../assets/screenshots/v0.2.0/unavailable-mixed-selection.png)

*Mixed availability prevents unsafe bulk actions.*

See [File operations](actions.md), [Assign files](../organization/assign.md), [Shortcuts](../reference/shortcuts.md).

---

[Previous: Search and filters](search.md) · [Next: Previews and file details](preview.md)
