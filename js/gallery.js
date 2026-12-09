// Add new items at the top
const galleryItems = [
    { src: "media/art/PFP2.jpg", alt: "OOTRLink" },
    { src: "media/art/PFP.png", alt: "PFP" },
    { src: "media/animations/BEAN BAG!!.gif", alt: "BeanBag" },
    { src: "media/animations/HeadTurn.gif", alt: "LinkTurn" },
    { src: "media/art/ContourManipulation.jpg", alt: "Lesson" },
    { src: "media/art/ObservationWithRef.jpg", alt: "Lesson" },
];

const galleryEl = document.querySelector(".gallery");
const lightboxEl = document.getElementById("lightbox");
const lightboxImgEl = document.getElementById("lightbox-img");
const closeBtnEl = document.getElementById("lightbox-close");

if (galleryEl) {
    galleryItems.forEach(item => {
        const tile = document.createElement("div");
        tile.className = "tile";

        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt;
        img.loading = "lazy";

        tile.appendChild(img);
        galleryEl.appendChild(tile);
    });

    galleryEl.addEventListener("click", (e) => {
        const tile = e.target.closest(".tile");
        if (!tile || !galleryEl.contains(tile)) return;
        const img = tile.querySelector("img");
        if (!img || !lightboxEl || !lightboxImgEl) return;

        lightboxImgEl.src = img.src;
        lightboxImgEl.alt = img.alt;
        lightboxEl.classList.add("open");
    });
}

if (closeBtnEl && lightboxEl) {
    closeBtnEl.addEventListener("click", () => lightboxEl.classList.remove("open"));
}

if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
        if (e.target === lightboxEl) lightboxEl.classList.remove("open");
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxEl) lightboxEl.classList.remove("open");
});