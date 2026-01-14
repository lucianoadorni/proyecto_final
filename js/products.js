// creé una pseudo base de datos para poder cargar dinamicamente los elementos en vez de tener que hacer 28 paginas para cada item, esto hace todo 1000 
// mas sensillo utilizando JSON.
const products = {
    1: {
        name: "CROSS STUDDED WHITE HOODIE",
        price: "134€",
        images: ["1.webp", "1_1.webp"],
        sizes: ["XS", "S", "M", "L", "XL"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "Made with the highest quality control",
            "From the ground up approach",
            "Highest quality cloth utilized"
        ],
        care: [
            "Machine washable at max 30°C. Gentle cycle, always wash with similar colors.",
            "If your sweatpants are part of a set make sure to wash the set together.",
            "We recommend turning the garment inside out when washing to protect the design.",
            "Hang to dry. Do not bleach. Do not iron."
        ]
    },
    2: {
        name: "TRIPP HAIR LEATHER JACKET",
        price: "149€",
        images: ["2.webp", "2_1.webp"],
        sizes: ["S", "M", "L", "XL"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "Premium leather construction",
            "Handcrafted details",
            "Limited edition piece"
        ],
        care: [
            "Professional leather cleaning recommended.",
            "Store in a cool, dry place away from direct sunlight.",
            "Use leather conditioner periodically to maintain softness.",
            "Do not machine wash. Do not bleach. Do not iron."
        ]
    },
    3: {
        name: "EDL BOXERS",
        price: "39€",
        images: ["3.webp", "3_1.webp"],
        sizes: ["S", "M", "L"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "Premium cotton blend",
            "Comfortable elastic waistband",
            "Breathable fabric"
        ],
        care: [
            "Machine washable at max 30°C.",
            "Wash with similar colors.",
            "Do not bleach. Tumble dry low.",
            "Do not iron on print."
        ]
    },
    4: {
        name: "EDL KEYCHAIN",
        price: "9€",
        images: ["4.webp"],
        sizes: null,
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "High quality metal finish",
            "Durable and lightweight",
            "Perfect accessory for your keys or bag"
        ],
        care: null // no necesita cuidados
    },
    5: {
        name: "EDL TSHIRT",
        price: "29€",
        images: ["5.webp", "5_1.webp"],
        sizes: ["XS", "S", "M", "L", "XL"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "100% premium cotton",
            "Screen printed graphics",
            "Relaxed fit"
        ],
        care: [
            "Machine washable at max 30°C. Gentle cycle, always wash with similar colors.",
            "We recommend turning the garment inside out when washing to protect the design.",
            "Hang to dry. Do not bleach.",
            "Iron on reverse side only."
        ]
    },
    6: {
        name: "NOMORELIES LONG SLEEVE SHIRT",
        price: "29€",
        images: ["6.webp", "6_1.webp"],
        sizes: ["S", "M", "L", "XL"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "100% premium cotton",
            "Screen printed graphics",
            "Regular fit with ribbed cuffs"
        ],
        care: [
            "Machine washable at max 30°C. Gentle cycle, always wash with similar colors.",
            "We recommend turning the garment inside out when washing to protect the design.",
            "Hang to dry. Do not bleach.",
            "Iron on reverse side only."
        ]
    },
    7: {
        name: "SILENT HILL TSHIRT",
        price: "29€",
        images: ["7.webp", "7_1.webp"],
        sizes: ["S", "M", "L", "XL"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "100% premium cotton",
            "Screen printed graphics",
            "Regular fit with ribbed cuffs"
        ],
        care: [
            "Machine washable at max 30°C. Gentle cycle, always wash with similar colors.",
            "We recommend turning the garment inside out when washing to protect the design.",
            "Hang to dry. Do not bleach.",
            "Iron on reverse side only."
        ]
    },
    8: {
        name: "DARK SOULS MUSHROOM NECKLACE",
        price: "59€",
        images: ["8.webp"],
        sizes: null,
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "100% premium cotton",
            "Screen printed graphics",
            "Regular fit with ribbed cuffs"
        ],
        care: [
            null
        ]
    },
    9: {
        name: "IN MY RESTLESS TSHIRT",
        price: "39€",
        images: ["9.webp", "9_1.webp"],
        sizes: ["S", "M", "L"],
        about: [
            "Designed in Madrid by ESPADA DE LUNA",
            "100% premium cotton",
            "Screen printed graphics",
            "Regular fit with ribbed cuffs"
        ],
        care: [
            "Machine washable at max 30°C. Gentle cycle, always wash with similar colors.",
            "We recommend turning the garment inside out when washing to protect the design.",
            "Hang to dry. Do not bleach.",
            "Iron on reverse side only."
        ]
    },
};
