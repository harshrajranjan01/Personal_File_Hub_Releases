# Smart collections

[Manual home](../manual.md) · [Contents](../manual.md#contents)

A smart collection fills automatically according to metadata conditions, without moving files. Unlike an exclusion rule, a smart collection only changes organization.

1. Choose Create Collection or New smart collection and type **Smart Collection**.
2. Enter its name, optional description, parent and appearance.
3. Choose **Match all conditions** (AND) for every condition to be true, or **Match any condition** (OR) for at least one.
4. Add or remove conditions (1–32). Set valid values, then save. Open the collection and review matching files.

![A draft smart collection demonstrates two AND conditions, file format and tag; not saved.](../assets/screenshots/v0.2.0/smart-rule-builder.png)

*A draft smart collection demonstrates two AND conditions, file format and tag; not saved.*

## Condition reference

| Condition | What to enter and effect |
|---|---|
| Name contains | A substring of the filename |
| Extension | File extension, e.g. pdf |
| Category | Images, Videos, Audio, Documents, Archives, Code or Other |
| Minimum bytes / Maximum bytes | Lower/upper file-size bound, in whole bytes (e.g. 1048576 for 1 MiB) |
| Created on or after / Created before | Creation date threshold |
| Modified on or after / Modified before | Modification date threshold |
| Favorite | Yes or No — whether it is marked favorite |
| Available | Yes or No — current availability criterion |
| Tag | Select a saved tag |
| Added folder | Select an indexed source |

Choose valid dates from 1 January 1970 onward. Date conditions compare stored dates; unknown metadata cannot be treated as a real date. All/any applies to the condition set, not individual collection membership. Example: choose all, Extension pdf and Tag revision to create a continuously updated reading collection; use any for PDF OR favorite to create a broader list.

## Explicit overrides

Files can display Matches rules, Always included or Excluded depending on membership. Use **Always include files** or Organize to override automatic inclusion for a specific file (even if it does not currently match). **Exclude from this collection** removes that file from this smart collection even if the conditions match. Review excluded files/overrides and choose **Restore automatic membership** to remove the explicit decision and let the conditions decide again. Editing conditions is a collection-wide operation; overrides are individual decisions.

![Review explicit smart collection membership overrides.](../assets/screenshots/v0.2.0/smart-overrides.png)

*Review explicit smart collection membership overrides.*

> **Note**
>
> A smart collection exclusion is not Stop Tracking. It does not prevent Search, previews, LAN access or membership in another collection. Use [tracking rules](../maintenance/rules.md) to exclude content from the library itself.

Related: [Assign files](assign.md), [Tags](tags.md), [Needs Organization](needs-organization.md).

---

[Previous: Organize files](assign.md) · [Next: Tags](tags.md)
