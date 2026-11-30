
const WHATSAPP_NUMBER = "94769131619";


/* ========================================
   GENERATE WHATSAPP LINK
======================================== */

export function createWhatsAppLink(message) {

    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}


/* ========================================
   PRODUCT-SPECIFIC WHATSAPP LINK
======================================== */

export function createProductWhatsAppLink(product) {

    const message = product.inquiryMessage
        .replace(/\s+/g, " ")
        .trim();

    return createWhatsAppLink(message);
}


/* ========================================
   FLOATING WHATSAPP BUTTON
======================================== */

export function initFloatingWhatsApp() {

    // Prevent duplicate buttons
    if (document.getElementById("floatingWhatsApp")) {
        return;
    }

    const message =
        "Hello GandTT Products, I would like to make a business inquiry.";

    const button = document.createElement("a");

    button.id = "floatingWhatsApp";

    button.className = "floating-whatsapp";

    button.href = createWhatsAppLink(message);

    button.target = "_blank";

    button.rel = "noopener noreferrer";

    button.setAttribute(
        "aria-label",
        "Contact GandTT Products via WhatsApp"
    );

    button.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5
                     8.4 8.4 0 0 1-4-.99L3 21l1.99-5.5
                     a8.4 8.4 0 0 1-.99-4
                     A8.5 8.5 0 0 1 12.5 3
                     h.5a8.5 8.5 0 0 1 8 8v.5Z"/>

            <path d="M9 9h.01M12 12h.01M15 15h.01"/>

        </svg>

        <span>WhatsApp</span>
    `;

    document.body.appendChild(button);
}
