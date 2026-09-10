/* ==================================================
   DARK / LIGHT MODE
================================================== */

const themeToggle = document.getElementById("theme-toggle");

// Vérifier si l'utilisateur avait déjà choisi un thème
const savedTheme = localStorage.getItem("theme");

// Si le thème enregistré est light, on l'applique
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☀️";
} else {
    document.body.classList.remove("light-mode");
    themeToggle.textContent = "🌙";
}


// Quand on clique sur le bouton
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    // Vérifier le thème actuel
    if (document.body.classList.contains("light-mode")) {

        // Mode clair
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "light");

    } else {

        // Mode sombre
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "dark");

    }

});

/* ==================================================
   MENU HAMBURGER
================================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");


// Ouvrir / fermer le menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Fermer le menu lorsqu'on clique sur un lien
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});

// ===== RETOUR EN HAUT =====

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});