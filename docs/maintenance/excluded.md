# Review excluded files and folders

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Find an excluded item

Open Settings → Untracked Items → **Excluded items**. Choose Tree to see hierarchy, Grid for cards or List for compact rows. Expand folders or search for names/locations; filtered tree results may be displayed as a flat match list. Use Filters: Item type (All items, Files, Folders), Source folder, Exclusion reason and Status, and the sort/direction controls. Sort options include Name, File Type, Size, Date Created, Date Modified, Date Added and Location where offered. Page through results and inspect counts.

| Reason | Meaning |
|---|---|
| Manual exclusion | A saved individual decision applies |
| Parent folder exclusion | Descendant covered by an excluded ancestor |
| Exclusion rule | Automatic policy matches |
| Outside indexed folders | No current eligible indexed coverage |

| Status filter | Meaning |
|---|---|
| All statuses / Active exclusions | Review all applicable or currently excluded items |
| Pending verification | Restoration requires identity/access checks |
| Disabled exclusions | Saved exclusions not currently enabled |
| Saved manual exclusions | Review decisions even if the item is now tracked |

Use individual or scoped Select all controls in the tree, Ctrl/Shift selection or the toolbar. Check whether extra pages/collapsed descendants are selected before applying an action. Expand and select are distinct.

![Expand an excluded folder to inspect descendants and reasons.](../assets/screenshots/v0.2.0/excluded-tree.png)

*Expand an excluded folder to inspect descendants and reasons.*

![Filter excluded items by exclusion rule.](../assets/screenshots/v0.2.0/excluded-flat-filters.png)

*Filter excluded items by exclusion rule.*

## Browse source folders

Click **Browse source folders** to navigate a source hierarchy, including known physical items hidden by exclusion. Expand branches, load more where shown, inspect eligibility and choose the intended folder/item, then use the applicable Resume or Resolve action; Done closes browsing. This is not unrestricted whole-PC browsing.

![Browse source hierarchies to review eligible excluded content.](../assets/screenshots/v0.2.0/browse-source-exclusions.png)

*Browse source hierarchies to review eligible excluded content.*

## Details and verification

The dedicated excluded-item Details instructions are based on the released implementation; the documentation walkthrough did not independently open that dialog. The rule-removal preview below illustrates pending verification.

Choose **Details** (Alt+Enter). Inspect winning/effective exclusion reason, all applicable reasons and their scope, location, source status, saved decision, availability, known dates/size, relevant descendant counts and verification guidance. Copy path helps locate an item locally. Available, Missing, Disconnected and Unverified are separate from exclusion status. If a restoration is pending, use the specific next step: reconnect a disconnected source, locate a missing original or rescan to verify identity. A forgotten-only source is not an actionable pending item.

![Pending verification for a genuinely disconnected source in the rule removal preview; canceled.](../assets/screenshots/v0.2.0/pending-conflict-preview.png)

*Pending verification for a genuinely disconnected source in the rule removal preview; canceled.*

## Restricted local operations

For a verified available excluded item, menu actions can include Open in Default Application, Browse (folder), Show in Explorer, Copy name/path, Details, Rename, Move to Recycle Bin and Resume tracking. Double-click opens/browses where applicable. View exclusion rule takes you to the applicable rule. Existing exclusions on registered sources use Resolve source exclusion. For genuinely unavailable references, use eligible Forget File/Forget Selected after reviewing the metadata warning. Do not assume physical access for missing/disconnected/unverified rows.

1. For Rename, review the same name validation and conflicts as normal file operations. A verified item-based decision follows the original; path/rule conditions can change after a rename.
2. For recycling files/folders, inspect the authoritative affected-item preview/confirmation. Folder operations protect tracked descendants and deliberate inclusion exceptions; blocked or unverifiable items cannot be forced through.
3. Check the refreshed result. These local operations do not automatically resume tracking or create ordinary Recent Files opening activity; normal previews, search and LAN remain restricted.

![Choose a verified excluded item's restricted local operation.](../assets/screenshots/v0.2.0/excluded-local-menu.png)

*Choose a verified excluded item's restricted local operation.*

![Review the impact and safety restrictions before an excluded-folder operation.](../assets/screenshots/v0.2.0/excluded-folder-operation.png)

*Review the impact and safety restrictions before an excluded-folder operation.*

See [Stop/Resume](stop-resume.md), [File operations](../files/actions.md) and [Availability](../files/availability.md).

---

[Previous: Untracked Items overview](untracked.md) · [Next: Stop and Resume Tracking](stop-resume.md)
