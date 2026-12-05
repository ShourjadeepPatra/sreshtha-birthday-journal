
document.addEventListener("DOMContentLoaded", () => {
  // Create the viewer once, without requiring extra HTML.
  const viewer = document.createElement("div");
  viewer.id = "imageViewer";
  viewer.className = "image-viewer";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Full-size image viewer");

  viewer.innerHTML = `
    <button class="image-viewer-close" type="button"
            aria-label="Close image viewer">&times;</button>
    <img class="image-viewer-image" alt="Expanded photograph">
    <p class="image-viewer-caption"></p>
  `;

  document.body.appendChild(viewer);

  const fullImage = viewer.querySelector(".image-viewer-image");
  const caption = viewer.querySelector(".image-viewer-caption");
  const closeButton = viewer.querySelector(".image-viewer-close");

  let previousOverflow = "";

  function openViewer(image, description) {
    fullImage.src = image.src;
    fullImage.alt = image.alt || "Expanded image";
    caption.textContent = description || "";

    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    viewer.classList.add("is-open");
    closeButton.focus();
  }

  function closeViewer() {
    viewer.classList.remove("is-open");
    document.body.style.overflow = previousOverflow;
    fullImage.removeAttribute("src");
  }

  // Gallery photos and chat screenshots both open.
  document.addEventListener("click", (event) => {
    const image = event.target.closest(
      ".photo-cutout img, .screenshot-note img"
    );

    if (!image) return;

    event.preventDefault();

    const figure = image.closest("figure");
    const description =
      figure?.querySelector("figcaption")?.textContent.trim() ||
      image.alt;

    openViewer(image, description);
  });

  closeButton.addEventListener("click", closeViewer);

  // Clicking the dark area outside the image also closes it.
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeViewer();
  });

  // Escape key closes the image.
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      viewer.classList.contains("is-open")
    ) {
      closeViewer();
    }
  });
});
