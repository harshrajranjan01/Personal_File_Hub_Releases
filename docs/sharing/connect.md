# Share your library over your local network

[Manual home](../manual.md) · [Contents](../manual.md#contents)

Personal File Hub can serve an approved browser on the same trusted local network. It uses HTTP in the released sharing workflow. No cloud account or internet-facing server is needed.

> **HTTP and trusted networks**
>
> HTTP is not encrypted in transit. Use only a trusted private network, not public Wi-Fi or an exposed internet connection. Do not forward the sharing port to the internet. Anyone obtaining the invitation can request access; approval is required for every new device.

1. On the Windows host, open **Local Network Sharing** (or Settings → Local Network Sharing).
2. When Sharing is off, choose **Enable Sharing**. Wait for Enabling… to finish. If the host is waiting for a usable network or shows an error, fix connectivity and retry.
3. When Sharing is active, the QR code and pairing link appear. Scan the QR on your phone or use **Copy Link** and open the address in a browser on the same private network. The active sharing session keeps the same QR/link across pairings.
4. When finished, select **Disable Sharing** and wait for Disabling… and Sharing is off. The QR and link vanish and the old invitation and session access are invalidated.

![Active HTTP sharing on the Windows host. The QR code and host address are intentionally masked.](../assets/screenshots/v0.2.0/sharing-active-host.png)

*Active HTTP sharing on the Windows host. The QR code and host address are intentionally masked.*

## Approve every browser

1. The browser displays a waiting connection code. Compare it with the pending request shown on the Windows host.
2. Select **Approve** only if this is the browser/device you intended; use **Reject** for an unfamiliar request.
3. Wait for the approved application interface. Repeat approval for every new browser/device; pairing one device does not make the link publicly authorized.
4. Pending requests expire after 90 seconds. The approved HTTP session expires five minutes from the request, not five minutes after the last activity or approval. A new request requires approval again.
5. To revoke current access reliably, Disable Sharing on the host. The sharing page has Approve/Reject for pending requests; do not assume an individual approved-device revoke button is exposed. A subsequent enable produces a new pairing link.

![Approve or reject an actual incoming browser request. QR, address and approval code are masked.](../assets/screenshots/v0.2.0/sharing-approval-host.png)

*Approve or reject an actual incoming browser request. QR, address and approval code are masked.*

![A new mobile-emulated browser waits for host approval; connection code masked.](../assets/screenshots/v0.2.0/sharing-browser-waiting.png)

*A new mobile-emulated browser waits for host approval; connection code masked.*

If the browser cannot load, confirm both devices are on the same accessible private network and that the host is still sharing. Network isolation/firewall rules may prevent access; do not disable security settings broadly. If approval expires, start a new request from the active link. See [Use the browser](browser.md), [Privacy](../reference/privacy.md) and [Troubleshooting](../reference/troubleshooting.md).

---

[Previous: Safe duplicate deletion](../maintenance/duplicate-delete.md) · [Next: Use a paired browser](browser.md)
