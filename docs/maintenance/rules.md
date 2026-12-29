# Automatic exclusion rules

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Use rules when a repeatable policy should exclude matching files or folders (including future replacements at a configured location). Open Settings → Untracked Items → **Rules**. Search rule names, choose All rules, Active rules or Disabled rules, expand Conditions to review a rule, and use its On/Off switch. **Edit or test rule** changes or tests it; **Duplicate rule** creates a disabled copy to adapt safely; **Remove rule** previews the impact before removal. New rule opens the editor. Disabling/removing a rule can restore matches only if no other exclusion applies and identity is verified.

![Manage enabled and disabled automatic exclusion rules.](../assets/screenshots/v0.2.0/exclusion-rules-list.png)

*Manage enabled and disabled automatic exclusion rules.*

## Create a scoped rule

1. Click **New rule**. Enter Name (up to 128 characters) and an optional Description (up to 2,048 characters). Set Enable rule appropriately.
2. Choose scope: All indexed folders; One indexed folder (select the source); or Subfolder (source plus Subfolder path, or Choose indexed subfolder). Scope restricts where conditions are evaluated.
3. Set Match → **All conditions (AND)** or **Any condition (OR)**. Add between 1 and 32 conditions with Add condition/Remove condition. Choose precise operators and values.
4. Test on a representative item, Preview rule, review effects, then Apply rule. Cancel/discard unsaved changes if you do not want them applied.

![Set a rule scope and conditions before previewing the impact.](../assets/screenshots/v0.2.0/exclusion-rule-editor.png)

*Set a rule scope and conditions before previewing the impact.*

## Names and format conditions

| Field | Available operators and example |
|---|---|
| Filename | Is, Is not, Contains, Does not contain, Starts with, Ends with, Wildcard; e.g. Wildcard `*.tmp` |
| Folder name | Is, Is not, Contains, Starts with, Ends with, Wildcard; no Does not contain option |
| Extension | Is or Is not; e.g. tmp |
| File type | Is or Is not; choose one of the displayed categories |

Wildcard uses `*` for zero or more characters and `?` for a single character. If a condition set mixes file-only and folder-only conditions with AND, choose OR or adjust the conditions. Match a filename or folder name as appropriate rather than assuming arbitrary regular expressions. The rule does not read document contents.

![Draft rule editor shows filename wildcard and extension conditions; no rule saved from this draft.](../assets/screenshots/v0.2.0/rule-text-operators.png)

*Draft rule editor shows filename wildcard and extension conditions; no rule saved from this draft.*

## Size, attributes and exact locations

| Field | Configuration |
|---|---|
| File size | Greater than, Less than, Equal or Between; set values in B, KiB, MiB or GiB; valid nonnegative ordered bounds |
| Hidden attribute | Yes / No based on filesystem metadata |
| System attribute | Yes / No based on filesystem metadata |
| Exact file path | Target a specific file location within the selected policy context |
| Exact folder path | Target a folder; Include subfolders and their contents controls recursive coverage |
| Location | Within or Outside the specified location, combined with overall rule scope |
| File type | Choose the category corresponding to intended item type; format is a separate Extension condition |

For a file replaced at the exact configured path, the rule can match the replacement as well; this differs from the default manual identity exclusion. For temporary exports, prefer a scoped extension rule rather than excluding the same extension globally. Existing legacy manual location exclusions remain compatible and are not silently converted.

![Draft rule editor shows folder path, size and hidden-attribute conditions.](../assets/screenshots/v0.2.0/rule-path-size-conditions.png)

*Draft rule editor shows folder path, size and hidden-attribute conditions.*

## Priority, test and preview

Expand **Rule priority** to edit the number. Lower priority number takes precedence when applicable rules compete; manual decisions/inclusions follow the policy's precedence over rules. Scope does not eliminate all other applicable reasons. Use **Test rule on a file or folder**: choose Source folder, enter Relative path (empty tests the source itself), then Test metadata. A test reports evaluated metadata/match, not an applied change. Preview rule shows affected scope and projected exclusion/restoration, pending and still-excluded items. Review the matching reasons and adjust conditions or priority; only Apply rule makes the change.

![Test a real file against a rule and review rule priority.](../assets/screenshots/v0.2.0/rule-priority-test.png)

*Test a real file against a rule and review rule priority.*

![Pending verification for a genuinely disconnected source in the rule removal preview; canceled.](../assets/screenshots/v0.2.0/pending-conflict-preview.png)

*Pending verification for a genuinely disconnected source in the rule removal preview; canceled.*

Example: exclude `*.tmp` only in a “Design” source. Test a temp export and a normal document, review affected rows, apply. Later disable the rule and inspect whether another rule still excludes any item.

> **Warning**
>
> Broad rules can hide many records from normal browsing and LAN sharing. Test narrowly and use the preview, especially for recursive path conditions. Reconnection uses current rules, not removed rules from the past.

Related: [Stop/Resume](stop-resume.md), [Exceptions](exceptions.md), [Import and export](rule-transfer.md).

---

[Previous: Stop and Resume Tracking](stop-resume.md) · [Next: Exceptions and saved decisions](exceptions.md)
