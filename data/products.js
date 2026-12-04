
/* =========================================
   GANDTT PRODUCTS
   Central Product Dataset
========================================= */


/* =========================================
   PRODUCT CATEGORIES
========================================= */

export const categories = {

    vegetables: "Vegetables & Roots",

    fruits: "Fruits",

    herbs: "Herbs",

    flowers: "Flowers",

    oils: "Natural Oils",

    teas: "Herbal Teas"

};


/* =========================================
   PRODUCT FORMATS
========================================= */

export const productForms = {

    flakes: "Dehydrated Flakes",

    powder: "Natural Powders",

    teaCuts: "Tea Cuts",

    leaves: "Dehydrated Leaves",

    oil: "Natural Oil"

};


/* =========================================
   PRODUCT FACTORY FUNCTION
========================================= */

function createProduct({

    id,

    name,

    category,

    forms = [],

    description = "",

    featured = false,

    images = [],

    market = null,

    specifications = {}

}) {

    return {

        id,

        name,

        category,

        forms,

        description: description ||
            `${name} is part of the GandTT Products ${categories[category].toLowerCase()} portfolio. Contact our team to discuss product requirements and available formats.`,

        featured,

        images,

        market,

        specifications,

        availability: null,

        price: null,

        inquiryMessage:
            `Hello GandTT Products, I would like to inquire about ${name}. Please provide product and quotation information.`

    };

}


/* =========================================
   REUSABLE PRODUCT FORM GROUPS
========================================= */

const vegetableForms = [

    productForms.flakes,

    productForms.powder

];

const fruitForms = [

    productForms.flakes,

    productForms.powder

];

const herbForms = [

    productForms.teaCuts,

    productForms.powder,

    productForms.leaves

];

const flowerForms = [

    productForms.teaCuts,

    productForms.powder

];


/* =========================================
   CENTRAL PRODUCT COLLECTION
========================================= */

export const products = [


    /* =====================================
       01. VEGETABLES & ROOTS
    ===================================== */

    createProduct({
        id: "small-onion",
        name: "Small Onion",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/small-onion.webp"
    ]
    }),

    createProduct({
        id: "tomato",
        name: "Tomato",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/tomato.webp"
    ]
    }),

    createProduct({
        id: "carrot",
        name: "Carrot",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/carrot.webp"
    ]
    }),

    createProduct({
        id: "beetroot",
        name: "Beetroot",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/beetroot.webp"
    ]
    }),

    createProduct({
        id: "garlic",
        name: "Garlic",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/garlic.webp"
    ]
    }),

    createProduct({
        id: "ginger",
        name: "Ginger",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/ginger.webp"
    ]
    }),

    createProduct({
        id: "green-jackfruit",
        name: "Green Jackfruit",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/green-jackfruit.webp"
    ]
    }),

    createProduct({
        id: "ripe-jackfruit",
        name: "Ripe Jackfruit",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/ripe-jackfruit.webp"
    ]
    }),

    createProduct({
        id: "cassava",
        name: "Cassava",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/cassava.webp"
    ]
    }),

    createProduct({
        id: "bell-pepper",
        name: "Bell Pepper (Sweet Paprika)",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/bell-pepper.webp"
    ]
    }),

    createProduct({
        id: "rathu-miris-chilli",
        name: "Sri Lankan Rathu Miris Chilli",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/rathu-miris-chili.webp"
    ]
    }),

    createProduct({
        id: "m1-hybrid-chilli",
        name: "Sri Lankan M1 Hybrid Chilli",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/m1-hybrid-chili.webp"
    ]
    }),

    createProduct({
        id: "lotus-root",
        name: "Lotus Root",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/lotus-root.webp"
    ]
    }),

    createProduct({
        id: "breadfruit",
        name: "Breadfruit",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/breadfruit.webp"
    ]
    }),

    createProduct({
        id: "banana-blossom",
        name: "Banana Blossom",
        category: "vegetables",
        forms: vegetableForms,
        images: [
        "assets/images/products/banana-blossom.webp"
    ]
    }),


    /* =====================================
       02. FRUITS
    ===================================== */

    createProduct({
        id: "sri-lankan-pineapple",
        name: "Sri Lankan Pineapple",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/pine-apple.webp"
    ]
    }),

    createProduct({
        id: "mango",
        name: "Mango",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/mango.webp"
    ]
    }),

    createProduct({
        id: "tjc-mango",
        name: "TJC Mango",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/tjc-mango.webp"
    ]
    }),

    createProduct({
        id: "watermelon",
        name: "Watermelon",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/watermelon.webp"
    ]
    }),

    createProduct({
        id: "banana",
        name: "Banana",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/banana.webp"
    ]
    }),

    createProduct({
        id: "red-lady-papaya",
        name: "Red Lady Papaya",
        category: "fruits",
        forms: fruitForms,
        images: [
        "assets/images/products/red-lady-papaya.webp"
    ]
    }),


    /* =====================================
       03. HERBS
    ===================================== */

    createProduct({
        id: "heen-bovitiya-herb",
        name: "Heen Bovitiya",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/heen-bovitiya-herb.webp"
        ]
    }),

    createProduct({
        id: "tebu-herb",
        name: "Tebu",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/tebu-herb.webp"
        ]
    }),

    createProduct({
        id: "gotukola",
        name: "Gotukola",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/gotukola.webp"
        ]
    }),

    createProduct({

        id: "dehydrated-curry-leaves",

        name: "Dehydrated Curry Leaves",

        category: "herbs",

        forms: [
            productForms.leaves
        ],

        description:
            "Dehydrated Curry Leaves are part of the GandTT Products herbal product portfolio for international business inquiries. Contact our team for product specifications, packaging and wholesale requirements.",

        featured: true,

        images: [
            "assets/images/products/dehydrated-curry-leaves.webp"
        ],

        market: "International business inquiries"

    }),

    createProduct({
        id: "pandan-leaves",
        name: "Pandan Leaves",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/pandan-leaves.webp"
        ]
    }),

    createProduct({
        id: "yaki-naran-herb",
        name: "Yaki Naran",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/yaki-naran-herb.webp"
        ]
    }),

    createProduct({
        id: "cinnamon",
        name: "Cinnamon",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/cinnamon.webp"
        ]
    }),

    createProduct({
        id: "lunuwila",
        name: "Lunuwila",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/lunuwila.webp"
        ]
    }),

    createProduct({
        id: "mint-leaves",
        name: "Mint Leaves",
        category: "herbs",
        forms: herbForms,
        images: [
            "assets/images/products/mint-leaves.webp"
        ]
    }),


    /* =====================================
       04. FLOWERS
    ===================================== */

    createProduct({
        id: "nil-manel",
        name: "Nil Manel",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/nil-manel.webp"
        ]
    }),

    createProduct({
        id: "nil-katarolu",
        name: "Nil Katarolu",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/nil-katarolu.webp"
        ]
    }),

    createProduct({
        id: "moringa-flower",
        name: "Moringa Flower",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/moringa-flower.webp"
        ]
    }),

    createProduct({
        id: "heen-bovitiya-flower",
        name: "Heen Bovitiya Flower",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/heen-bovitiya-flower.webp"
        ]
    }),

    createProduct({
        id: "tebu-flower",
        name: "Tebu Flower",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/tebu-flower.webp"
        ]
    }),

    createProduct({
        id: "yaki-naran-flower",
        name: "Yaki Naran Flower",
        category: "flowers",
        forms: flowerForms,
        images: [
            "assets/images/products/yaki-naran-flower.webp"
        ]
    }),


    /* =====================================
       05. NATURAL OILS
    ===================================== */

    createProduct({

        id: "pure-nil-manel-oil",

        name: "Pure Nil Manel Oil",

        category: "oils",

        forms: [
            productForms.oil
        ],

        description:
            "Pure Nil Manel Oil is a featured natural oil product from GandTT Products for international business inquiries. Contact our team to discuss product specifications, availability and commercial requirements.",

        featured: true,

        images: [
            "assets/images/products/pure-nil-manel-oil.webp"
        ],

        market: "International business inquiries"

    })


    /* =====================================
       06. HERBAL TEAS

       General category inquiries only
       until individual products are confirmed.
    ===================================== */

];


/* =========================================
   FIND PRODUCT BY ID
========================================= */

export function getProductById(id) {

    return products.find(
        product => product.id === id
    );

}


/* =========================================
   GET FEATURED PRODUCTS
========================================= */

export function getFeaturedProducts() {

    return products.filter(
        product => product.featured === true
    );

}


/* =========================================
   GET PRODUCTS BY CATEGORY
========================================= */

export function getProductsByCategory(category) {

    return products.filter(
        product => product.category === category
    );

}
