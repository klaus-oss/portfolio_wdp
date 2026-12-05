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

    // Contact form validation and feedback
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;
            // Clear previous errors
            ['name', 'email', 'message'].forEach(field => {
                document.getElementById('error-' + field).textContent = '';
            });
            // Name validation
            const name = contactForm.elements['name'].value.trim();
            if (!name) {
                document.getElementById('error-name').textContent = 'Please enter your name.';
                valid = false;
            }
            // Email validation
            const email = contactForm.elements['email'].value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                document.getElementById('error-email').textContent = 'Please enter your email.';
                valid = false;
            } else if (!emailPattern.test(email)) {
                document.getElementById('error-email').textContent = 'Please enter a valid email address.';
                valid = false;
            }
            // Message validation
            const message = contactForm.elements['message'].value.trim();
            if (!message) {
                document.getElementById('error-message').textContent = 'Please enter a message.';
                valid = false;
            }
            // Show success if valid
            if (valid) {
                document.getElementById('form-success').style.display = 'block';
                contactForm.reset();
                setTimeout(() => {
                    document.getElementById('form-success').style.display = 'none';
                }, 4000);
            }
        });
    }
});
