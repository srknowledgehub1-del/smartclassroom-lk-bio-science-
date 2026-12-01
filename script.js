/* =====================================================
   EDIT ALL PAGE AND SOCIAL LINKS MANUALLY IN THIS SECTION.
   Use the exact file names or full website URLs.
   WhatsApp example: https://wa.me/94771234567
   Telegram example: https://t.me/YourChannel
   ===================================================== */
const PAGE_LINKS = {
  home: "https://www.smartclassroom-lk-com.workers.dev",
  contact: "contact.html",
  search: "search.html",

  whatsapp: "https://whatsapp.com/channel/0029VbA5Xy23QxS7GDKIEe36",
  telegram: "https://t.me/smartclassroomlk",

  biology: "biology.html",
  chemistry: "chemistry.html",
  physics: "physics.html",
  generalEnglish: "general-english.html",
  generalKnowledge: "general-knowledge.html"
};

/* =====================================================
   ADD ADVERTISEMENTS MANUALLY.
   Example image path: images/ad1.jpg
   link is the destination opened when the advert is clicked.
   ===================================================== */
const ADVERTISEMENTS =// { title: "Advertisement 2", image: "brain-electric.jpg", link: "https://www.smartclassroom-lk-com.workers.dev" }
 [  // { title: "Advertisement 2", image: "brain-electric.jpg", link: "https://www.smartclassroom-lk-com.workers.dev" }
  // { title: "Advertisement 1", image: "images/ad1.jpg", link: "https://example.com" },
  // { title: "Advertisement 2", image: "images/ad2.jpg", link: "https://example.org" }
];

/* Automatically connect each button to the URL above. */
const LINKS = {
  brandHome: PAGE_LINKS.home,
  homeLink: PAGE_LINKS.home,
  footerHomeLink: PAGE_LINKS.home,
  contactLink: PAGE_LINKS.contact,
  footerContactLink: PAGE_LINKS.contact,
  whatsappButton: PAGE_LINKS.whatsapp,
  telegramButton: PAGE_LINKS.telegram,
  biologyLink: PAGE_LINKS.biology,
  chemistryLink: PAGE_LINKS.chemistry,
  physicsLink: PAGE_LINKS.physics,
  englishLink: PAGE_LINKS.generalEnglish,
  knowledgeLink: PAGE_LINKS.generalKnowledge
};
Object.entries(LINKS).forEach(([id,url]) => {
  const element = document.getElementById(id);
  if (element && url) element.href = url;
});
["whatsappButton","telegramButton"].forEach(id => {
  const link = document.getElementById(id);
  if (link) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
});

/* Display advertisement images as clickable cards. */
const adsGrid = document.getElementById("adsGrid");
if (adsGrid) {
  if (ADVERTISEMENTS.length === 0) {
    const note = document.createElement("div");
    note.className = "empty";
    note.textContent = 'Add advertisement images and links in the "ADVERTISEMENTS" section of script.js.';
    adsGrid.appendChild(note);
  } else {
    ADVERTISEMENTS.forEach(ad => {
      const card = document.createElement("a");
      card.className = "ad";
      card.href = ad.link || "#";
      if (/^https?:\/\//i.test(card.href)) { card.target = "_blank"; card.rel = "noopener noreferrer"; }
      const image = document.createElement("img");
      image.src = ad.image; image.alt = ad.title || "Advertisement"; image.loading = "lazy";
      const title = document.createElement("span");
      title.textContent = ad.title || "Advertisement";
      card.append(image,title); adsGrid.appendChild(card);
    });
  }
}

/* English / Sinhala language switcher. */
let currentLanguage = "en";
const languageButton = document.getElementById("languageToggle");
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-si]").forEach(el => {
    el.textContent = el.getAttribute("data-" + language);
  });
  document.querySelectorAll("[data-placeholder-en][data-placeholder-si]").forEach(el => {
    el.placeholder = el.getAttribute("data-placeholder-" + language);
    el.setAttribute("aria-label", el.placeholder);
  });
  if (languageButton) languageButton.textContent = language === "en" ? "සිංහල" : "English";
}
if (languageButton) languageButton.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "si" : "en"));
setLanguage("en");

/* Search redirects to search.html?q=the-entered-words. */
const searchForm = document.getElementById("siteSearch");
if (searchForm) searchForm.addEventListener("submit", event => {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  if (!query) { document.getElementById("searchInput").focus(); return; }
  if (!PAGE_LINKS.search || PAGE_LINKS.search === "#") {
    alert('Add your search page URL in the "PAGE_LINKS" section of script.js.');
    return;
  }
  window.location.href = PAGE_LINKS.search + "?q=" + encodeURIComponent(query);
});

\n/* Back arrow: return to the previous page, or the homepage if opened directly. */
const backButton = document.getElementById("backButton");
if (backButton) {
  backButton.addEventListener("click", event => {
    if (window.history.length > 1) {
      event.preventDefault();
      window.history.back();
    }
  });
}
