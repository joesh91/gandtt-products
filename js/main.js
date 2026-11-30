
/* ========================================
   SAFE MODULE INITIALIZATION
======================================== */

async function safeInit(modulePath, functionName) {

    try {

        const module = await import(modulePath);

        const initializer = module[functionName];

        if (typeof initializer !== "function") {

            throw new Error(
                `Missing function: ${functionName}`
            );
        }

        await initializer();

    } catch (error) {

        console.error(
            `[GandTT] Failed to initialize ${functionName}:`,
            error
        );
    }
}


/* ========================================
   APPLICATION INITIALIZATION
======================================== */

async function initApp() {

    // Shared components must load first
    await safeInit(
        "./components.js",
        "loadSharedComponents"
    );

    // Shared navigation
    await safeInit(
        "./navigation.js",
        "initNavigation"
    );

    await safeInit(
        "./utilities.js",
        "setActiveNavigation"
    );

    await safeInit(
        "./utilities.js",
        "updateCopyrightYear"
    );


    // Product catalogue
    if (document.getElementById("productGrid")) {

        await safeInit(
            "./products.js",
            "initProducts"
        );
    }


    // Product details
    if (document.getElementById("productDetail")) {

        await safeInit(
            "./product-details.js",
            "initProductDetails"
        );
    }


    // Homepage featured products
    if (document.getElementById("featuredProducts")) {

        await safeInit(
            "./products.js",
            "initFeaturedProducts"
        );
    }


    // Gallery
    if (document.getElementById("galleryGrid")) {

        await safeInit(
            "./gallery.js",
            "initGallery"
        );
    }


    // Contact form
    if (document.getElementById("contactForm")) {

        await safeInit(
            "./forms.js",
            "initContactForm"
        );
    }


    // Quotation form
    if (document.getElementById("quotationForm")) {

        await safeInit(
            "./forms.js",
            "initQuotationForm"
        );
    }


    // Global WhatsApp button
    await safeInit(
        "./whatsapp.js",
        "initFloatingWhatsApp"
    );

    console.log(
        "[GandTT] Application initialization finished. " +
        "Check the console for any feature errors."
    );
}


/* ========================================
   START APPLICATION
======================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initApp
    );

} else {

    initApp();
}
