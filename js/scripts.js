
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
