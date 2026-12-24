// =========================
// PROJECT FILTER
// =========================

const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            }

            else if (card.classList.contains(filter)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});


// Shared overlay controls: escape, keyboard access, and background scroll lock.
let previousFocus = null;
let previousOverflow = "";
const showOverlay = (element, close) => {
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.style.display = "flex";
    close.focus();
};
const hideOverlay = element => {
    if (element.style.display !== "flex") return;
    element.style.display = "none";
    document.body.style.overflow = previousOverflow;
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
};
const keyboardButton = (element, label) => {
    element.setAttribute("role", "button");
    element.setAttribute("tabindex", "0");
    element.setAttribute("aria-label", label);
    element.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            element.click();
        }
    });
};

// =========================
// PROJECT MODAL
// =========================

const modal = document.getElementById("projectModal");
const closeModal = document.querySelector(".close-modal");

if (modal && closeModal) {
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "modal-title");
    keyboardButton(closeModal, "Close project details");

    document.querySelectorAll(".project-card").forEach(card => {

        card.addEventListener("click", (e) => {

            // Si on clique sur View Project ou View Resume,
            // on ne lance PAS cette modal.
            if (e.target.closest("a")) return;

            const image = card.querySelector("img");
            const title = card.querySelector("h3");
            const description = card.querySelector("p");
            if (!image || !title || !description) return;

            document.getElementById("modal-title").innerText = title.innerText;
            document.getElementById("modal-description").innerText = description.innerText;
            const fullPreview = card.querySelector(".preview-btn");
            document.getElementById("modal-image").src = fullPreview?.dataset.image || image.src;
            const tags = document.getElementById("modal-tech");
            tags.replaceChildren(...Array.from(card.querySelectorAll(".tech-stack span"), span => span.cloneNode(true)));

            const setModalLink = (id, selector) => {
                const target = document.getElementById(id);
                const source = card.querySelector(selector);
                const href = source && source.getAttribute("href");
                if (href && href !== "#") target.setAttribute("href", href);
                else target.removeAttribute("href");
                target.hidden = !href || href === "#";
            };
            setModalLink("modal-demo", ".demo-btn:not(.preview-btn)");
            setModalLink("modal-github", ".github-btn");
            showOverlay(modal, closeModal);

        });

    });

    closeModal.addEventListener("click", () => {

        hideOverlay(modal);

    });

    window.addEventListener("click", (e) => {

        if (e.target === modal) {

            hideOverlay(modal);

        }

    });

}


// =========================
// IMAGE VIEWER
// =========================

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.querySelector(".close-viewer");
imageViewer.setAttribute("role", "dialog");
imageViewer.setAttribute("aria-modal", "true");
imageViewer.setAttribute("aria-label", "Full project preview");
keyboardButton(closeViewer, "Close full preview");

document.querySelectorAll(".preview-btn").forEach(button => {

    button.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        const image = button.dataset.image;

        viewerImage.src = image;

        showOverlay(imageViewer, closeViewer);

    });

});

closeViewer.addEventListener("click", () => {

    hideOverlay(imageViewer);

});

imageViewer.addEventListener("click", (e) => {

    if (e.target === imageViewer) {

        hideOverlay(imageViewer);

    }

});
/*==========================
MOBILE MENU
==========================*/

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");
keyboardButton(menuToggle, "Toggle navigation");
menuToggle.setAttribute("aria-controls", "nav-links");
menuToggle.setAttribute("aria-expanded", "false");

menuToggle.addEventListener("click",()=>{

navLinks.classList.toggle("active");

if(navLinks.classList.contains("active")){

menuToggle.innerHTML="✕";
menuToggle.setAttribute("aria-expanded", "true");

}else{

menuToggle.innerHTML="☰";
menuToggle.setAttribute("aria-expanded", "false");

}

});

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

menuToggle.innerHTML="☰";
menuToggle.setAttribute("aria-expanded", "false");

});

});

window.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (imageViewer.style.display === "flex") hideOverlay(imageViewer);
    else if (modal.style.display === "flex") hideOverlay(modal);
    else if (navLinks.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.focus();
    }
});
