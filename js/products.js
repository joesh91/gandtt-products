
/* =========================================
   GANDTT PRODUCTS
   Product Rendering Module
========================================= */

import {
    products,
    categories,
    productForms,
    getFeaturedProducts
} from "../data/products.js";

import { filterProducts } from "./filters.js";

import { escapeHTML } from "./utilities.js";


/* =========================================
   CREATE INDIVIDUAL PRODUCT CARD
========================================= */

export function createProductCard(product) {

    const id = encodeURIComponent(product.id);

    const name = escapeHTML(product.name);

    const category = escapeHTML(
        categories[product.category]
    );

    const description = escapeHTML(
        product.description
    );

    const price = escapeHTML(
        product.price ?? "Pricing on request"
    );

    const imageMarkup = product.images.length > 0

        ? `
            <img
                src="${escapeHTML(product.images[0])}"
                alt="${name}"
                loading="lazy"
                decoding="async"
                class="product-card__image">

            <div class="product-image-placeholder hidden">
                Product photograph pending
            </div>
        `

        : `
            <div class="product-image-placeholder">
                Product photograph pending
            </div>
        `;

    const formsMarkup = product.forms.map(form => `

        <span class="product-form-tag">
            ${escapeHTML(form)}
        </span>

    `).join("");

    return `

        <article class="product-card">

            <div class="product-card__media">

                ${imageMarkup}

                ${product.featured ? `
                    <span class="product-card__tag">
                        Featured
                    </span>
                ` : ""}

            </div>

            <div class="product-card__body">

                <span class="product-card__category">
                    ${category}
                </span>

                <h3 class="product-card__title">
                    ${name}
                </h3>

                <p class="product-card__description">
                    ${description}
                </p>

                <div class="product-form-tags">
                    ${formsMarkup}
                </div>

                <span class="product-card__price">
                    ${price}
                </span>

                <div class="product-card__actions">

                    <a href="product-details.html?id=${id}"
                       class="btn btn--primary">
                        View Product
                    </a>

                    <a href="quotation.html?product=${id}"
                       class="btn btn--outline">
                        Inquire
                    </a>

                </div>

            </div>

        </article>

    `;

}


/* =========================================
   RENDER MULTIPLE PRODUCTS
========================================= */

export function renderProducts(container, productList) {

    if (!container) {
        return;
    }

    container.innerHTML = productList

        .map(product => createProductCard(product))

        .join("");

    container.querySelectorAll(".product-card__image")
        .forEach(image => {

            function showFallback() {

                image.classList.add("hidden");

                const fallback = image.parentElement
                    .querySelector(".product-image-placeholder");

                if (fallback) {
                    fallback.classList.remove("hidden");
                }

            }

            image.addEventListener("error", showFallback);

            if (image.complete && image.naturalWidth === 0) {
                showFallback();
            }

        });

}


/* =========================================
   INITIALIZE HOMEPAGE FEATURED PRODUCTS
========================================= */

export function initFeaturedProducts() {

    const container =
        document.getElementById("featuredProducts");

    if (!container) {
        return;
    }

    renderProducts(
        container,
        getFeaturedProducts()
    );

}


/* =========================================
   INITIALIZE PRODUCT CATALOGUE
========================================= */

export function initProducts() {

    const productGrid =
        document.getElementById("productGrid");

    if (!productGrid) {
        return;
    }

    const searchInput =
        document.getElementById("productSearch");

    const categoryFilter =
        document.getElementById("categoryFilter");

    const formFilter =
        document.getElementById("formFilter");

    const sortFilter =
        document.getElementById("sortFilter");

    const resetButton =
        document.getElementById("resetFilters");

    const productCount =
        document.getElementById("productCount");

    const emptyState =
        document.getElementById("productEmpty");

    const emptyMessage =
        document.getElementById("productEmptyMessage");


    /* Validate required elements */

    if (
        !searchInput ||
        !categoryFilter ||
        !formFilter ||
        !sortFilter ||
        !resetButton ||
        !productCount ||
        !emptyState ||
        !emptyMessage
    ) {

        console.error(
            "Product catalogue elements are missing."
        );

        return;

    }


    /* Generate category options */

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    Object.entries(categories).forEach(([value, label]) => {

        categoryFilter.add(
            new Option(label, value)
        );

    });


    /* Generate product form options */

    formFilter.innerHTML =
        '<option value="all">All Formats</option>';

    Object.values(productForms).forEach(form => {

        formFilter.add(
            new Option(form, form)
        );

    });


    /* Read category from URL */

    const params =
        new URLSearchParams(window.location.search);

    const initialCategory =
        params.get("category");

    if (Object.hasOwn(categories, initialCategory)) {

        categoryFilter.value = initialCategory;

    }


    /* Update product catalogue */

    function updateCatalogue() {

        const selectedCategory =
            categoryFilter.value;

        const filteredProducts = filterProducts(

            products,

            {
                search: searchInput.value,
                category: selectedCategory,
                form: formFilter.value,
                sort: sortFilter.value
            }

        );

        renderProducts(
            productGrid,
            filteredProducts
        );

        productCount.textContent =
            `Showing ${filteredProducts.length} of ${products.length} products`;

        const hasProducts =
            filteredProducts.length > 0;

        productGrid.classList.toggle(
            "hidden",
            !hasProducts
        );

        emptyState.classList.toggle(
            "hidden",
            hasProducts
        );

        emptyMessage.textContent =

            selectedCategory === "teas"

            ? "Contact our team to discuss herbal tea requirements and availability."

            : "Try another search or change your filters.";


        const inquiryLink =
            emptyState.querySelector("a");

        if (inquiryLink) {

            inquiryLink.href =

                selectedCategory === "all"

                ? "quotation.html"

                : `quotation.html?category=${encodeURIComponent(selectedCategory)}`;

        }


        /* Update category in URL */

        const url = new URL(window.location.href);

        if (selectedCategory === "all") {

            url.searchParams.delete("category");

        } else {

            url.searchParams.set(
                "category",
                selectedCategory
            );

        }

        window.history.replaceState(
            null,
            "",
            url
        );

    }


    /* Event listeners */

    searchInput.addEventListener(
        "input",
        updateCatalogue
    );

    categoryFilter.addEventListener(
        "change",
        updateCatalogue
    );

    formFilter.addEventListener(
        "change",
        updateCatalogue
    );

    sortFilter.addEventListener(
        "change",
        updateCatalogue
    );


    /* Reset filters */

    resetButton.addEventListener("click", () => {

        searchInput.value = "";

        categoryFilter.value = "all";

        formFilter.value = "all";

        sortFilter.value = "default";

        updateCatalogue();

    });


    /* Initial rendering */

    updateCatalogue();

}
