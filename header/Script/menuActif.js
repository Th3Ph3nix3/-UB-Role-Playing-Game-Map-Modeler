document.addEventListener("DOMContentLoaded", () => {
    const liens = document.querySelectorAll("#menu a");

    const pageActuelle = window.location.pathname.split("/").pop();

    liens.forEach(lien => {
        const lienPage = lien.getAttribute("href");
        if (lienPage === pageActuelle) {
            lien.classList.add("active");
        }
    });
});