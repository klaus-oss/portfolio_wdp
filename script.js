document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const navToggle = document.querySelector("#nav-toggle");
    const siteNav = document.querySelector("#site-nav");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = document.querySelectorAll("main section[id]");
    const currentYear = document.querySelector("#current-year");

    root.classList.add("menu-ready");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    const contactForm = document.querySelector("#contact-form");
    if (contactForm) {
        const statusMessage = document.querySelector("#form-status");
        const submitButton = contactForm.querySelector("button[type='submit']");

        contactForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const originalButtonText = submitButton.textContent;
            submitButton.disabled = true;
            submitButton.textContent = "Sending…";
            statusMessage.textContent = "Sending your message…";

            try {
                const endpoint = contactForm.action.replace(
                    "https://formsubmit.co/",
                    "https://formsubmit.co/ajax/"
                );
                const payload = Object.fromEntries(new FormData(contactForm).entries());
                const response = await fetch(endpoint, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify(payload)
                });
                const result = await response.json();
                const wasAccepted = result.success === true || result.success === "true";

                if (!response.ok || !wasAccepted) {
                    throw new Error(result.message || "Your message could not be sent. Please try again.");
                }

                statusMessage.textContent = result.message || "Your message was submitted.";
                contactForm.reset();
            } catch (error) {
                statusMessage.textContent = error.message ||
                    "Unable to send your message right now. Please try again or use GitHub.";
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        });
    }

    const closeNavigation = () => {
        if (!navToggle || !siteNav) {
            return;
        }

        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.textContent = "Menu";
    };

    if (navToggle && siteNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = siteNav.classList.toggle("is-open");

            navToggle.setAttribute("aria-expanded", String(isOpen));
            navToggle.textContent = isOpen ? "Close" : "Menu";
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    const setActiveLink = (sectionId) => {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }

});
