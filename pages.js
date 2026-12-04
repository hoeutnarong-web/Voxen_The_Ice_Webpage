
/* =========================================
   VOXEN THE ICE - PAGE SWITCHING SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const main = document.querySelector(".main-content");
    const navbar = document.getElementById("navbar");

    if (!main) return;

    // All sections that act as separate page views
    const pageGroups = {
        home: [
        main.querySelector(".hero"),
        main.querySelector(".moving-text"),
        document.getElementById("popular"),
        main.querySelector(".home-information-section"),
        main.querySelector(".statistics")
        ],

        menu: [
            document.getElementById("menu")
        ],

        about: [
            document.getElementById("about"),
            document.getElementById("team")
        ],

        locations: [
            document.getElementById("locations")
        ],

        contact: [
            document.getElementById("contact")
        ]
    };

    // Remove missing elements from each page group
    Object.keys(pageGroups).forEach(function (page) {
        pageGroups[page] = pageGroups[page].filter(Boolean);
    });

    function showPage(pageName, updateAddress = true) {

        // Use Home if an invalid page is requested
        if (!pageGroups[pageName]) {
            pageName = "home";
        }

        // Hide every page section
        Object.values(pageGroups).flat().forEach(function (section) {
            section.hidden = true;
            section.classList.remove("voxen-page-active");
        });

        // Show only the selected page
        pageGroups[pageName].forEach(function (section) {
            section.hidden = false;

            // Restart entrance animation
            void section.offsetWidth;
            section.classList.add("voxen-page-active");
        });

        // Update navigation active state
        document.querySelectorAll(".navbar a[href^='#']").forEach(function (link) {
            const linkPage = link.getAttribute("href").replace("#", "");

            link.classList.toggle(
                "voxen-active-link",
                linkPage === pageName
            );
        });

        // Close mobile navigation after choosing a page
        if (navbar) {
            navbar.classList.remove("active");
        }

        // Start the selected page at the top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Update the browser address
        if (updateAddress) {
            history.pushState(null, "", "#" + pageName);
        }
    }

    // Handle clicks on navigation and internal page links
    document.addEventListener("click", function (event) {

        const link = event.target.closest("a[href^='#']");

        if (!link) return;

        // Do not interfere with the Login button
        if (link.id === "openAuth") return;

        const requestedPage = link.getAttribute("href").substring(1);

        if (pageGroups[requestedPage]) {
            event.preventDefault();
            showPage(requestedPage);
        }
    });

    // Support browser Back and Forward buttons
    window.addEventListener("popstate", function () {
        const requestedPage = location.hash.replace("#", "") || "home";
        showPage(requestedPage, false);
    });

    // Open the correct page when the website first loads
    const startingPage = location.hash.replace("#", "") || "home";
    showPage(startingPage, false);

});


/* =========================================
   VOXEN CUSTOMER CONTACT FORM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("customerContactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();
        const status = document.getElementById("contactFormStatus");

        if (!name || !email || !subject || !message) {
            status.textContent = "Please complete all required fields.";
            return;
        }

        // CHANGE THIS TO YOUR REAL BUSINESS EMAIL
        const businessEmail = "YOUR_EMAIL@example.com";

        if (businessEmail === "YOUR_EMAIL@example.com") {
            status.textContent =
                "Please configure your business email in pages.js before receiving messages.";
            return;
        }

        const emailSubject = encodeURIComponent(
            "Voxen Website Contact: " + subject
        );

        const emailBody = encodeURIComponent(
            "Customer Name: " + name +
            "\nCustomer Email: " + email +
            "\nPhone Number: " + (phone || "Not provided") +
            "\nSubject: " + subject +
            "\n\nMessage:\n" + message
        );

        status.textContent = "Opening your email application...";

        window.location.href =
            "mailto:" + businessEmail +
            "?subject=" + emailSubject +
            "&body=" + emailBody;
    });

});
