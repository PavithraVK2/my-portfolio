const nav = document.querySelector(".nav-links");
const menu = document.querySelector(".menu-toggle");
const topButton = document.querySelector(".top");

/* Mobile menu */
if (menu && nav) {
    menu.addEventListener("click", function () {
        nav.classList.toggle("open");

        const isOpen = nav.classList.contains("open");
        menu.setAttribute("aria-expanded", isOpen);
    });
}

/* Close mobile menu after clicking a link */
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        if (nav) {
            nav.classList.remove("open");
        }

        if (menu) {
            menu.setAttribute("aria-expanded", "false");
        }
    });
});

/* Back to top button */
window.addEventListener("scroll", function () {
    if (topButton) {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    }
});

if (topButton) {
    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* Footer year */
document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = new Date().getFullYear();
});

/* Simple reveal animation */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}

