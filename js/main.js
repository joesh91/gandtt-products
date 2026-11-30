
/* =========================================
   GANDTT PRODUCTS
   Main Application Entry Point
========================================= */

import { initNavigation } from "./navigation.js";

import { updateCopyrightYear } from "./utilities.js";


function initApp() {

    // Initialize responsive navigation

    initNavigation();


    // Update footer copyright year

    updateCopyrightYear();


    console.log(
        "GandTT Products initialized successfully."
    );

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initApp
    );

} else {

    initApp();

}
