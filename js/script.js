
// ============================
// MOBILE NAVIGATION
// ============================

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function() {

        navLinks.classList.toggle("show");

        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

    });

}


// ============================
// AUTOMATIC FOOTER YEAR
// ============================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ============================
// ACTIVE NAVIGATION LINK
// ============================

const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(link) {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});


// ============================
// CONTACT FORM
// ============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const formMessage =
            document.getElementById("formMessage");

        if (!name || !email || !message) {

            formMessage.textContent =
                "Please fill in all the fields.";

            return;

        }

        formMessage.textContent =
            "Thank you, " + name + "! Your form was validated.";

        contactForm.reset();

    });

}
