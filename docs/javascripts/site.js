// Exam countdown + lightweight slide lightbox
document$.subscribe(() => {
  document.querySelectorAll("[data-countdown]").forEach((el) => {
    const target = new Date(el.dataset.countdown).getTime();
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) { el.textContent = "考试已开始 / 已结束"; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
      el.textContent = `距离期末考试还有 ${d} 天 ${h} 小时 ${m} 分`;
    };
    tick();
    clearInterval(el._timer);
    el._timer = setInterval(tick, 30000);
  });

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
