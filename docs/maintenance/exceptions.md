# Inclusion exceptions and saved decisions

[Manual home](../manual.md) · [Contents](../manual.md#contents)

An inclusion exception preserves a deliberate inclusion despite an inherited or automatic exclusion within its scope. For example, allow one important document inside an otherwise excluded project-cache folder. Use Resume Tracking and its preview to establish an appropriate exception without disabling the parent rule.

1. Open Settings → Untracked Items → **Exceptions**. Search, filter by Item type and All/Enabled/Disabled status, sort by Name or Location, navigate pages, and inspect Details for the target and scope.
2. Choose Enable, Disable or Remove exception where appropriate. Review the backend impact confirmation; removing or disabling an exception may allow another exclusion to reapply.
3. Check updated status/counts and the resulting active Excluded items. An exception does not make an unavailable file physically accessible.

![Review inclusion exceptions and their enabled status.](../assets/screenshots/v0.2.0/exceptions-list.png)

*Review inclusion exceptions and their enabled status.*

## Review saved manual exclusions

Open Excluded items → Filters → Status → **Saved manual exclusions** (also Disabled exclusions where needed). Use the source filter, reason, search and Details. Saved decisions may be shown even when a file is currently tracked. Existing root-level exclusions are preserved and explicitly resolvable via **Resolve source exclusion**; this is not an ordinary manual tracking action on registered roots. Review the operation preview before resolving.

When a root is forgotten, its exclusively covered content is not part of active exclusion management; if a source is re-added, verified identities and current policy determine what applies. Do not rely on forgotten organization returning.

See [Rules](rules.md), [Stop/Resume](stop-resume.md) and [Sources](../files/sources.md).

---

[Previous: Exclusion rules](rules.md) · [Next: Import and export rules](rule-transfer.md)
