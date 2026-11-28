// Lightweight slide lightbox
document$.subscribe(() => {
  document.querySelectorAll("img.slide").forEach((img) => {
    if (img.dataset.zoomBound) return;
    img.dataset.zoomBound = "1";
    img.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.className = "slide-zoom";
      const big = document.createElement("img");
      big.src = img.src;
      big.alt = img.alt;
      overlay.appendChild(big);
      overlay.addEventListener("click", () => overlay.remove());
      document.addEventListener("keydown", function esc(e) {
        if (e.key === "Escape") { overlay.remove(); document.removeEventListener("keydown", esc); }
      });
      document.body.appendChild(overlay);
    });
  });
});
