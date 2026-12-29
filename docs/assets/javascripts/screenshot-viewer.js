/* Local, accessible enlargement for genuine documentation PNGs. */
(() => {
  "use strict";
  function init() {
    const images = document.querySelectorAll('.md-content img[src*="screenshots/v0.2.0/"]');
    if (!images.length || typeof HTMLDialogElement === "undefined") return;
    const dialog = document.createElement("dialog");
    dialog.className = "pfh-image-dialog";
    dialog.setAttribute("aria-labelledby", "pfh-image-title");
    const header = document.createElement("header");
    const title = document.createElement("h2");
    title.id = "pfh-image-title";
    title.textContent = "Screenshot";
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    header.append(title, close);
    const full = document.createElement("img");
    const description = document.createElement("figcaption");
    const figure = document.createElement("figure");
    figure.style.margin = "0";
    figure.append(full, description);
    const original = document.createElement("a");
    original.className = "pfh-original";
    original.textContent = "Open full-resolution image";
    original.target = "_blank";
    original.rel = "noopener";
    dialog.append(header, figure, original);
    document.body.append(dialog);
    let opener = null;
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        const box = dialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) dialog.close();
      }
    });
    dialog.addEventListener("close", () => {
      full.removeAttribute("src");
      original.removeAttribute("href");
      if (opener && opener.isConnected) opener.focus();
    });
    for (const image of images) {
      if (image.closest("a, button")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pfh-enlarge";
      button.setAttribute("aria-label", "Enlarge screenshot: " + (image.alt || "Application screenshot"));
      button.title = "Enlarge screenshot";
      image.before(button);
      button.append(image);
      button.addEventListener("click", () => {
        opener = button;
        full.src = image.currentSrc || image.src;
        original.href = full.src;
        full.alt = image.alt;
        description.textContent = image.alt;
        dialog.showModal();
        close.focus();
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
