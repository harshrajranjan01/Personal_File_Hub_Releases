# Stop Tracking and Resume Tracking

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Exclude a file or ordinary folder

Use Stop Tracking for content you don't want in the indexed library, not for deleting it or disconnecting a registered source.

1. Select an ordinary file or subfolder in My Files or another eligible view, then choose **Stop Tracking**.
2. For folders decide whether to check **Include subfolders and their contents**. With it checked, recursive exclusions cover present and future descendants; without it, the decision is folder-only, not independent blanket exclusion of all descendants. File exclusions are item-based; there is no separate manual “Exclude this location” choice in this version.
3. Review current impact, including affected paths, counts and any other reasons. A registered source is not eligible for direct manual Stop Tracking. A mixed selection identifies ineligible roots rather than silently excluding them; verify the preview's actual scope.
4. Apply, or Cancel. The selected content qualifying under the policy disappears from ordinary management and appears in Excluded items with effective reasons. Organization information is retained according to identity and tracking rules.

![Recursive Stop Tracking preview with affected items and the folder scope choice; canceled.](../assets/screenshots/v0.2.0/stop-tracking-scope.png)

*Recursive Stop Tracking preview with affected items and the folder scope choice; canceled.*

Example: stop tracking a project’s Temporary Files folder recursively. New exports created inside it are discovered as excluded descendants; they stay out of normal results. Path-based rules are appropriate when the location, rather than the original identity, should remain excluded even after replacement.

## Restore tracking without disabling whole rules

1. Open Excluded items and select the desired verified item(s) or folder(s); choose **Resume tracking**. For a legacy root exclusion use **Resolve source exclusion**.
2. Choose a meaningful folder scope where offered and inspect the proposed resolution.
3. A direct item exclusion is removed; an inherited parent or rule-based exclusion requires an appropriately scoped inclusion exception. Multiple applicable causes are reconciled in the preview; the operation does not disable whole automatic rules or resume unrelated files. Removing an old recursive folder decision restores only descendants that qualify under the resulting policy. Legacy path decisions are disclosed when affected.
4. Apply the preview. Successful restoration removes the active exclusion and returns the original to normal views. If another reason still applies, read it instead of assuming restoration succeeded.

![Resume Tracking preview for an inherited exclusion, with a proposed scoped inclusion exception.](../assets/screenshots/v0.2.0/resume-with-exception.png)

*Resume Tracking preview for an inherited exclusion, with a proposed scoped inclusion exception.*

## Read an impact preview before applying

**What will change** summarizes Items to exclude/restore, Pending verification, Still excluded and Matching rules as applicable. Expand affected-item rows to distinguish identical names by location and examine counts, reasons and example paths. A preview is not permission to change unidentified items.

- Source disconnected: reconnect to verify the original when you intend to restore it.
- File not found or identity uncertain: locate the original, then rescan; a same-name replacement is not automatically the original.
- Verification underway: wait for the verified result.
- Still excluded: check the winning rule, parent or other saved decision.

If the preview is stale or fails, use **Refresh preview** and review the new effects before confirming. Pending items should clear after successful verification. Saved decisions and history can survive even when no active exclusion applies.

![Pending verification for a genuinely disconnected source in the rule removal preview; canceled.](../assets/screenshots/v0.2.0/pending-conflict-preview.png)

*Pending verification for a genuinely disconnected source in the rule removal preview; canceled.*

> **Warning**
>
> Stop/Resume changes tracking only. It is not Delete, Forget, or a way to restore physically removed originals. Use [rules](rules.md) for reusable location/metadata policies and [exceptions](exceptions.md) to review deliberate inclusions.

---

[Previous: Excluded items and local actions](excluded.md) · [Next: Exclusion rules](rules.md)
