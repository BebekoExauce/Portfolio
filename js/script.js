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


// =========================
// PROJECT MODAL
// =========================

const modal = document.getElementById("projectModal");
const closeModal = document.querySelector(".close-modal");

if (modal && closeModal) {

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
            document.getElementById("modal-image").src = image.src;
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
            modal.style.display = "flex";

        });

    });

    closeModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

    window.addEventListener("click", (e) => {

        if (e.target === modal) {

            modal.style.display = "none";

        }

    });

}


// =========================
// IMAGE VIEWER
// =========================

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.querySelector(".close-viewer");

document.querySelectorAll(".preview-btn").forEach(button => {

    button.addEventListener("click", (e) => {

        e.preventDefault();
        e.stopPropagation();

        const image = button.dataset.image;

        viewerImage.src = image;

        imageViewer.style.display = "flex";

    });

});

closeViewer.addEventListener("click", () => {

    imageViewer.style.display = "none";

});

imageViewer.addEventListener("click", (e) => {

    if (e.target === imageViewer) {

        imageViewer.style.display = "none";

    }

});
/*==========================
MOBILE MENU
==========================*/

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click",()=>{

navLinks.classList.toggle("active");

if(navLinks.classList.contains("active")){

menuToggle.innerHTML="✕";

}else{

menuToggle.innerHTML="☰";

}

});

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

menuToggle.innerHTML="☰";

});

});