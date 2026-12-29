# Untracked Items

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Sometimes a folder contains temporary, sensitive or irrelevant files you do not want in your normal library. **Stop Tracking** excludes selected content from the normal PFH library while retaining eligible saved organization and identity. It does not physically delete the original. Rules automate exclusions; inclusion exceptions deliberately permit specific items despite inherited or automatic exclusions.

Open **Settings → Untracked Items**. Four tabs organize tracking management:

| Tab | What it does |
|---|---|
| Overview | Excluded files/folders, active rules, exceptions and pending-verification summaries |
| Excluded items | Review known excluded references and saved decisions; manage eligible local operations |
| Rules | Create/test/manage automatic exclusion rules and transfer rule packages |
| Exceptions | Review and manage explicit inclusion exceptions |

Click applicable Overview counts to open the relevant filtered list. **Refresh** requests current tracking information. Counts reflect active covered library items; a deliberately forgotten source does not need to be reconnected just to remove it from pending counts. Disconnected sources still registered can have relevant exclusions and pending verification.

![Review active tracking policy and verification counts.](../assets/screenshots/v0.2.0/untracked-overview.png)

*Review active tracking policy and verification counts.*

## Feedback and Undo

The Undo confirmation was observed; its individual reversal result was not independently confirmed during the documentation walkthrough.

After an accepted operation, read the saved feedback and any pending or remaining-excluded notice. If an Undo action is offered for the latest eligible change (the receipt is transient), click it promptly, review the confirmation and apply it to reverse that operation. Verification or later policy changes can make an earlier receipt invalid; Undo is not an unrestricted historical restore. There is no separate user-facing Activity History tab for tracking in this version.

![Review the Undo tracking change confirmation before applying the reversal.](../assets/screenshots/v0.2.0/tracking-undo.png)

*Review the Undo tracking change confirmation before applying the reversal.*

> **Warning**
>
> Excluded content is intentionally restricted in normal browsing, search, thumbnails/previews and LAN sharing. Verified local operations through Excluded items do not automatically resume tracking. To remove a registered root from active management, use Disconnect or Forget instead of creating a direct manual exclusion for the root.

Read [Excluded items](excluded.md), [Stop and Resume Tracking](stop-resume.md), [Rules](rules.md) and [Exceptions](exceptions.md) before applying broad exclusions.

---

[Previous: Needs Organization](../organization/needs-organization.md) · [Next: Excluded items and local actions](excluded.md)
