
/* =========================================
   1. AUTOMATISK COPYRIGHT ÅRSTAL
========================================= */

const copyrightYear = document.querySelector("#copyright-year");

if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}


/* =========================================
   2. MOBILMENU
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Luk menu når man klikker på et link

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   3. ISVARIANTER - MOUSE DRAG
========================================= */

const flavorSlider = document.querySelector(".flavor-slider");

if (flavorSlider) {

    let isDragging = false;
    let startX = 0;
    let scrollStart = 0;

    flavorSlider.addEventListener("mousedown", (event) => {

        isDragging = true;

        startX = event.pageX;
        scrollStart = flavorSlider.scrollLeft;

    });

    flavorSlider.addEventListener("mouseleave", () => {

        isDragging = false;

    });

    flavorSlider.addEventListener("mouseup", () => {

        isDragging = false;

    });

    flavorSlider.addEventListener("mousemove", (event) => {

        if (!isDragging) return;

        event.preventDefault();

        const distance = event.pageX - startX;

        flavorSlider.scrollLeft = scrollStart - distance;

    });

}


/* =========================================
   4. AUTOMATISK GALLERY SLIDER
========================================= */

const galleryTrack = document.querySelector(".gallery-track");

if (galleryTrack) {

    // Kopiér billederne, så animationen kan loope
    // uden et synligt hop.

    const originalItems = Array.from(galleryTrack.children);

    originalItems.forEach(item => {

        const clone = item.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");

        galleryTrack.appendChild(clone);

    });

}

/* =========================================
   ACTIVE NAVIGATION
========================================= */

const navLinks = document.querySelectorAll(".navigation a");

function updateActiveNav() {
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        const href = link.getAttribute("href");

        let isActive = false;

        if (currentPage === "udvalg.html") {
            isActive = href === "udvalg.html";
        } else {
            const sections = [
                document.querySelector("#home"),
                document.querySelector("#udvalg"),
                document.querySelector("#omos"),
                document.querySelector("#kontakt")
            ].filter(Boolean);

            let currentSection = "home";
            const activationPoint = window.innerHeight * 0.35;

            sections.forEach(section => {
                if (section.getBoundingClientRect().top <= activationPoint) {
                    currentSection = section.id;
                }
            });

            isActive = href === `#${currentSection}` ||
                href === `index.html#${currentSection}`;
        }

        link.classList.toggle("active", isActive);
    });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav);
window.addEventListener("load", updateActiveNav);

updateActiveNav();



const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const submitButton = document.querySelector("#submit-button");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "SENDER...";
    formStatus.textContent = "";

    const formData = new FormData(contactForm);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
            formStatus.textContent = "Tak for din besked! Vi vender tilbage hurtigst muligt.";
            contactForm.reset();
        } else {
            formStatus.textContent = "Beskeden kunne ikke sendes. Prøv igen.";
        }

    } catch (error) {
        formStatus.textContent = "Der opstod en fejl. Kontrollér din internetforbindelse, og prøv igen.";
    }

    submitButton.disabled = false;
    submitButton.textContent = "SEND BESKED";
});



document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start"
        });
    });
});