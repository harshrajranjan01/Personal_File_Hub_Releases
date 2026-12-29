# Preview files and inspect Details

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Choose **Quick preview** from a file menu (or Space on a focused eligible card/row). Choose **Details** or Alt+Enter to inspect metadata. Close with the appropriate close control or Escape. Previous/next navigate through eligible visible files in the current preview context; links from related files support navigation back/forward. Favorite and applicable file actions are available within the interface. Unavailable files retain stored metadata but not verified content access; excluded items use their own restricted Details and local operations.

![Move between adjacent eligible file previews.](../assets/screenshots/v0.2.0/quick-preview-nav.png)

*Move between adjacent eligible file previews.*

![Details displays stored metadata, virtual organization and related references.](../assets/screenshots/v0.2.0/file-details.png)

*Details displays stored metadata, virtual organization and related references.*

## Images

Open a supported photo. Use zoom minus/plus (50–500%), Fit to reset the view, and Fullscreen to enlarge the viewer; exit fullscreen when finished. Zoom changes display, not the original image. If the image cannot be decoded, use the file-type fallback and an appropriate external viewer.

![Inspect a photo with zoom and fit controls.](../assets/screenshots/v0.2.0/photo-preview.png)

*Inspect a photo with zoom and fit controls.*

## Video and audio

Use the player play/pause button, seek bar, volume and duration where available. Media controls depend on WebView2/browser support and actual codecs. Loading a supported preview can record activity; indexing alone does not count as opening. If the player fails, use Open in Default Application on desktop or authorized download on LAN.

![Preview a supported video within the library.](../assets/screenshots/v0.2.0/video-preview.png)

*Preview a supported video within the library.*

![Audio player for a supported demo track, paused after playback.](../assets/screenshots/v0.2.0/music-library-player.png)

*Audio player for a supported demo track, paused after playback.*

## PDF and text

PDF preview provides previous/next page, page position and zoom (50–300%). Files above the 32 MiB PDF limit or PDFs that cannot render need an external viewer. Supported text formats: txt, md, csv, json, js, jsx, ts, tsx, py, rs, java, c, cpp, h, go, html, css, sql, cs, php, sh. Text is decoded as UTF-8 with replacement for invalid sequences and limited to 1 MiB; this is a preview, not a complete source-code editor. Unsupported formats show information instead of rendering. In particular, Office files are not rendered as editable documents.

![Navigate and zoom pages of a PDF.](../assets/screenshots/v0.2.0/pdf-preview.png)

*Navigate and zoom pages of a PDF.*

![Read a supported text or code file in preview.](../assets/screenshots/v0.2.0/text-preview.png)

*Read a supported text or code file in preview.*

## Details sections

| Section | Meaning |
|---|---|
| File information | Type, Size, File format and Status |
| Location | Source folder, path within source; use path controls for full location |
| Organization | Manual collections, Tags, Favorite, Related Files |
| Activity | Created, Modified, Date added, Last indexed, Last opened, and recorded timeline |
| Media | Duration where a compatible player has loaded it |

Stored metadata can remain visible when physical content is missing or disconnected. Check status before trying to open or change a file. Related file links are virtual relationships; they do not embed another document.

Related: [Media libraries](browse.md), [Related Files](../organization/related.md), [File operations](actions.md), [Availability](availability.md).

---

[Previous: Sort and select](sort-select.md) · [Next: File operations](actions.md)
