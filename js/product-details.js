
/* =========================================
   GANDTT PRODUCTS
   Dynamic Product Details
========================================= */

import {

    products,
    categories,
    getProductById

} from "../data/products.js";


import {

    renderProducts

} from "./products.js";


import {

    createProductWhatsAppLink

} from "./whatsapp.js";


import {

    escapeHTML

} from "./utilities.js";


/* =========================================
   RELATED PRODUCT SELECTION
========================================= */

function getRelatedProducts(currentProduct) {

    const sameCategory = products.filter(product =>

        product.category === currentProduct.category

        && product.id !== currentProduct.id

    );


    /* Natural oils have only one entry currently. */

    if (currentProduct.category === "oils") {

        return products

            .filter(product =>

                product.category === "flowers"

            )

            .slice(0, 3);

    }


    return sameCategory.slice(0, 3);

}


/* =========================================
   PRODUCT IMAGE GALLERY
========================================= */

function initProductGallery(container, product) {

    const mainImage =
        container.querySelector("#mainProductImage");

    if (!mainImage) {
        return;
    }


    const thumbnails =
        container.querySelectorAll(".product-thumbnail");


    function showFallback() {

        mainImage.classList.add("hidden");

        const fallback =
            container.querySelector("#detailImageFallback");

        fallback.classList.remove("hidden");

    }


    mainImage.addEventListener("error", showFallback);


    if (mainImage.complete && mainImage.naturalWidth === 0) {

        showFallback();

    }


    thumbnails.forEach(button => {

        button.addEventListener("click", () => {

            const index =
                Number(button.dataset.imageIndex);

            if (!product.images[index]) {
                return;
            }

            container.querySelector("#detailImageFallback")
                .classList.add("hidden");

            mainImage.classList.remove("hidden");

            mainImage.src = product.images[index];


            thumbnails.forEach(thumbnail => {

                thumbnail.setAttribute(

                    "aria-pressed",

                    String(thumbnail === button)

                );

            });

        });

    });

}


/* =========================================
   INITIALIZE PRODUCT DETAILS
========================================= */

export function initProductDetails() {

    const detailContainer =
        document.getElementById("productDetail");


    if (!detailContainer) {
        return;
    }


    /* Retrieve the requested product ID */

    const params =
        new URLSearchParams(window.location.search);

    const productId = params.get("id");


    /* Find matching product */

    const product = getProductById(productId);


    /* Handle invalid or missing product IDs */

    if (!product) {

        document.title =
            "Product Not Found | GandTT Products";

        detailContainer.innerHTML = `

            <div class="product-empty">

                <h1>Product Not Found</h1>

                <p>
                    The requested product could
                    not be located.
                </p>

                <a href="products.html"
                   class="btn btn--primary">

                    Return to Product Catalogue

                </a>

            </div>

        `;

        return;

    }


    /* Update browser title */

    document.title =
        `${product.name} | GandTT Products`;


    /* Update page description */

    const metaDescription =
        document.querySelector('meta[name="description"]');

    if (metaDescription) {

        metaDescription.content =
            product.description;

    }


    /* Update breadcrumb */

    document.getElementById("productBreadcrumb")
        .textContent = product.name;


    /* Generate display values */

    const name =
        escapeHTML(product.name);

    const category =
        escapeHTML(categories[product.category]);

    const description =
        escapeHTML(product.description);

    const id =
        encodeURIComponent(product.id);

    const whatsappLink =
        escapeHTML(createProductWhatsAppLink(product));


    /* Generate product form tags */

    const formsMarkup = product.forms

        .map(form => `

            <span class="product-form-tag">

                ${escapeHTML(form)}

            </span>

        `)

        .join("");


    /* Generate main product image */

    const imageMarkup = product.images.length

        ? `

            <img id="mainProductImage"
                 class="product-detail__image"
                 src="${escapeHTML(product.images[0])}"
                 alt="${name}">

            <div id="detailImageFallback"
                 class="product-image-placeholder hidden">

                Product photograph pending

            </div>

        `

        : `

            <div class="product-image-placeholder">

                Product photograph pending

            </div>

        `;


    /* Generate gallery thumbnails */

    const thumbnailsMarkup =

        product.images.length > 1

        ? `

            <div class="product-thumbnails">

                ${product.images.map((image, index) => `

                    <button type="button"
                            class="product-thumbnail"
                            data-image-index="${index}"
                            aria-label="View product image ${index + 1}"
                            aria-pressed="${index === 0}">

                        <img src="${escapeHTML(image)}"
                             alt="">

                    </button>

                `).join("")}

            </div>

        `

        : "";


    /* Optional technical specifications */

    const specificationEntries =
        Object.entries(product.specifications);


    const specificationsMarkup =

        specificationEntries.length > 0

        ? `

            <div class="product-detail__information">

                <h2>Product Specifications</h2>

                <dl>

                    ${specificationEntries.map(([key, value]) => `

                        <dt>${escapeHTML(key)}</dt>

                        <dd>${escapeHTML(value)}</dd>

                    `).join("")}

                </dl>

            </div>

        `

        : "";


    /* Render complete product details */

    detailContainer.innerHTML = `

        <div class="product-detail-grid">


            <div class="product-detail__visual">

                ${imageMarkup}

                ${thumbnailsMarkup}

            </div>


            <div class="product-detail__content">


                <span class="eyebrow">

                    ${category}

                </span>


                <h1 class="product-detail__title">

                    ${name}

                </h1>


                <p class="product-detail__description">

                    ${description}

                </p>


                <div class="product-detail__information">

                    <h2>Product Formats for Inquiry</h2>

                    <div class="product-form-tags">

                        ${formsMarkup}

                    </div>

                    <p>
                        Please confirm available formats
                        and quantities with our team.
                    </p>

                </div>


                <span class="product-detail__price">

                    ${escapeHTML(
                        product.price ?? "Pricing on request"
                    )}

                </span>


                <div class="product-detail__information">

                    <h2>Business Information</h2>

                    <p>

                        ${escapeHTML(
                            product.market
                            ?? "Commercial and wholesale inquiries"
                        )}

                    </p>

                    <p>

                        ${escapeHTML(
                            product.availability
                            ?? "Contact us to confirm availability."
                        )}

                    </p>

                </div>


                ${specificationsMarkup}


                <div class="product-detail__actions">

                    <a href="quotation.html?product=${id}"
                       class="btn btn--primary btn--lg">

                        Request a Quotation

                    </a>

                    <a href="${whatsappLink}"
                       class="btn btn--whatsapp btn--lg"
                       target="_blank"
                       rel="noopener noreferrer">

                        Inquire via WhatsApp

                    </a>

                </div>


                <div class="product-detail__actions">

                    <a href="products.html?category=${
                        encodeURIComponent(product.category)
                    }"
                       class="btn btn--outline">

                        &larr; Back to Category

                    </a>

                </div>

            </div>

        </div>

    `;


    /* Initialize product gallery */

    initProductGallery(detailContainer, product);


    /* Render related products */

    const relatedProducts =
        getRelatedProducts(product);


    if (relatedProducts.length > 0) {

        const relatedContainer =
            document.getElementById("relatedProducts");

        renderProducts(
            relatedContainer,
            relatedProducts
        );

        document.getElementById("relatedSection")
            .classList.remove("hidden");

    }

}
