<div align="center">
  <img src="assets/logo.png" alt="Personal File Hub application icon" width="112" />
  <h1>Personal File Hub</h1>
  <p><strong>One library. Many ways to organize your files.</strong></p>
  <p>Find, browse and organize files across your Windows PC without constantly moving them between folders.</p>
  <p>
    <a href="https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/download/v0.1.0/Personal_File_Hub_0.1.0_x64-setup.exe"><img src="assets/download-windows.png" alt="Download Personal File Hub for Windows" width="215" /></a>
  </p>
  <p><img src="assets/windows-x64.png" alt="Windows x64" width="110" /> <img src="assets/version-badge.png" alt="Version 0.1.0" width="80" /></p>
  <p>Free download  |  <a href="https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/latest">Release notes and downloads</a></p>
</div>

## Your files, organized your way

Personal File Hub brings the folders you select into one searchable library. It is designed for students, professionals and anyone whose documents, projects, photos and other files are scattered across their PC.

Instead of forcing every file into a single folder hierarchy, it lets you build **virtual collections** that reflect how you think about your files. Your existing folders and filenames stay where they are when you organize them virtually.

## Organize once, find files from many places

Imagine a file named `Python Practical - File Handling.pdf` saved inside your university folder. Add it to three collections:

- **University** — all your academic materials
- **Python** — programming coursework
- **Practical Files** — lab submissions

It appears in all three collections while remaining a single file on disk. You can also search for files belonging to multiple collections at once, instead of remembering exactly which physical folder contains them.

![Organize a single PDF into three virtual collections and add tags](assets/screenshots/virtual-organization.png)

*One file can belong to several collections at once.*

### Search across multiple collections

Combine collection filters to find exactly the intersection you need. For example, match files in University, Python and Practical Files together.

![Search with three collection filters and Match all selected](assets/screenshots/advanced-search.png)

### Build a hierarchy that fits your work

Create subcollections inside larger topics, then browse them together without changing your physical folder structure.

![University collection with nested coursework collections](assets/screenshots/nested-collections.png)

[Explore all 13 application screenshots](SCREENSHOTS.md), including previews, photo browsing, smart collections and dark mode. The screenshots show the actual production v0.1.0 application with a demonstration library.

## What you can do

| Feature | What it helps you do |
| --- | --- |
| **Your selected folders** | Index folders you choose, browse them centrally and keep track of changes without indexing the entire PC. |
| **Virtual collections** | Organize the same file into multiple collections, create nested hierarchies and keep related projects together without duplicating files. |
| **Tags and smart collections** | Add labels and build rule-based collections that update as matching files change. |
| **Advanced search** | Search across indexed locations, filter by file type or source folder, and combine included or excluded collections with all/any matching. |
| **Previews and media libraries** | Browse photos and supported video, audio, PDF and text previews; switch between grid and list views. Preview support depends on file format. |
| **Favorites, pins and recent files** | Quickly return to important files, folders, collections and recent activity. |
| **Related files** | Link references between files so supporting documents are easy to find together. |
| **Local network sharing** | Approve devices on a trusted local network to browse shared content and use supported library actions through a browser. |
| **Backup and restore** | Export and restore organization metadata manually, separately from the original file contents. |
| **Themes and updates** | Choose light, dark or system appearance and install verified updates when available. |

## Download and install

1. Download the [Windows x64 installer](https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/download/v0.1.0/Personal_File_Hub_0.1.0_x64-setup.exe).
2. Run `Personal_File_Hub_0.1.0_x64-setup.exe` and follow the setup prompts. Installation is per Windows user.
3. Open **Personal File Hub** from the Start menu or your chosen desktop shortcut.
4. On Home, choose **Add Folder** and select your first folder to index.

> **Windows security notice:** The installer does not currently have a Windows Authenticode code-signing certificate. SmartScreen may display an unfamiliar-publisher warning. Only download from this official release repository, and verify the file before running it if you are unsure. The separate Tauri updater signature does not replace Windows Authenticode signing.

<details>
<summary>Verify the installer SHA-256</summary>

Open PowerShell in the directory containing the downloaded installer:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\Personal_File_Hub_0.1.0_x64-setup.exe'
```

Expected checksum:

```text
2c32e5eda577b82b796582bd81278c28cabe1f5bccd9397fd5d57c924cca1e9f
```

</details>

## System requirements

- **Platform:** 64-bit Windows (x64 installer). Installation and upgrades were verified on a Windows x64 PC. The minimum Windows version and ARM64/32-bit compatibility have not been established.
- **Runtime:** Microsoft Edge WebView2 Runtime. The installer attempts to download the required runtime if it is missing, so an internet connection may be required during setup.
- **Storage:** The installer is approximately 6.85 MiB. Installed size, library metadata and thumbnail cache usage vary; a minimum free-space requirement has not been established.

No specific minimum RAM or processor performance requirement has been validated.

## Getting started

1. **Add a folder:** Select Add Folder on Home, or go to Settings  >  My Folders.
2. **Browse:** Open My Files to browse the indexed locations in grid or list view.
3. **Create a collection:** Open Collections and choose Create Collection. Create nested collections to organize related topics.
4. **Organize files:** Select a file, choose Organize and assign it to one or more collections. You can also use Add files inside a manual collection.
5. **Apply tags:** Use the organization controls to add or create tags.
6. **Find your work:** Use Search with file filters, tags and collection filters. Preview supported files before opening them.

## Privacy and data safety

Personal File Hub is **local-first**. It indexes only directories you choose and stores organization metadata in a local SQLite database. It does not require a cloud account to organize or search your library.

- Collections, tags and other virtual organization actions do not move or duplicate the original files.
- Explicit file operations, such as rename and recycle, can change files on disk. Review the selected files before confirming those actions.
- Local network sharing starts disabled and requires device approval. It uses unencrypted HTTP on the local network; enable it only on a trusted network and turn it off when finished. Other devices able to observe the connection may see or alter traffic. Approved browsers can perform supported library actions.
- Manual backups store organization data and file references, not copies of your original files. Keep backup files private because they may contain file paths. A restore replaces saved organization after confirmation; the app creates a recovery file first. Keep separate backups of your physical files.

## Updates

Personal File Hub checks for updates and also offers **Settings  >  About  >  Check for Updates**. When a newer release is available, select **Update Now** to download and install it. The updater verifies the release signature using its embedded production public key and uses an HTTPS update feed. Supported upgrades preserve the existing library database and organization data.

## Feedback and bug reports

Have a suggestion, found a bug, or want to share your experience? Open an issue in the [public issue tracker](https://github.com/harshrajranjan01/Personal_File_Hub_Releases/issues). Include the application version, Windows version and steps to reproduce. Please avoid posting personal file names, paths, database files, screenshots containing private information or credentials.

## Distribution and source code

Personal File Hub is freely available to download. Its application source code is private; the public repository hosts the software releases and product information. No open-source license is claimed for the application.

[Screenshot and third-party asset credits](ASSET-CREDITS.md).

<p align="center"><a href="https://github.com/harshrajranjan01/Personal_File_Hub_Releases/releases/latest">View latest release</a>  |  <a href="https://github.com/harshrajranjan01/Personal_File_Hub_Releases/issues">Send feedback</a></p>
