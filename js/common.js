document.addEventListener("DOMContentLoaded", function () {
    initBurgerMenu();
    initThemeToggle();
});

function initBurgerMenu() {
    const burgerBtn = document.querySelector(".burger-btn");
    const navMenu = document.querySelector(".nav-menu");

    if (!burgerBtn || !navMenu) return;

    function closeMenu() {
        navMenu.classList.remove("is-open");
        burgerBtn.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
        burgerBtn.textContent = "☰";
    }

    burgerBtn.addEventListener("click", function () {
        navMenu.classList.toggle("is-open");
        burgerBtn.classList.toggle("is-open");

        const isOpen = navMenu.classList.contains("is-open");
        burgerBtn.setAttribute("aria-expanded", isOpen);

        if (isOpen) {
            burgerBtn.textContent = "✕";
        } else {
            burgerBtn.textContent = "☰";
        }
    });

    const navLinks = navMenu.querySelectorAll(".nav-link");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", closeMenu);
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

function initThemeToggle() {
    const themeButton = document.getElementById("theme-toggle");
    if (!themeButton) return;

    const themeIcon = themeButton.querySelector("img");
    const lightIconSrc = themeIcon ? themeIcon.getAttribute("src") : "";
    const darkIconSrc = themeIcon ? themeIcon.getAttribute("data-dark-icon") : "";

    const themedImages = document.querySelectorAll("img[data-dark-src]");
    const lightSources = [];

    for (let i = 0; i < themedImages.length; i++) {
        lightSources.push(themedImages[i].getAttribute("src"));
    }

    function applyTheme(isDark) {
        if (isDark) {
            document.body.classList.add("dark-theme");
        } else {
            document.body.classList.remove("dark-theme");
        }

        if (themeIcon && lightIconSrc && darkIconSrc) {
            if (isDark) {
                themeIcon.setAttribute("src", darkIconSrc);
            } else {
                themeIcon.setAttribute("src", lightIconSrc);
            }
        }

        for (let i = 0; i < themedImages.length; i++) {
            const img = themedImages[i];
            const darkSrc = img.getAttribute("data-dark-src");

            if (isDark && darkSrc) {
                img.setAttribute("src", darkSrc);
            } else {
                img.setAttribute("src", lightSources[i]);
            }
        }
    }

    const savedTheme = localStorage.getItem("coffeeShopTheme");
    applyTheme(savedTheme === "dark");

    themeButton.addEventListener("click", function () {
        const isDarkNow = !document.body.classList.contains("dark-theme");
        if (isDarkNow) {
            localStorage.setItem("coffeeShopTheme", "dark");
        } else {
            localStorage.setItem("coffeeShopTheme", "light");
        }
        applyTheme(isDarkNow);
    });

}