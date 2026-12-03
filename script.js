// ======================================
// ÉLORA BEAUTY JAVASCRIPT
// ======================================


// ======================================
// 1. MOBILE NAVIGATION
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");


if (menuToggle && navLinks) {

    // Open and close mobile menu
    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        // Change hamburger icon
        const icon = menuToggle.querySelector("i");

        if (navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");

            menuToggle.setAttribute("aria-expanded", "true");

        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

            menuToggle.setAttribute("aria-expanded", "false");
        }

    });


    // Close menu when a navigation link is clicked
    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", (event) => {

        if (
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ======================================
// 2. BOOKING FORM
// ======================================

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
    bookingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        try {
            const response = await fetch(bookingForm.action, {
                method: "POST",
                body: new FormData(bookingForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                window.location.href = "thank-you.html";
            } else {
                alert("Sorry, your booking could not be submitted. Please try again.");
            }

        } catch (error) {
            alert("Network error. Please check your internet connection and try again.");
        }
    });
}

// ======================================
// 3. CONTACT FORM
// ======================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {
                window.location.href = "thank-you.html";
            } else {
                alert("Sorry, your message could not be sent. Please try again.");
            }

        } catch (error) {
            alert("Network error. Please check your internet connection and try again.");
        }
    });
}

// ======================================
// 4. WEBSITE READY
// ======================================

console.log("ÉLORA BEAUTY website is ready!");


// ======================================
// 5. SCROLL REVEAL ANIMATIONS
// ======================================

const revealElements = document.querySelectorAll(
    ".section-heading, .section-header, .hero-content, .hero-image, .about-content, .about-image, .service-card, .gallery-item, .why-item, .booking-content, .contact-item, .contact-form-container, .footer-content"
);

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        } else {

            entry.target.classList.remove("active");

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});