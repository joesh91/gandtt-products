
/* =========================================
   GANDTT PRODUCTS
   Gallery Functionality
========================================= */

export function initGallery() {

    const galleryGrid =
        document.getElementById("galleryGrid");

    const lightbox =
        document.getElementById("galleryLightbox");


    // Stop if this is not the gallery page.

    if (!galleryGrid || !lightbox) {
        return;
    }


    // Select gallery elements.

    const filterButtons =
        document.querySelectorAll(".gallery-filter");

    const galleryItems =
        Array.from(
            galleryGrid.querySelectorAll(".gallery-item")
        );

    const emptyMessage =
        document.getElementById("galleryEmpty");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxCaption =
        document.getElementById("lightboxCaption");

    const closeButton =
        document.getElementById("lightboxClose");

    const previousButton =
        document.getElementById("lightboxPrevious");

    const nextButton =
        document.getElementById("lightboxNext");


    // Gallery state.

    let visibleItems = [...galleryItems];

    let currentIndex = 0;

    let lastFocusedItem = null;


    /* =====================================
       FILTER GALLERY
    ===================================== */

    function filterGallery(category) {

        visibleItems = [];

        galleryItems.forEach(item => {

            const matches =
                category === "all"
                || item.dataset.category === category;


            item.classList.toggle(
                "hidden",
                !matches
            );


            if (matches) {

                visibleItems.push(item);

            }

        });


        emptyMessage.classList.toggle(
            "hidden",
            visibleItems.length > 0
        );

    }


    /* =====================================
       FILTER BUTTON EVENTS
    ===================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(filterButton => {

                const isActive =
                    filterButton === button;

                filterButton.classList.toggle(
                    "active",
                    isActive
                );

                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });


            filterGallery(button.dataset.filter);

        });

    });


    /* =====================================
       DISPLAY LIGHTBOX IMAGE
    ===================================== */

    function showImage(index) {

        if (visibleItems.length === 0) {
            return;
        }


        currentIndex = (

            index + visibleItems.length

        ) % visibleItems.length;


        const item =
            visibleItems[currentIndex];

        const image =
            item.querySelector("img");

        const caption =
            item.querySelector(".gallery-item__caption");


        lightboxImage.src = image.currentSrc || image.src;

        lightboxImage.alt = image.alt;

        lightboxCaption.textContent =
            caption.textContent.trim();


        previousButton.disabled =
            visibleItems.length <= 1;

        nextButton.disabled =
            visibleItems.length <= 1;

    }


    /* =====================================
       OPEN LIGHTBOX
    ===================================== */

    function openLightbox(item) {

        const index = visibleItems.indexOf(item);

        if (index === -1) {
            return;
        }

        lastFocusedItem = item;

        showImage(index);

        lightbox.showModal();

        document.body.classList.add(
            "lightbox-open"
        );

        closeButton.focus();

    }


    /* =====================================
       CLOSE LIGHTBOX
    ===================================== */

    function closeLightbox() {

        lightbox.close();

    }


    /* =====================================
       GALLERY ITEM EVENTS
    ===================================== */

    galleryItems.forEach(item => {

        item.addEventListener("click", () => {

            openLightbox(item);

        });

    });


    /* =====================================
       LIGHTBOX CONTROL EVENTS
    ===================================== */

    closeButton.addEventListener(
        "click",
        closeLightbox
    );

    previousButton.addEventListener(
        "click",
        () => showImage(currentIndex - 1)
    );

    nextButton.addEventListener(
        "click",
        () => showImage(currentIndex + 1)
    );


    /* Close when clicking the backdrop. */

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    /* Keyboard navigation. */

    lightbox.addEventListener("keydown", event => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showImage(currentIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            showImage(currentIndex + 1);

        }

    });


    /* Cleanup after closing, including Escape. */

    lightbox.addEventListener("close", () => {

        document.body.classList.remove(
            "lightbox-open"
        );

        if (lastFocusedItem) {

            lastFocusedItem.focus();

        }

    });

}
