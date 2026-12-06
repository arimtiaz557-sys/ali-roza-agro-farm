
// ALI ROZA AGRO FARM

document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation
    const links = document.querySelectorAll('nav a');

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to:", link.textContent);
        });
    });

    // Welcome message
    console.log("Welcome to Ali Roza Agro Farm!");

});
