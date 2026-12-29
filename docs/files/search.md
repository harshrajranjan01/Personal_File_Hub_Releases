# Search and filter your library

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Find a file

1. Type a name or portion of a folder path into the header's global search and submit, or open **Search** → **Search all files**.
2. Inspect matching names and locations. Global indexed search matches stored path/category text case-insensitively; it does not search the text inside your PDF or document.
3. Narrow results using Filters and sorting. Use Go to containing folder where offered to see the original physical context.
4. Clear the search field to remove the text constraint. Back/Forward can restore an earlier query.

Section-specific search (media, Favorites, Recent Files, Needs Organization) stays within that section. Collection and indexed file picker searches match names rather than necessarily the global path. Use `#revision` to match tag names containing “revision” (case-insensitive); use the Tags filter when you need a deliberate selection.

![Search for a name across indexed locations.](../assets/screenshots/v0.2.0/search-results.png)

*Search for a name across indexed locations.*

## Filters panel

Click **Filters** to open or close the shared refinement panel. Controls vary by location. The button count and removable chips summarize active filters; remove a chip to drop that constraint or click **Clear all** to clear filter selections. Text search is a separate control. Result counts reflect matching records before pagination. No results with active filters is different from an empty library or loading error; remove a constraint or Retry where offered.

![Expanded search filters, with a verified minimum-size filter and the collection selector.](../assets/screenshots/v0.2.0/search-filter-panel.png)

*Expanded search filters, with a verified minimum-size filter and the collection selector.*

![Review and remove active filter chips, including availability.](../assets/screenshots/v0.2.0/active-filters-availability.png)

*Review and remove active filter chips, including availability.*

### Availability

Global Search defaults to Available. Select All availability to include unavailable references or isolate Available, Disconnected, Offline source, or Unavailable in connected folders where offered. Collections, Favorites and Recent Files can show saved unavailable references; their availability filter is useful when reviewing an unplugged drive. Selecting availability never establishes that content is safe to open.

![A collection retains references even when their files are unavailable.](../assets/screenshots/v0.2.0/disconnected-mixed-collection.png)

*A collection retains references even when their files are unavailable.*

### Tags and file type

Tags is a searchable multi-select; matching any selected tag can qualify. File type chooses broad categories: Folder (where supported), Photos, Videos, Music, Documents, Archives, Code, Uncategorized/Other files. Media pages restrict the options to relevant types; Documents may include Code. Other files is used for items outside the main Images, Videos, Audio, Documents and Code categories; a category is not an extension.

### Location and file format

Use Location → All folders or a specific indexed source where available. Nested physical browsing already has a location; Recent Files has its own activity scope controls. File format is a searchable list of extensions: select one or several (match any selected format), or enter a custom extension where offered. For example, Documents with PDF and DOCX formats narrows the document list.

### Size

Enter Minimum size or Maximum size, with B, KB, MB or GB (units use powers of 1024). Leave either bound blank for an open-ended range. Minimum must not exceed maximum; correct invalid or negative values before relying on the results. File size is not recursive folder size.

### Date

Choose a Date type (Date modified, Date created or Date added), then All time, Today, Last 7 days, Last 30 days or Custom range. For custom ranges enter From and To. Creation/modification reflect filesystem metadata; addition is when PFH indexed the reference. Unknown dates are not invented; a date constraint may omit them. Reverse ranges must be corrected.

### Collections in global Search

1. Expand Filters → Collections. Choose Include collections or Exclude collections.
2. Search the hierarchy and expand branches to select the desired collections; select multiple collections (up to 64 per group).
3. With multiple included collections, **Match all selected** requires membership in every selected include scope; **Match any selected** needs at least one. Include subcollections brings descendant membership into the applicable scope. Exclusion removes matches in excluded scopes.
4. Review the active chips and results. Clear specific selections to broaden the scope.

Example: find PDF notes belonging to both Semester 2 and Exam Revision, but exclude Archived Work. The original file does not have to live in a physical folder named Semester 2.

![Include and exclude collections in the Search filter panel.](../assets/screenshots/v0.2.0/collection-search-include-exclude.png)

*Include and exclude collections in the Search filter panel.*

Filters act together across the whole eligible matching dataset. Use [Sort and select](sort-select.md) to control ordering and bulk actions, [Collections](../organization/collections.md) to create membership, and [Tags](../organization/tags.md) for labeling.

---

[Previous: My Files and media libraries](browse.md) · [Next: Sort and select](sort-select.md)
