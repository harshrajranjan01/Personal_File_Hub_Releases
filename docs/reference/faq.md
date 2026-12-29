# Frequently asked questions and glossary

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Organization and storage

**Does PFH move or copy files into collections?** No. A physical folder is the actual Windows location. A collection is a virtual set of references and may include files from many places. A smart collection computes membership from conditions and allows explicit overrides.

**Can the same file be in different collections?** Yes; virtual membership does not produce another physical copy. Removing from one collection does not delete the original or other memberships.

**What is the difference between disconnect and forget?** Disconnect preserves saved organization while suspending source access. Reconnect verifies identity and reapplies current tracking. Forget removes eligible unavailable references or a disconnected source's exclusive file metadata; re-indexing will not rebuild the purged memberships. Overlapping valid coverage is protected.

## Tracking and identity

**What is Stop Tracking versus Delete?** Stop Tracking excludes content from ordinary library and LAN views while retaining applicable organization; Delete changes the physical filesystem by recycling. Resume Tracking resolves applicable exclusions; it cannot restore a physically deleted file.

**What is an identity-based exclusion?** It follows a verified original through moves/renames. A location-based rule targets the path and can affect a future replacement. A same-name or identical-byte copy does not automatically inherit an original's identity.

**Recursive or non-recursive?** A recursive folder exclusion includes its descendants now and in the future. A folder-only choice is limited to that item; other policies can still apply to descendants.

**How do rules and exceptions differ?** Automatic rules match metadata/scope. Inclusion exceptions deliberately allow specific content despite applicable inherited or rule-based exclusions. Removing a smart collection membership is neither of these.

**Missing, disconnected, offline, unverified or untracked?** Missing means the original cannot be found; disconnected means source management was suspended; offline means inaccessible media/location; unverified means sufficient identity/access could not be confirmed; untracked means policy excludes the item (which may still be physically present). Forgotten items are removed from active management.

## Maintenance and sharing

**Are files with identical names duplicates?** Not necessarily. PFH scans exact full-content duplicates, distinguishing physical identities. Multiple references/hard links to the same physical identity are not independent recoverable copies. Duplicate deletion can optionally transfer supported saved organization to a retained copy but does not physically merge content.

**Does my .pfhbackup contain photos and documents?** No; it contains library metadata. Back up original file contents independently. Restore replaces metadata and leaves roots disconnected until verified reconnection.

**Is LAN sharing a cloud service?** No. It is approved browser access over the local network using HTTP, which is unencrypted; approvals and session expiry still apply. Desktop-only operations remain on the host.

## Known limits at a glance

- Released Windows x64 installer only; exact minimum hardware/OS not established.
- No document content search, Office editing, whole-PC scanning, similar-file detection or automatic duplicate deletion.
- Preview availability depends on file format, size and runtime codec.
- Metadata cannot guarantee a returning file's identity when it is ambiguous.
- Metadata backups and approved LAN operations have size and policy limits.

See [Installation](../start/install.md), [Availability](../files/availability.md), [Tracking](../maintenance/untracked.md), [Backup](../settings/backup.md), [LAN](../sharing/connect.md).

---

[Previous: Troubleshooting](troubleshooting.md) · [Next: Support and bug reporting](support.md)
