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

// esto ya es para responsive pero sigue siendo navbar
// hambur menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// failsave de copilot
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("menu-open");
        // simplisimo cambio de icono, muy facil, gracias w3
        menuToggle.querySelector("i").classList.toggle("fa-bars");
        menuToggle.querySelector("i").classList.toggle("fa-times");
    });

    // si tocas en un boton, pues se cierra
    navMenu.querySelectorAll("button, a").forEach(item => {
        item.addEventListener("click", () => {
            navMenu.classList.remove("menu-open");
            menuToggle.querySelector("i").classList.add("fa-bars");
            menuToggle.querySelector("i").classList.remove("fa-times");
        });
    });
}

// SHOP JS
// guardar posicion de scroll cuando se hace clic en un producto
// aprendi de sessionStorage en w3 viendo sobre cookies, esto tambien sirve para guardar cosas interesantes como estas...
const shopLinks = document.querySelectorAll("#miniShop a");
shopLinks.forEach(link => {
    link.addEventListener("click", () => {
        sessionStorage.setItem("shopScrollPosition", window.scrollY);
    });
});

// hover change image on shop e ignora en clase "no-hover" con un simple selector css
const shopImg = document.querySelectorAll("#miniShop .squareShop:not(.no-hover) img")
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
    showSection("shop", () => {
        // restaurar posicion de scroll guardada
        const savedPosition = sessionStorage.getItem("shopScrollPosition");
        if (savedPosition) {
            window.scrollTo({ top: parseInt(savedPosition), behavior: "instant" });
            sessionStorage.removeItem("shopScrollPosition");
        }
    });
} else if (hash === "drops") {
    showSection("drops");
} else if (hash === "footer") {
    showSection("index", () => footer?.scrollIntoView({ behavior: "smooth" }));
} else {
    showSection("index");
}

// DYNAMIC PRODUCT PAGE
// carga el producto basado en el id de la URL (?id=1)
// con un poco de ayuda de copilot logre entender y utilizar los id de las URLs
const loadProduct = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const product = products[productId];

    // failsaves creados por copilot.
    if (typeof products === 'undefined' || !productId) return;
    if (!product) {
        window.location.href = '../index.html#shop';
        return;
    }
    
    // cargar nombre y precio en el item.html...
    const nameElement = document.getElementById('productName');
    const priceElement = document.getElementById('productPrice');
    if (nameElement) nameElement.textContent = product.name;
    if (priceElement) priceElement.textContent = product.price;
    
    // cargar imágenes...
    const imagesSection = document.getElementById('itemImages');
    if (imagesSection) {
        imagesSection.innerHTML = '';
        product.images.forEach(img => {
            const imgElement = document.createElement('img');
            imgElement.src = `../media/shopImg/${img}`;
            imgElement.alt = product.name;
            imagesSection.appendChild(imgElement);
        });
    }
    
    // cargar tallas... o esconderlas si no, con null...
    const sizesSection = document.getElementById('sizesSection');
    const sizesList = document.getElementById('sizesList');
    if (sizesSection && sizesList) {
        if (product.sizes && product.sizes.length > 0) {
            sizesList.innerHTML = '';
            product.sizes.forEach(size => {
                const li = document.createElement('li');
                li.textContent = size;
                sizesList.appendChild(li);
            });
        } else {
            sizesSection.style.display = 'none';
        }
    }
    
    // cargar descripción "about" o devuelta esconder con null
    const aboutSection = document.getElementById('aboutSection');
    const aboutList = document.getElementById('aboutList');
    if (aboutSection && aboutList) {
        if (product.about && product.about.length > 0) {
            aboutList.innerHTML = '';
            product.about.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                aboutList.appendChild(li);
            });
        } else {
            aboutSection.style.display = 'none';
        }
    }
    
    // cargar cuidados "care" y lo mismo devuelta...
    const careSection = document.getElementById('careSection');
    const careList = document.getElementById('careList');
    if (careSection && careList) {
        if (product.care && product.care.length > 0) {
            careList.innerHTML = '';
            product.care.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                careList.appendChild(li);
            });
        } else {
            careSection.style.display = 'none';
        }
    }
    
    // actualizar título de la página
    document.title = `${product.name} - Espada de Luna`;
};

// ejecutar al cargar
loadProduct();

// FOOTER STUFF
const newsletterForm = document.getElementById("newsletterForm");
const newsletterOverlay = document.getElementById("newsletterOverlay");
const closeOverlayButton = document.getElementById("closeOverlay");

// por alguna razon desde que hice el responsive esto no funciona????
//TODO
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (newsletterOverlay) {
            newsletterOverlay.classList.remove("is-hidden");
        }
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