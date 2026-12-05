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
