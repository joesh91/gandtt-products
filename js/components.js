
/* =========================================
   GANDTT PRODUCTS
   Shared Component Loader
========================================= */

async function loadComponent(selector, filePath) {

    const target = document.querySelector(selector);

    if (!target) {

        console.warn("Container not found:", selector);

        return;
    }

    try {

        console.log("Loading component:", filePath);

        const response = await fetch(filePath);

        if (!response.ok) {

            throw new Error(
                `HTTP error: ${response.status}`
            );

        }

        const html = await response.text();

        target.innerHTML = html;

        console.log("Component loaded:", filePath);

    } catch (error) {

        console.error(
            "Failed to load component:",
            filePath,
            error
        );

        target.textContent =
            "Unable to load website component.";

    }

}


export async function loadSharedComponents() {

    await Promise.all([

        loadComponent(
            "#siteHeader",
            "components/header.html"
        ),

        loadComponent(
            "#siteFooter",
            "components/footer.html"
        )

    ]);

}
