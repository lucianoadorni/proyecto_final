const navButtons = document.querySelectorAll("nav [data-target]");
const indexSection = document.getElementById("theIndex");
const shopSection = document.getElementById("theShop");
const footer = document.getElementById("footer");
const logoButton = document.getElementById("mainLogo");
const bodyEl = document.body;

const showSection = (target) => {
    if (!indexSection || !shopSection) return;

    if (target === "shop") {
        indexSection.classList.add("is-hidden");
        shopSection.classList.remove("is-hidden");
        bodyEl.classList.add("shop-visible");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    if (target === "footer" && footer) {
        // If we're already in the shop, just scroll to footer without hiding it
        if (!shopSection.classList.contains("is-hidden")) {
            footer.scrollIntoView({ behavior: "smooth" });
            return;
        }
    }

    // default to index for any other target
    shopSection.classList.add("is-hidden");
    indexSection.classList.remove("is-hidden");
    bodyEl.classList.remove("shop-visible");

    if (target === "footer" && footer) {
        footer.scrollIntoView({ behavior: "smooth" });
    } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
};

navButtons.forEach((button) => {
    button.addEventListener("click", () => showSection(button.dataset.target));
});

if (logoButton) {
    logoButton.addEventListener("click", () => showSection("index"));
}

// hover change image on shop.
const shopImg = document.querySelectorAll("#miniShop .squareShop img")
shopImg.forEach(image => {
    const originalSrc = image.src;
    image.addEventListener("mouseover", () => {
        // con ayuda de copilot logre replazar la source original y añadirle un simple "_1" para que sea todo más dinamico
        const newSrc = originalSrc.replace(/(\.[^.]+)$/, '_1$1');
        image.src = newSrc;
    });
    image.addEventListener("mouseout", () => {
        image.src = originalSrc;
    });
});
