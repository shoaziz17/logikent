const apiKey = "AIzaSyAIJJ6Q0xRyVH5Ch2EKapEcRRCojeDlcas"; // Replace with your actual API key

// Function to decode HTML entities like &#39;
function decodeHtmlEntities(str) {
    const txt = document.createElement("textarea");
    txt.innerHTML = str;
    return txt.value;
}

// Function to translate text using Google Translate API
async function translateText(textArray, targetLang) {
    const url = `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`;

    try {
        // Decode each text before sending for translation
        const decodedTextArray = textArray.map(decodeHtmlEntities);

        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                q: decodedTextArray,
                target: targetLang
            })
        });

        const data = await response.json();
        // Decode translated text before returning it to prevent re-encoding issues
        return data.data.translations.map(t => decodeHtmlEntities(t.translatedText));
    } catch (error) {
        console.error("Translation error:", error);
        return textArray; // Return original text if an error occurs
    }
}

// Function to translate the entire page
async function translatePage(lang) {
    const elementsToTranslate = document.querySelectorAll("[data-translate]");
    const textArray = Array.from(elementsToTranslate).map(el => el.innerText);

    const translatedTexts = await translateText(textArray, lang);

    elementsToTranslate.forEach((element, index) => {
        element.innerText = translatedTexts[index];
    });
}

// Function to set language and store it in localStorage
function setLanguage(lang) {
    localStorage.setItem("selectedLanguage", lang);
    translatePage(lang);
}

// Function to get the stored language on page load
function getStoredLanguage() {
    return localStorage.getItem("selectedLanguage") || "en"; // Default to English
}

// Apply stored language when the page loads
document.addEventListener("DOMContentLoaded", function () {
    const savedLang = getStoredLanguage();
    translatePage(savedLang);
    
    // Update dropdown button to reflect selected language
    document.querySelector("#languageDropdown").innerText = document.querySelector(`[data-lang="${savedLang}"]`).innerText;
});

// Event listeners for language selection
document.querySelectorAll(".dropdown-item").forEach(item => {
    item.addEventListener("click", function () {
        const selectedLang = this.getAttribute("data-lang");
        setLanguage(selectedLang);
        
        // Update dropdown button to reflect selected language
        document.querySelector("#languageDropdown").innerText = this.innerText;
    });
});
