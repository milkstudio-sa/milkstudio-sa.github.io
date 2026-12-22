/*  ───────────────────────────────────────────────
    milkstudio — edit your links here
    This is the only file you need to change.
    After you save it on GitHub, the site updates in about a minute.
    The QR code on the tag never changes.
    ─────────────────────────────────────────────── */

window.SITE = {
  // Your WhatsApp number: country code + number, no "+", no spaces, no leading 0
  whatsapp: "966506368029",

  // Google Sheet that saves form answers (Apps Script web app URL). Leave "" to turn off.
  sheetUrl: "https://script.google.com/macros/s/AKfycbyPBrfxQqv4UZUPCO3P3YF_wOys-tXoqxtUBPX8Ib2dAoN7HqIStNHDrSeCqGVwtVYc/exec",

  // Official details shown on the Terms page (leave "" to hide a line)
  legal: { name: "", license: "" },

  // Google review link (from your Google Business Profile). Leave "" to hide the button.
  googleReview: "https://g.page/r/CfGABFojWAE_ECE/review",

  instagram: "milkstudio.sa",
  tiktok: "milkstudio.sa",

  // The buttons, top to bottom. Add, remove or reorder freely.
  //  - href:  any web address, or "order/" for the order form
  //  - whatsapp: opens WhatsApp with this message already typed ("" for an empty chat)
  //  - main: true makes it the big dark button
  links: [
    { ar: "اطلب", en: "Order", href: "order/", main: true },

    { ar: "رأيك", en: "Your feedback", href: "feedback/" },

    { ar: "عيّنة مجانية للكافيهات", en: "Free sample for cafés", href: "sample/" },


    { ar: "تواصل على واتساب", en: "Chat on WhatsApp", whatsapp: "" },

    { ar: "انستقرام", en: "Instagram", href: "https://www.instagram.com/milkstudio.sa/" },

    { ar: "تيك توك", en: "TikTok", href: "https://www.tiktok.com/@milkstudio.sa" }
  ]
};
