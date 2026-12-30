/* Enhance initial playback; native controls remain available without JavaScript. */
(() => {
  const video = document.querySelector("#hero-video video");
  const button = document.querySelector("#hero-video .pfh-hero-play");
  if (!video || !button) return;

  button.hidden = false;

  video.addEventListener("play", () => {
    const moveFocus = document.activeElement === button;
    button.hidden = true;
    if (moveFocus) video.focus({ preventScroll: true });
  });

  button.addEventListener("click", () => {
    video.play().catch(() => {
      button.hidden = false;
      button.focus({ preventScroll: true });
    });
  });
})();
