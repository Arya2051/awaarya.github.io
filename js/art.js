const gallery = document.querySelector(".gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("lightbox-close");

if (gallery && lightbox && lightboxImg) {
    gallery.addEventListener("click", (e) => {
        // Find clicked tile
        const tile = e.target.closest(".tile");
        if (!tile || !gallery.contains(tile)) return;

        const img = tile.querySelector("img");
        if (!img) return;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("open");
    });
}

if (closeBtn && lightbox) {
    closeBtn.addEventListener("click", () => {
        lightbox.classList.remove("open");
    });
}

if (lightbox) {
    lightbox.addEventListener("click", (e) => {
        // Close on backdrop click
        if (e.target === lightbox) {
            lightbox.classList.remove("open");
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox) {
        lightbox.classList.remove("open");
    }
});