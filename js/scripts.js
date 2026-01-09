// hay muchos eror corrections puestos por copilot mayoritariamente como el "boolean()" o el uso de chaining ?.

const indexSection = document.getElementById("theIndex");
const shopSection = document.getElementById("theShop");
const dropsSection = document.getElementById("theDrops");
const footer = document.getElementById("footer");
const logoButton = document.getElementById("mainLogo");
const navButtons = document.querySelectorAll("nav ul li button");
const stickyClass = "nav-sticky";
const bodyElement = document.body;
const sections = [indexSection, shopSection, dropsSection];

// NAVIGATION JS

// en la mayoria de consts utilize funciones anonimas para recortar las lineas.
const hideSections = () => {
    // utilize el optional chaining para que no haya errores si se llega a quitar el boton
    sections.forEach((section) => section?.classList.add("is-hidden"));
};

const showSection = (section, afterShow) => {
    hideSections();

    // error correction de copilot.
    const isShop = section === "shop" && shopSection;
    const isDrops = section === "drops" && dropsSection;
    const isIndex = !isShop && !isDrops && indexSection;

    bodyElement.classList.toggle(stickyClass, Boolean(isShop || isDrops));

    if (isShop) {
        shopSection.classList.remove("is-hidden");
    } else if (isDrops) {
        dropsSection.classList.remove("is-hidden");
    } else if (isIndex) {
        indexSection.classList.remove("is-hidden");
    }

    if (typeof afterShow === "function") {
        afterShow();
        return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
};

navButtons.forEach((button, index) => {
    if (index === 0) {
        button.addEventListener("click", () => showSection("shop"));
    } else if (index === 1) {
        button.addEventListener("click", () => showSection("drops"));
    } else if (index === 2) {
        button.addEventListener("click", () => showSection("index", () => footer?.scrollIntoView({ behavior: "smooth" })));
    }
});

if (logoButton) {
    logoButton.addEventListener("click", () => showSection("index"));
}

// SHOP JS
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

// SHOP ITEM JS
// con copilot logre crear elemento que sabe que pagina cargar con saber el #
const hash = window.location.hash.substring(1);

if (hash === "shop") {
    showSection("shop");
} else if (hash === "drops") {
    showSection("drops");
} else if (hash === "footer") {
    showSection("index", () => footer?.scrollIntoView({ behavior: "smooth" }));
} else {
    showSection("index");
}

// update el title de la pagina con el item
const productTitle = document.querySelector("#boringTexts h2");
// un if para verificar si existe EXACTAMENTE el texto del item porque si no se actualizaria en cualquier pagina.
if (productTitle) {
    document.title = `${productTitle.textContent} - Espada de Luna`;
}

// FOOTER STUFF
const newsletterForm = document.getElementById("newsletterForm");
const newsletterOverlay = document.getElementById("newsletterOverlay");
const closeOverlayButton = document.getElementById("closeOverlay");

if (newsletterForm && newsletterOverlay) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        newsletterOverlay.classList.remove("is-hidden");
        newsletterForm.reset();
    });
}

if (closeOverlayButton && newsletterOverlay) {
    closeOverlayButton.addEventListener("click", () => {
        newsletterOverlay.classList.add("is-hidden");
    });

    newsletterOverlay.addEventListener("click", (event) => {
        if (event.target === newsletterOverlay) {
            newsletterOverlay.classList.add("is-hidden");
        }
    });
}