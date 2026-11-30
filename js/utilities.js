
/* =========================================
   GANDTT PRODUCTS
   Utility Functions
========================================= */


/**
 * Updates the footer copyright year.
 */

export function updateCopyrightYear() {

    const yearElement =
        document.getElementById("currentYear");

    if (!yearElement) {
        return;
    }

    const currentYear =
        new Date().getFullYear();

    yearElement.textContent = currentYear;

}
