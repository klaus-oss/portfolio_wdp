document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector("#nav-toggle");
    const siteNav = document.querySelector("#site-nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const contactForm = document.querySelector("#contact-form");
    const formMessage = document.querySelector("#form-message");
    const currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    if (navToggle && siteNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = siteNav.classList.toggle("is-open");

            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.textContent = isOpen ? "Close" : "Menu";
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((navLink) => {
                navLink.classList.remove("active");
            });

            link.classList.add("active");

            if (siteNav && navToggle) {
                siteNav.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.textContent = "Menu";
            }
        });
    });

    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = document.querySelector("#name");
            const name = nameInput ? nameInput.value.trim() : "";
            const greeting = name || "there";

            formMessage.textContent = `Thanks, ${greeting}! This demo form is ready to connect to an email service.`;
            contactForm.reset();
        });
    }
});
