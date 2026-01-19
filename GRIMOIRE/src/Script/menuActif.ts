document.addEventListener("DOMContentLoaded", () => {
    const liens = document.querySelectorAll("#menu Link");

    const pageActuelle = window.location.pathname.split("/").pop();

    liens.forEach(lien => {
        const lienPage = lien.getAttribute("to");
        if (lienPage === pageActuelle) {
            lien.classList.add("active");
        }
    });
});