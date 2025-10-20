let currentLang = localStorage.getItem("language") || "en"; // Save language in local storage

// Function to load translations
async function loadTranslations(lang) {
    const response = await fetch("translations.json");
    const translations = await response.json();
    
    document.querySelectorAll("[data-translate12]").forEach((element) => {
        const key = element.getAttribute("data-translate12");
        element.innerText = translations[lang][key] || key; // Default to key if missing
    });

    localStorage.setItem("language", lang); // Save language preference
}

// Event listeners for language change
document.querySelectorAll(".dropdown-item").forEach(item => {
    item.addEventListener("click", function () {
        const selectedLang = this.getAttribute("data-lang");
        loadTranslations(selectedLang);
    });
});

// Load saved language on page load
document.addEventListener("DOMContentLoaded", () => {
    loadTranslations(currentLang);
});

