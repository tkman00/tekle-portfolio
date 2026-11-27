
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Open and close menu
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        // Update accessibility state
        const isOpen = navLinks.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// CLIENT INQUIRY FORM
const clientForm = document.querySelector("#client-form");

if (clientForm) {
    clientForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#client-name").value;
        const email = document.querySelector("#client-email").value;
        const project = document.querySelector("#project-type").value;
        const message = document.querySelector("#client-message").value;

        const whatsappMessage =
            `Hello Tekle! I want to discuss a video editing project.

Name: ${name}
Email: ${email}
Project Type: ${project}

Project Details:
${message}`;

        const whatsappURL =
            "https://wa.me/251900661748?text=" +
            encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");
    });
}
