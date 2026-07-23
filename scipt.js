"use strict";

/* =====================================
   1. GET THE REQUIRED PAGE ELEMENTS
===================================== */

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation-menu");
const navigationLinks = document.querySelectorAll(".nav-list a");

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

const currentYear = document.querySelector("#current-year");


/* =====================================
   2. MOBILE NAVIGATION
===================================== */

function openMenu() {
    navigation.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    menuToggle.textContent = "✕";
}

function closeMenu() {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.textContent = "☰";
}

function toggleMenu() {
    const menuIsOpen = navigation.classList.contains("is-open");

    if (menuIsOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", toggleMenu);
}


/* =====================================
   3. CLOSE MENU AFTER SELECTING A LINK
===================================== */

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});


/* =====================================
   4. CLOSE MENU WHEN CLICKING OUTSIDE
===================================== */

document.addEventListener("click", (event) => {
    const clickedInsideNavigation = navigation.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);
    const menuIsOpen = navigation.classList.contains("is-open");

    if (
        menuIsOpen &&
        !clickedInsideNavigation &&
        !clickedMenuButton
    ) {
        closeMenu();
    }
});


/* =====================================
   5. CLOSE MENU WITH ESCAPE KEY
===================================== */

document.addEventListener("keydown", (event) => {
    const menuIsOpen = navigation.classList.contains("is-open");

    if (event.key === "Escape" && menuIsOpen) {
        closeMenu();
        menuToggle.focus();
    }
});


/* =====================================
   6. RESET MOBILE MENU ON LARGE SCREENS
===================================== */

window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
        closeMenu();
    }
});


/* =====================================
   7. CONTACT FORM INTERACTION
===================================== */

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const emailInput = document.querySelector("#email");
        const messageInput = document.querySelector("#message");

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !email || !message) {
            formMessage.textContent =
                "Please complete all fields before submitting.";

            return;
        }

        formMessage.textContent =
            `Thank you, ${name}! Your message has been received.`;

        contactForm.reset();
    });
}


/* =====================================
   8. AUTOMATIC FOOTER YEAR
===================================== */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}