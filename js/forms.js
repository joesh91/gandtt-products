
import {
    products,
    categories,
    getProductById
} from "../data/products.js";

import {
    createWhatsAppLink
} from "./whatsapp.js";


const BUSINESS_EMAIL = "info@gandttproducts.lk";


/* ========================================
   COLLECT FORM VALUES
======================================== */

function getFormValues(form) {

    const formData = new FormData(form);

    const values = Object.fromEntries(
        formData.entries()
    );

    for (const key of Object.keys(values)) {

        if (typeof values[key] === "string") {
            values[key] = values[key].trim();
        }
    }

    return values;
}


/* ========================================
   FORM VALIDATION
======================================== */

function validateForm(form) {

    const requiredFields = form.querySelectorAll(
        "input[required], textarea[required]"
    );

    requiredFields.forEach(field => {

        if (field.type === "checkbox") {
            return;
        }

        field.setCustomValidity("");

        if (!field.value.trim()) {

            field.setCustomValidity(
                "Please complete this field."
            );

        } else if (
            field.minLength > 0 &&
            field.value.trim().length < field.minLength
        ) {

            field.setCustomValidity(
                `Please enter at least ${field.minLength} characters.`
            );
        }
    });

    return form.reportValidity();
}


/* ========================================
   GENERATE EMAIL LINK
======================================== */

function createEmailLink(subject, message) {

    const encodedSubject = encodeURIComponent(subject);

    const encodedMessage = encodeURIComponent(message);

    return `mailto:${BUSINESS_EMAIL}?subject=${encodedSubject}&body=${encodedMessage}`;
}


/* ========================================
   OPEN COMMUNICATION APPLICATION
======================================== */

function openInquiry(channel, subject, message, status) {

    if (channel === "whatsapp") {

        const url = createWhatsAppLink(message);

        status.textContent =
            "Review your inquiry in WhatsApp and press Send.";

        window.location.href = url;

    } else {

        const url = createEmailLink(subject, message);

        status.textContent =
            "Review and send the inquiry in your email application. " +
            "If it does not open, contact info@gandttproducts.lk directly.";

        window.location.href = url;
    }
}


/* ========================================
   CONTACT FORM
======================================== */

export function initContactForm() {

    const form = document.getElementById("contactForm");

    const status = document.getElementById("contactStatus");

    if (!form || !status) {
        return;
    }

    // Clear custom validation when the user edits a field
    form.addEventListener("input", event => {

        if (typeof event.target.setCustomValidity === "function") {
            event.target.setCustomValidity("");
        }
    });

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!validateForm(form)) {
            return;
        }

        const data = getFormValues(form);

        const channel = event.submitter?.value || "email";

        const subject =
            `GandTT Products - ${data.subject}`;

        const message = [
            "Hello GandTT Products,",
            "",
            "I would like to make a business inquiry.",
            "",
            "CONTACT INFORMATION",
            `Full Name: ${data.fullName}`,
            `Email: ${data.email}`,
            `Company: ${data.company || "Not specified"}`,
            `Telephone: ${data.phone || "Not specified"}`,
            `Subject: ${data.subject}`,
            "",
            "MESSAGE",
            data.message,
            "",
            "Thank you."
        ].join("\n");

        openInquiry(
            channel,
            subject,
            message,
            status
        );
    });
      enableForm(form); // NEW LINE
}


/* ========================================
   QUOTATION FORM
======================================== */

export function initQuotationForm() {

    const form = document.getElementById("quotationForm");

    if (!form) {
        return;
    }

    const categorySelect =
        document.getElementById("quoteCategory");

    const productSelect =
        document.getElementById("quoteProduct");

    const formatSelect =
        document.getElementById("quoteFormat");

    const quantityInput =
        document.getElementById("quoteQuantity");

    const unitSelect =
        document.getElementById("quoteUnit");

    const status =
        document.getElementById("quotationStatus");

    if (
        !categorySelect ||
        !productSelect ||
        !formatSelect ||
        !quantityInput ||
        !unitSelect ||
        !status
    ) {
        console.error("Quotation form elements are missing.");
        return;
    }


    /* ------------------------------------
       POPULATE CATEGORIES
    ------------------------------------ */

    function populateCategories() {

        for (const [key, label] of Object.entries(categories)) {

            categorySelect.add(
                new Option(label, key)
            );
        }
    }


    /* ------------------------------------
       POPULATE PRODUCTS
    ------------------------------------ */

    function populateProducts(category) {

        productSelect.replaceChildren(
            new Option("Select product", "")
        );

        productSelect.disabled = !category;

        if (!category) {

            productSelect.replaceChildren(
                new Option("Select category first", "")
            );

            populateFormats("");

            return;
        }

        const categoryProducts = products.filter(
            product => product.category === category
        );

        categoryProducts.forEach(product => {

            productSelect.add(
                new Option(product.name, product.id)
            );
        });

        // General inquiry option, including herbal teas
        productSelect.add(
            new Option(
                "Other / General category inquiry",
                "general-inquiry"
            )
        );

        if (categoryProducts.length === 0) {

            productSelect.value = "general-inquiry";
        }

        populateFormats(productSelect.value);
    }


    /* ------------------------------------
       POPULATE PRODUCT FORMATS
    ------------------------------------ */

    function populateFormats(productId) {

        formatSelect.replaceChildren(
            new Option("To be discussed", "")
        );

        const product = getProductById(productId);

        if (!product) {
            return;
        }

        product.forms.forEach(format => {

            formatSelect.add(
                new Option(format, format)
            );
        });
    }


    /* ------------------------------------
       READ URL PARAMETERS
    ------------------------------------ */

    function applyURLSelection() {

        const params = new URLSearchParams(
            window.location.search
        );

        const productId = params.get("product");

        const category = params.get("category");

        const selectedProduct = getProductById(productId);

        // Product ID takes priority
        if (selectedProduct) {

            categorySelect.value =
                selectedProduct.category;

            populateProducts(
                selectedProduct.category
            );

            productSelect.value =
                selectedProduct.id;

            populateFormats(
                selectedProduct.id
            );

            return;
        }

        // Otherwise use the category parameter
        if (
            category &&
            Object.hasOwn(categories, category)
        ) {

            categorySelect.value = category;

            populateProducts(category);
        }
    }


    /* ------------------------------------
       EVENT LISTENERS
    ------------------------------------ */

    categorySelect.addEventListener("change", () => {

        populateProducts(categorySelect.value);
    });

    productSelect.addEventListener("change", () => {

        populateFormats(productSelect.value);
    });

    form.addEventListener("input", event => {

        if (typeof event.target.setCustomValidity === "function") {
            event.target.setCustomValidity("");
        }
    });


    /* ------------------------------------
       QUANTITY VALIDATION
    ------------------------------------ */

    function validateQuantity() {

        unitSelect.setCustomValidity("");
        quantityInput.setCustomValidity("");

        const hasQuantity = quantityInput.value !== "";

        const hasUnit = unitSelect.value !== "";

        if (hasQuantity && !hasUnit) {

            unitSelect.setCustomValidity(
                "Please select a quantity unit."
            );

            return unitSelect.reportValidity();
        }

        if (!hasQuantity && hasUnit) {

            quantityInput.setCustomValidity(
                "Please enter your estimated quantity."
            );

            return quantityInput.reportValidity();
        }

        return true;
    }

    function clearQuantityValidation() {

        unitSelect.setCustomValidity("");
        quantityInput.setCustomValidity("");
    }

    quantityInput.addEventListener(
        "input",
        clearQuantityValidation
    );

    unitSelect.addEventListener(
        "change",
        clearQuantityValidation
    );


    /* ------------------------------------
       PROCESS QUOTATION
    ------------------------------------ */

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!validateForm(form) || !validateQuantity()) {
            return;
        }

        const data = getFormValues(form);

        const channel = event.submitter?.value || "email";

        const product = getProductById(data.product);

        const productName = product
            ? product.name
            : "General category inquiry";

        const categoryName =
            categories[data.category] || "Not specified";

        const quantity = data.quantity
            ? `${data.quantity} ${data.unit}`
            : "To be discussed";

        const subject =
            `Quotation Inquiry - ${productName}`;

        const message = [
            "Hello GandTT Products,",
            "",
            "I would like to request a business quotation.",
            "",
            "01. BUSINESS INFORMATION",
            `Full Name: ${data.fullName}`,
            `Company: ${data.company}`,
            `Email: ${data.email}`,
            `Telephone: ${data.phone || "Not specified"}`,
            `Destination Country: ${data.country}`,
            `Business Type: ${data.businessType}`,
            "",
            "02. PRODUCT REQUIREMENTS",
            `Category: ${categoryName}`,
            `Product: ${productName}`,
            `Preferred Format: ${data.format || "To be discussed"}`,
            `Estimated Quantity: ${quantity}`,
            `Packaging: ${data.packaging || "To be discussed"}`,
            "",
            "03. ADDITIONAL REQUIREMENTS",
            data.message || "None specified.",
            "",
            "Please provide availability, specifications,",
            "pricing and applicable commercial terms.",
            "",
            "Thank you."
        ].join("\n");

        openInquiry(
            channel,
            subject,
            message,
            status
        );
    });


    /* ------------------------------------
       INITIALIZE FORM
    ------------------------------------ */

    populateCategories();

    applyURLSelection();

    enableForm(form); // NEW LINE
}

function enableForm(form) {

    form.querySelectorAll(
        'button[type="submit"]'
    ).forEach(button => {

        button.disabled = false;
    });

    form.removeAttribute("inert");
}