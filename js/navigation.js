
/* =========================================
   GANDTT PRODUCTS
   Navigation Module
========================================= */

export function initNavigation() {

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");


    // Prevent errors on pages without navigation

    if (!navToggle || !navMenu) {
        return;
    }


    // Desktop breakpoint

    const desktopMediaQuery =
        window.matchMedia("(min-width: 1025px)");


    // Open the mobile navigation

    function openMenu() {

        navMenu.classList.add("is-open");

        navToggle.setAttribute(
            "aria-expanded", "true"
        );

        navToggle.setAttribute(
            "aria-label", "Close navigation menu"
        );

    }


    // Close the mobile navigation

    function closeMenu() {

        navMenu.classList.remove("is-open");

        navToggle.setAttribute(
            "aria-expanded", "false"
        );

        navToggle.setAttribute(
            "aria-label", "Open navigation menu"
        );

    }


    // Toggle the navigation

    function toggleMenu() {

        const isOpen =
            navToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    }


    // Hamburger button click

    navToggle.addEventListener("click", toggleMenu);


    // Close when a navigation link is clicked

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close when clicking outside the navigation

    document.addEventListener("click", event => {

        const clickedInsideMenu =
            navMenu.contains(event.target);

        const clickedToggle =
            navToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            closeMenu();

        }

    });


    // Close using the Escape key

    document.addEventListener("keydown", event => {

        const isOpen =
            navToggle.getAttribute("aria-expanded") === "true";

        if (event.key === "Escape" && isOpen) {

            closeMenu();

            navToggle.focus();

        }

    });


    // Reset mobile menu when entering desktop mode

    desktopMediaQuery.addEventListener("change", event => {

        if (event.matches) {

            closeMenu();

        }

    });

}
