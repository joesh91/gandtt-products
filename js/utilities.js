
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


/**
 * Highlights the navigation link for the current page.
 */

export function setActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() || "index.html";


    const navigationLinks =
        document.querySelectorAll("#siteHeader nav a[href]");


    navigationLinks.forEach(link => {

        const linkUrl = new URL(
            link.href,
            window.location.href
        );

        const linkPage =
            linkUrl.pathname.split("/").pop()
            || "index.html";


        const isActive =
            linkUrl.origin === window.location.origin
            && linkPage === currentPage;


        link.classList.toggle("active", isActive);


        if (isActive) {

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

export function escapeHTML(value) {

    return String(value ?? "")

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#39;");

}
