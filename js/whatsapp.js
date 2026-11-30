
/* =========================================
   GANDTT PRODUCTS
   WhatsApp Inquiry Utilities
========================================= */

const WHATSAPP_NUMBER = "94769131619";


export function createWhatsAppLink(message) {

    const encodedMessage =
        encodeURIComponent(message);

    return (

        `https://wa.me/${WHATSAPP_NUMBER}`

        + `?text=${encodedMessage}`

    );

}


export function createProductWhatsAppLink(product) {

    const message =

        product.inquiryMessage
            .replace(/\s+/g, " ")
            .trim();

    return createWhatsAppLink(message);

}
