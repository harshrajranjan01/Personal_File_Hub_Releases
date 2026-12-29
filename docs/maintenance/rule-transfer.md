# Export and import exclusion rules

[Manual home](../manual.md) · [Contents](../manual.md#contents)

The Rules tab can exchange reusable **automatic rules**, not file contents or a full library backup. Use it when moving a carefully tested policy to a different library.

## Export

1. Open Settings → Untracked Items → Rules and click **Export**.
2. Choose a save location in the Windows file dialog and keep the rule package in a private location. It can contain names, paths/scopes and rule criteria.
3. Keep a full metadata backup separately; exporting rules is not an export of every inclusion exception and file relationship.

## Import

The source-mapping screen shown below was observed in the released application. Completion of the subsequent import preview and import was not independently confirmed during the documentation walkthrough.

1. Click **Import** and select a valid rules package.
2. For each required source scope, choose a corresponding indexed source in this library. Verify mapped relative/subfolder paths.
3. Click **Preview import** and inspect the proposed additions and scope/impact; correct invalid or missing mappings.
4. Choose **Import rules** to append the imported rules while preserving existing rule settings. Read the resulting state; edit/test rules before enabling or applying broad effects where necessary.

![Map the source folder used by an imported rule before choosing Preview import.](../assets/screenshots/v0.2.0/rule-import-mapping.png)

*Map the source folder used by an imported rule before choosing Preview import.*

> **Important**
>
> A real file path in a package can reveal personal folder names. Do not indiscriminately distribute exported packages. If preview fails, check the package, source mappings and scopes rather than attempting to edit the database.

See [Rules](rules.md), [Backup and restore](../settings/backup.md), [Privacy](../reference/privacy.md).

---

[Previous: Exceptions and saved decisions](exceptions.md) · [Next: Duplicates](duplicates.md)
