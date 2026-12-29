# Installation, updates and uninstallation

[Manual home](../manual.md) · [Contents](../manual.md#contents)

## Download and requirements

The released installer is for **Windows x64** and installs per user. Use a maintained, fully updated 64-bit Windows installation with Microsoft Edge WebView2 Runtime. Windows 11 x64 is the recommended starting environment. Microsoft lists WebView2 runtime support for Windows 10 (SAC 1709 and later, along with listed LTSC editions) and Windows 11. This describes runtime compatibility, not an independently tested minimum for Personal File Hub. Use a Windows version that is still maintained and receiving security updates; an exact PFH-specific minimum build, RAM, CPU and free-space requirement has not been established. Older unsupported Windows versions are not recommended. ARM64 native and other OS installers are not provided here. See [Microsoft WebView2](https://learn.microsoft.com/microsoft-edge/webview2/) and [supported operating systems](https://learn.microsoft.com/deployedge/microsoft-edge-supported-operating-systems).

1. Visit the [official v0.2.0 release](https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/tag/v0.2.0).
2. Download [Personal_File_Hub_0.2.0_x64-setup.exe](https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/download/v0.2.0/Personal_File_Hub_0.2.0_x64-setup.exe). Do not download source archives as installers.
3. Check the file came from the official release. If comparing against the verified production candidate, the SHA-256 is `5a3da5e68f9c0a47692e5b289cb98cca9f75da1760ee73680af7b75bd14f330a`. In PowerShell, run `Get-FileHash -Algorithm SHA256 -LiteralPath 'C:\path\to\Personal_File_Hub_0.2.0_x64-setup.exe'` with your actual download path. Stop if it differs.
4. Run the installer, follow its prompts and launch Personal File Hub. The installer uses WebView2's silent download bootstrapper if required; an internet connection may be needed. Development tools such as Visual Studio, Rust and Node.js are not required for ordinary users.
5. Open Settings → About to confirm version **0.2.0**.

> **Windows SmartScreen**
>
> The updater has its own cryptographic signature for integrity and authenticity. That is not Windows Authenticode code signing or SmartScreen reputation. This installer is not Authenticode-signed. Windows may show a reputation warning. Confirm the source and checksum, review Windows' warning and your organization's rules, and do not proceed if you cannot establish trust. Do not disable security protections. See [Microsoft SmartScreen reputation](https://learn.microsoft.com/windows/apps/package-and-deploy/smartscreen-reputation).

## Upgrade or reinstall

1. Create and keep a [metadata backup](../settings/backup.md); separately back up physical files.
2. Close PFH and run the new official installer from the same Windows account. Follow upgrade prompts.
3. Launch the new version and check that your sources, collections and memberships are present before making changes. Direct upgrade from v0.1.0 to v0.2.0 was accepted with preserved data.
4. If you uninstall, use Windows Settings → Apps → Installed apps. Uninstalling removes the application, not a portable backup of your library. Reinstalling in the same account preserved data in acceptance testing; keep independent backups rather than assuming this always holds after account or disk changes.

## About and signed updates

Open **Settings → About**. It shows the installed version and update state. Desktop starts an automatic check when configured; **Check for Updates** repeats the check. If an update is offered, expand release notes where available and read them before choosing **Update Now**. A download progress indication and installation state follow; the application may close for installation, then reopen or need to be reopened. Installation requires your action; a check alone is not permission to install.

If current, no newer update is offered. If unconfigured or if the check/download fails, read the status, check connectivity to GitHub and retry later. Do not install an arbitrary file as a workaround for a signature error. Use the official release or [support guidance](../reference/support.md).

![About displays the installed version and update-check controls (the captured check is in progress).](../assets/screenshots/v0.2.0/about-current-version.png)

*About displays the installed version and update-check controls (the captured check is in progress).*

Related: [First library](first-library.md), [Privacy](../reference/privacy.md), [Backup](../settings/backup.md).

---

[Previous: Start here](index.md) · [Next: First library](first-library.md)
