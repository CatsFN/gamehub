const hiddenElements = document.querySelectorAll(
    ".games, .features, .stats, .discord-widget"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

hiddenElements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});

const translations = {
    ru: {
        navHome: "Главная",
        navGames: "Игры",
        navAbout: "О сервере",

        hero: "Играй. Общайся. Побеждай.",
        join: "Присоединиться в Discord",

        gamesTitle: "Наши игры",
        featuresTitle: "Почему GameHub?",
        statsTitle: "GameHub в цифрах",
        discordTitle: "💜 Наш Discord",

        voiceTitle: "🎙 Голосовые каналы",
        voiceText: "Общайся с друзьями каждый день.",

        gamesCardTitle: "🎮 Любимые игры",
        gamesCardText: "Dota 2, Minecraft, CS2, Fortnite, Roblox и Rust.",

        langTitle: "🌍 RU / EN",
        langText: "Русское и английское сообщество.",

        friendsTitle: "💜 Дружелюбная атмосфера",
        friendsText: "Найди новых друзей и тиммейтов.",

        stat1: "Популярных игр",
        stat2: "Общение",
        stat3: "Два языка",
        stat4: "Веселья",

        footer: "Играй. Общайся. Побеждай."
    },

    en: {
        navHome: "Home",
        navGames: "Games",
        navAbout: "About",

        hero: "Play. Connect. Win.",
        join: "Join Discord",

        gamesTitle: "Our Games",
        featuresTitle: "Why GameHub?",
        statsTitle: "GameHub in Numbers",
        discordTitle: "💜 Our Discord",

        voiceTitle: "🎙 Voice Channels",
        voiceText: "Chat with friends every day.",

        gamesCardTitle: "🎮 Favorite Games",
        gamesCardText: "Dota 2, Minecraft, CS2, Fortnite, Roblox and Rust.",

        langTitle: "🌍 RU / EN",
        langText: "Russian and English community.",

        friendsTitle: "💜 Friendly Community",
        friendsText: "Find new friends and teammates.",

        stat1: "Popular Games",
        stat2: "Communication",
        stat3: "Languages",
        stat4: "Fun",

        footer: "Play. Connect. Win."
    }
};

let currentLang = localStorage.getItem("lang") || "ru";

function setText(id, text){
    const element = document.getElementById(id);
    if(element){
        element.textContent = text;
    }
}

function setLanguage(lang){

    const t = translations[lang];

    setText("nav-home", t.navHome);
    setText("nav-games", t.navGames);
    setText("nav-about", t.navAbout);

    setText("hero-text", t.hero);
    setText("join-btn", t.join);

    setText("games-title", t.gamesTitle);
    setText("features-title", t.featuresTitle);
    setText("stats-title", t.statsTitle);
    setText("discord-title", t.discordTitle);

    setText("voice-title", t.voiceTitle);
    setText("voice-text", t.voiceText);

    setText("games-card-title", t.gamesCardTitle);
    setText("games-card-text", t.gamesCardText);

    setText("lang-title", t.langTitle);
    setText("lang-text", t.langText);

    setText("friends-title", t.friendsTitle);
    setText("friends-text", t.friendsText);

    setText("stat1", t.stat1);
    setText("stat2", t.stat2);
    setText("stat3", t.stat3);
    setText("stat4", t.stat4);

    setText("footer-text", t.footer);

    document.getElementById("ru-btn").classList.remove("active");
    document.getElementById("en-btn").classList.remove("active");

    if(lang === "ru"){
        document.getElementById("ru-btn").classList.add("active");
    }else{
        document.getElementById("en-btn").classList.add("active");
}

    localStorage.setItem("lang", lang);
}

setLanguage(currentLang);

document.getElementById("ru-btn").addEventListener("click", () => {
    currentLang = "ru";
    setLanguage("ru");
});

document.getElementById("en-btn").addEventListener("click", () => {
    currentLang = "en";
    setLanguage("en");
});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});