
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


/* ACTIVE NAVIGATION */

const navLinks = document.querySelectorAll(".navigation a");

const sections = [
    document.querySelector("#home"),
    document.querySelector("#udvalg"),
    document.querySelector("#omos"),
    document.querySelector("#kontakt")
].filter(Boolean);

function updateActiveNav() {
    let currentSection = "home";
    const activationPoint = window.innerHeight * 0.35;

    sections.forEach(section => {
        if (section.getBoundingClientRect().top <= activationPoint) {
            currentSection = section.id;
        }
    });



    navLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("resize", updateActiveNav);
window.addEventListener("load", updateActiveNav);

updateActiveNav();