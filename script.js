// SheBenefits Website JavaScript

// Welcome message
function showWelcome() {
    alert("Welcome to SheBenefits! Explore government schemes for women.");
}

// Scheme search
function searchSchemes() {
    let input = document.getElementById("searchInput");

    if (!input) return;

    let filter = input.value.toLowerCase();
    let schemes = document.querySelectorAll(".scheme-card");

    schemes.forEach(function(scheme) {
        let text = scheme.textContent.toLowerCase();

        if (text.includes(filter)) {
            scheme.style.display = "block";
        } else {
            scheme.style.display = "none";
        }
    });
}

// Current year in footer
document.addEventListener("DOMContentLoaded", function() {
    let year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});
