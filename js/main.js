
/* =========================================
   GANDTT PRODUCTS
   Main Application Entry Point
========================================= */

import {
    loadSharedComponents
} from "./components.js";

import {
    initNavigation
} from "./navigation.js";

import {
    updateCopyrightYear,
    setActiveNavigation
} from "./utilities.js";


/* =========================================
   SAFE FEATURE INITIALIZATION
========================================= */

async function initializeFeature(name, initializer) {

    try {

        await initializer();

        console.log(
            `${name} initialized successfully.`
        );

    } catch (error) {

        console.error(
            `${name} initialization failed:`,
            error
        );

    }

}


/* =========================================
   INITIALIZE APPLICATION
========================================= */

async function initApp() {


    /* Load shared website components first */

    await initializeFeature(
        "Shared components",
        loadSharedComponents
    );


    /* Initialize global functionality */

    await initializeFeature(
        "Navigation",
        initNavigation
    );

    await initializeFeature(
        "Active navigation",
        setActiveNavigation
    );

    await initializeFeature(
        "Copyright year",
        updateCopyrightYear
    );


    /* Initialize gallery only when required */

    if (document.getElementById("galleryGrid")) {

        await initializeFeature("Gallery", async () => {

            const module = await import("./gallery.js");

            await module.initGallery();

        });

    }


    /* Initialize product catalogue */

    if (document.getElementById("productGrid")) {

        await initializeFeature("Product catalogue", async () => {

            const module = await import("./products.js");

            await module.initProducts();

        });

    }


    /* Initialize product details */

    if (document.getElementById("productDetail")) {

        await initializeFeature("Product details", async () => {

            const module = await import("./product-details.js");

            await module.initProductDetails();

        });

    }


    /* Initialize homepage featured products */

    if (document.getElementById("featuredProducts")) {

        await initializeFeature("Featured products", async () => {

            const module = await import("./products.js");

            await module.initFeaturedProducts();

        });

    }


    /* =====================================
       PHASE 06 - CONTACT FORM
    ===================================== */

    if (document.getElementById("contactForm")) {

        await initializeFeature("Contact form", async () => {

            const module = await import("./forms.js");

            await module.initContactForm();

        });

    }


    /* =====================================
       PHASE 06 - QUOTATION FORM
    ===================================== */

    if (document.getElementById("quotationForm")) {

        await initializeFeature("Quotation form", async () => {

            const module = await import("./forms.js");

            await module.initQuotationForm();

        });

    }


    /* =====================================
       PHASE 06 - FLOATING WHATSAPP
    ===================================== */

    await initializeFeature("Floating WhatsApp", async () => {

        const module = await import("./whatsapp.js");

        await module.initFloatingWhatsApp();

    });


    /* Application initialization completed */

    console.log(
        "GandTT Products initialization completed."
    );

}


/* =========================================
   WAIT FOR DOCUMENT
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initApp
    );

} else {

    initApp();

}
