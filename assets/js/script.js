
/* DNYANESHWAR KOTULE PORTFOLIO JS */

// Mobile Navigation
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("open");

        menuToggle.textContent = open ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(open));
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Premium Dark / Light Theme
const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

const systemDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme = savedTheme || (systemDark ? "dark" : "light");

document.documentElement.setAttribute("data-theme", initialTheme);

function updateThemeButton() {
    if (!themeToggle) return;

    const theme =
        document.documentElement.getAttribute("data-theme");

    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        theme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
    );
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const current =
            document.documentElement.getAttribute("data-theme");

        const next = current === "dark" ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", next);

        localStorage.setItem("portfolio-theme", next);

        updateThemeButton();
    });
}

// Active Navigation
const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-menu a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// Contact Form
// const contactForm = document.querySelector("#contactForm");


// if (contactForm) {
//     contactForm.addEventListener("submit", async event => {


//         event.preventDefault();

//         const button = contactForm.querySelector(
//             'button[type="submit"]'
//         );

//         const status = document.querySelector("#formStatus");

//         const name = contactForm.elements.name.value.trim();
//         const email = contactForm.elements.email.value.trim();
//         const subject = contactForm.elements.subject.value.trim();
//         const message = contactForm.elements.message.value.trim();
//         const website = contactForm.elements.website.value.trim();

//         const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//         function showStatus(message, type) {
//             status.textContent = message;
//             status.className = "form-status " + type;
//         }

//         if (!name || !email || !subject || !message) {
//             showStatus("Please complete all required fields.", "error");
//             return;
//         }

//         if (!emailPattern.test(email)) {
//             showStatus("Enter a valid email address.", "error");
//             return;
//         }

//         if (
//             name.length > 100 ||
//             email.length > 254 ||
//             subject.length > 150 ||
//             message.length > 5000
//         ) {
//             showStatus("Some fields exceed the allowed length.", "error");
//             return;
//         }

//         if (website) {
//             contactForm.reset();
//             showStatus("Thank you!", "success");
//             return;
//         }

//         https://script.google.com/macros/s/AKfycbyu-2IkP9cXkK8jClrJRzB8uFZAboPtCVN-GOvprycuiWhHjRI5d-OY0FpYfstLILxoDw/exec

//         if (!API_URL.startsWith("https://script.google.com/")) {
//             showStatus("Please configure your contact API URL.", "error");
//             return;
//         }

//         button.disabled = true;
//         button.textContent = "Sending...";

//         showStatus("Sending your message...", "success");

//         try {
//             await fetch(API_URL, {
//                 method: "POST",
//                 mode: "no-cors",
//                 redirect: "follow",
//                 headers: {
//                     "Content-Type": "text/plain;charset=utf-8"
//                 },
//                 body: JSON.stringify({
//                     name,
//                     email,
//                     subject,
//                     message,
//                     website
//                 })
//             });

//             contactForm.reset();

//             showStatus(
//                 "Your submission was sent. Thank you for contacting me!",
//                 "success"
//             );

//         } catch (error) {
//             console.error(error);

//             showStatus(
//                 "Unable to send your message. Please try again.",
//                 "error"
//             );

//         } finally {
//             button.disabled = false;
//             button.textContent = "Send Message";
//         }
//     });
// }



// Contact Form
const contactForm = document.querySelector("#contactForm");

const API_URL = "https://script.google.com/macros/s/AKfycbyu-2IkP9cXkK8jClrJRzB8uFZAboPtCVN-GOvprycuiWhHjRI5d-OY0FpYfstLILxoDw/exec";

if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const button = contactForm.querySelector('button[type="submit"]');
        const status = document.querySelector("#formStatus");

        const name = contactForm.elements.name.value.trim();
        const email = contactForm.elements.email.value.trim();
        const subject = contactForm.elements.subject.value.trim();
        const message = contactForm.elements.message.value.trim();
        const website = contactForm.elements.website.value.trim();

        function showStatus(message, type) {
            status.textContent = message;
            status.className = "form-status " + type;
        }

        if (!name || !email || !subject || !message) {
            showStatus("Please complete all required fields.", "error");
            return;
        }

        if (website) {
            contactForm.reset();
            showStatus("Thank you!", "success");
            return;
        }

        if (!API_URL.startsWith("https://script.google.com/")) {
            showStatus("Invalid API URL.", "error");
            return;
        }

        button.disabled = true;
        button.textContent = "Sending...";

        showStatus("Sending your message...", "success");

        try {

            await fetch(API_URL, {
                method: "POST",
                mode: "no-cors",
                body: JSON.stringify({
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    website: website
                })
            });

            contactForm.reset();

            showStatus(
                "Request submitted. Please check your Google Sheet.",
                "success"
            );

        } catch (error) {

            console.error("Contact Form Error:", error);

            showStatus(
                "Unable to send message. Please try again.",
                "error"
            );

        } finally {

            button.disabled = false;
            button.textContent = "Send Message →";

        }

    });

}


// Dynamic Footer Year
document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = new Date().getFullYear();
});





//




/* =====================================
   BLOG SEARCH & CATEGORY FILTER
===================================== */

const blogSearch = document.querySelector("#blogSearch");
const blogCategory = document.querySelector("#blogCategory");
const blogCards = document.querySelectorAll(".blog-card");
const categoryButtons = document.querySelectorAll(".category-btn");
const noBlogs = document.querySelector("#noBlogs");

if (blogSearch && blogCategory) {

    let activeCategory = "all";

    function filterBlogs() {

        const searchText = blogSearch.value.toLowerCase().trim();
        const selectedCategory = blogCategory.value;

        activeCategory = selectedCategory;

        let visibleCount = 0;

        blogCards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();
            const description = card.querySelector("p").textContent.toLowerCase();
            const category = card.dataset.category;

            const searchMatch =
                title.includes(searchText) ||
                description.includes(searchText);

            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;

            const visible = searchMatch && categoryMatch;

            card.style.display = visible ? "" : "none";

            if (visible) visibleCount++;

        });

        if (noBlogs) {
            noBlogs.style.display =
                visibleCount === 0 ? "block" : "none";
        }

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === activeCategory
            );
        });

    }

    blogSearch.addEventListener("input", filterBlogs);

    blogCategory.addEventListener("change", filterBlogs);

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            blogCategory.value = button.dataset.filter;

            filterBlogs();

        });

    });

    filterBlogs();

}
