"use strict";
(() => {
    var _a;
    var _b;
    const mainImage = document.getElementById("carousel-image");
    if (!mainImage) {
        throw new Error("Elementul carousel-image nu a fost găsit în DOM.");
    }
    const images = (_b = (_a = mainImage.dataset.images) === null || _a === void 0 ? void 0 : _a.split("|").filter(Boolean)) !== null && _b !== void 0 ? _b : [
        "../MEDIA/g1.jpg",
        "../MEDIA/g2.jpg",
        "../MEDIA/g3.jpg"
    ];
    let currentIndex = 0;
    function showNextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        mainImage.style.opacity = "0.3";
        setTimeout(() => {
            mainImage.src = images[currentIndex];
            mainImage.style.opacity = "1";
        }, 250);
    }
    setInterval(showNextImage, 3000);
})();
