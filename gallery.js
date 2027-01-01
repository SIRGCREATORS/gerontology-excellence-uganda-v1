document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("gallery-lightbox");
  const preview = document.getElementById("gallery-lightbox-image");
  const caption = document.getElementById("gallery-lightbox-caption");
  const closeButton = document.querySelector(".gallery-lightbox-close");

  if (!dialog || !preview || !caption || !closeButton || typeof dialog.showModal !== "function") {
    return;
  }

  document.querySelectorAll(".gallery-open").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".gallery-card");
      const thumbnail = button.querySelector("img");
      const cardCaption = card && card.querySelector("figcaption");

      if (!thumbnail || !cardCaption || !button.dataset.galleryImage) {
        return;
      }

      preview.src = button.dataset.galleryImage;
      preview.alt = thumbnail.alt;
      caption.textContent = cardCaption.textContent.trim();
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});
