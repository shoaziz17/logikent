// Translations Dictionary (with Russian and Uzbek added)
const translations = {
    en: {
        home: "Home",
        about: "About",
        contact: "Contact",
        welcome: "Welcome to our website",
        description: "This is a multi-language example.",
        aboutTitle: "About Us",
        aboutContent: "We are a company that values diversity and communication.",
        contactTitle: "Contact Us",
        contactContent: "Feel free to reach out via email or phone."
    },
    fr: {
        home: "Accueil",
        about: "À propos",
        contact: "Contact",
        welcome: "Bienvenue sur notre site",
        description: "Ceci est un exemple multilingue.",
        aboutTitle: "À propos de nous",
        aboutContent: "Nous sommes une entreprise qui valorise la diversité et la communication.",
        contactTitle: "Nous contacter",
        contactContent: "N'hésitez pas à nous contacter par e-mail ou par téléphone."
    },
    es: {
        home: "Inicio",
        about: "Acerca de",
        contact: "Contacto",
        welcome: "Bienvenido a nuestro sitio web",
        description: "Este es un ejemplo multilingüe.",
        aboutTitle: "Sobre Nosotros",
        aboutContent: "Somos una empresa que valora la diversidad y la comunicación.",
        contactTitle: "Contáctanos",
        contactContent: "No dudes en comunicarte con nosotros por correo electrónico o teléfono."
    },
    ru: {
        home: "Главная",
        about: "О нас",
        contact: "Контакты",
        welcome: "Добро пожаловать на наш сайт",
        description: "Это пример многоязычного сайта.",
        aboutTitle: "О нас",
        aboutContent: "Мы компания, ценящая разнообразие и коммуникацию.",
        contactTitle: "Связаться с нами",
        contactContent: "Не стесняйтесь связаться с нами по электронной почте или телефону."
    },
    uz: {
        home: "Bosh sahifa",
        about: "Biz haqimizda",
        contact: "Aloqa",
        welcome: "Bizning saytda xush kelibsiz",
        description: "Bu ko‘p tilli sayt misolidir.",
        aboutTitle: "Biz haqimizda",
        aboutContent: "Biz turli xalqlarning va aloqa madaniyatini qadrlovchi kompaniyamiz.",
        contactTitle: "Biz bilan bog‘lanish",
        contactContent: "Biz bilan elektron pochta yoki telefon orqali bog‘laning."
    }
};

// Function to change language and save preference
function changeLanguage(lang) {
    localStorage.setItem("selectedLanguage", lang);
    applyLanguage(lang);
}

// Function to apply saved language
function applyLanguage(lang) {
    document.querySelectorAll("[data-translate]").forEach((element) => {
        const key = element.getAttribute("data-translate");
        element.innerText = translations[lang][key];
    });
    document.getElementById("languageSwitcher").value = lang;
}

// Load saved language on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("selectedLanguage") || "en"; // Default to English
    applyLanguage(savedLang);
});

// Change language when dropdown is selected
document.getElementById("languageSwitcher").addEventListener("change", function() {
    changeLanguage(this.value);
});
"AIzaSyAIJJ6Q0xRyVH5Ch2EKapEcRRCojeDlcas"

const url = `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`;