/* Pondok Masyhur Sibolangit, skrip situs.
   Bahasa Indonesia adalah teks bawaan di HTML. Teks Inggris ada di kamus EN di bawah.
   Elemen bertanda:
     data-i18n="kunci"          isi teks
     data-i18n-aria="kunci"     atribut aria-label
     data-i18n-title="kunci"    atribut title
     data-i18n-alt="kunci"      atribut alt
     data-i18n-content="kunci"  atribut content (meta)
   Teks Indonesia disimpan otomatis dari HTML saat halaman dimuat, jadi cukup ubah HTML
   untuk teks Indonesia dan ubah kamus EN untuk teks Inggris. */
(function () {
  "use strict";

  var WA_NUMBER = "6281233477717";
  var STORAGE_KEY = "pm-lang";

  var WA_MSG = {
    id: {
      booking: "Halo Pondok Masyhur, saya ingin bertanya tentang kegiatan dan pemesanan di Pondok Masyhur Sibolangit. Terima kasih.",
      quote: "Halo Pondok Masyhur, saya ingin meminta penawaran harga.\nJenis kegiatan: \nPerkiraan jumlah peserta: \nTanggal: \nTerima kasih.",
      direction: "Halo Pondok Masyhur, boleh minta petunjuk arah ke lokasi Pondok Masyhur Sibolangit? Terima kasih.",
      coffee: "Halo Pondok Masyhur, saya ingin bertanya tentang coffee shop di Pondok Masyhur. Terima kasih."
    },
    en: {
      booking: "Hello Pondok Masyhur, I'd like to ask about activities and bookings at Pondok Masyhur Sibolangit. Thank you.",
      quote: "Hello Pondok Masyhur, I'd like to request a quote.\nActivity: \nEstimated number of participants: \nDate: \nThank you.",
      direction: "Hello Pondok Masyhur, could you share directions to Pondok Masyhur Sibolangit? Thank you.",
      coffee: "Hello Pondok Masyhur, I'd like to ask about the coffee shop at Pondok Masyhur. Thank you."
    }
  };

  var EN = {
    /* meta */
    "meta.title": "Pondok Masyhur Sibolangit | Outbound, Scouting, Camping and Coffee",
    "meta.desc": "Pondok Masyhur Sibolangit, Deli Serdang: outbound activities, Pramuka scout camps, family and community camping, and a coffee shop on an open field at the foot of the mountains. Book via WhatsApp.",
    "meta.ogdesc": "Outbound, scout camps, camping and a coffee shop in Sibolangit, Deli Serdang. A place to learn, grow and build friendships.",
    "meta.kopi.title": "Coffee Shop Pondok Masyhur | Sibolangit",
    "meta.kopi.desc": "The coffee shop at Pondok Masyhur Sibolangit, Deli Serdang. Coffee and mountain air after a day outdoors. Name, menu and hours coming soon.",

    /* a11y */
    "a11y.skip": "Skip to content",
    "a11y.home": "Pondok Masyhur Sibolangit, home",
    "a11y.nav": "Main menu",
    "a11y.menu": "Open menu",
    "a11y.menuClose": "Close menu",
    "a11y.logo": "Pondok Masyhur logo",

    /* nav + shared CTAs */
    "nav.home": "Home",
    "nav.about": "About",
    "nav.activities": "Activities",
    "nav.facilities": "Facilities",
    "nav.packages": "Packages",
    "nav.coffee": "Coffee Shop",
    "nav.gallery": "Gallery",
    "nav.location": "Location",
    "cta.wa": "Book via WhatsApp",
    "cta.location": "See Location",

    /* hero */
    "hero.eyebrow": "Sibolangit, Deli Serdang",
    "hero.lead": "A place to learn, grow and build friendships since 2019. Outbound games, scout camps and camping on an open field at the foot of the mountains, with a good cup of coffee to finish.",
    "tag.outbound": "Outbound",
    "tag.scout": "Scouting",
    "tag.camping": "Camping",
    "tag.coffee": "Coffee shop",

    /* about */
    "about.eyebrow": "About us",
    "about.title": "Open space to learn and grow together",
    "about.p1": "Since 2019, Pondok Masyhur has been a place for outdoor activities in Sibolangit, Deli Serdang. Our wide, open field sits at the foot of the mountains, a natural setting for activities that bring people closer.",
    "about.p2": "We welcome schools, communities, companies and organisations, as well as families looking for time together outdoors.",
    "about.cardlabel": "At a glance",
    "about.since": "A place to learn, grow and build friendships.",
    "about.aud1": "Schools and scout troops",
    "about.aud2": "Communities, companies and organisations",
    "about.aud3": "Families",

    /* activities */
    "act.eyebrow": "Activities",
    "act.title": "What you can do here",
    "act.lead": "Choose your activity and we will help shape it around your group.",
    "act.c1.t": "Outbound and Flying Fox",
    "act.c1.d": "Team games on the open field that build cooperation and courage, plus a flying fox.",
    "act.c2.t": "Pramuka Scout Camps",
    "act.c2.d": "A campsite for Perjusa or Perjumsa (Friday to Saturday scout camps) for schools and scout troops.",
    "act.c3.t": "Family and Community Camping",
    "act.c3.d": "Pitch your tents, spend the night outdoors and enjoy the mountain air with the people closest to you.",
    "act.c4.t": "Events and Gatherings",
    "act.c4.d": "Space for shared occasions such as Ramadan camps, halal bi halal and community or company gatherings.",

    /* facilities */
    "fac.eyebrow": "Facilities",
    "fac.title": "What you will find on site",
    "fac.musala": "Prayer room",
    "fac.toilet": "Toilets",
    "fac.aula": "Hall",
    "fac.field": "Open field",
    "fac.zip": "Flying Fox",
    "fac.capacity": "Group capacity: details coming soon",

    /* pricing */
    "price.eyebrow": "Packages and prices",
    "price.badge": "Coming soon",
    "price.title": "Our packages are on the way",
    "price.p": "In the meantime, message us on WhatsApp for a quote. To speed things up, please include:",
    "price.l1": "Type of activity",
    "price.l2": "Estimated number of participants",
    "price.l3": "Preferred date",
    "price.cta": "Request a quote on WhatsApp",

    /* coffee teaser */
    "coffee.eyebrow": "Coffee shop",
    "coffee.title": "Coffee and mountain air",
    "coffee.p": "After your activities, unwind with a cup of coffee at our coffee shop. Its name and menu will be announced soon.",
    "coffee.cta": "Meet the coffee shop",

    /* gallery */
    "gal.eyebrow": "Gallery",
    "gal.title": "Life at Pondok Masyhur",
    "gal.lead": "Photos of our activities are coming soon.",
    "gal.soon": "Photo coming soon",
    "gal.note": "Meanwhile, see our latest activities on",

    /* location */
    "loc.eyebrow": "Location",
    "loc.title": "Find us in Sibolangit",
    "loc.addr": "Sikeben Village, Sibolangit, Deli Serdang Regency, North Sumatra 20357 (Plus Code 7GFQ+7XF)",
    "loc.cta": "Open in Google Maps",
    "loc.ask": "Ask for directions",
    "loc.maptitle": "Map showing the location of Pondok Masyhur Sibolangit",

    /* footer */
    "foot.title": "Ready to plan your next activity?",
    "foot.p": "Tell us your plans on WhatsApp and we will help you get ready.",
    "foot.tag": "Outbound, scouting, camping and a coffee shop in Sibolangit, Deli Serdang, North Sumatra.",
    "foot.contact": "Contact",
    "foot.maps": "Google Maps",
    "foot.explore": "Explore",
    "foot.motto": "A place to learn, grow and build friendships.",

    /* coffee page */
    "kopi.eyebrow": "Pondok Masyhur, Sibolangit",
    "kopi.note": "Name to be announced soon",
    "kopi.lead": "Coffee tastes better with mountain air. After outbound, camping or simply a walk across the field, take a seat and slow down for a while.",
    "kopi.cta.wa": "Ask on WhatsApp",
    "kopi.cta.home": "Back to home",
    "kopi.info.eyebrow": "Visit info",
    "kopi.info.title": "Menu and opening hours",
    "kopi.info.lead": "We are still putting the details together. Follow our Instagram for updates, or ask us directly on WhatsApp.",
    "kopi.menu.t": "Menu",
    "kopi.menu.s": "Menu and prices coming soon",
    "kopi.menu.sr": "Menu placeholder, items to be added",
    "kopi.hours.t": "Opening hours",
    "kopi.hours.s": "To be announced soon",
    "kopi.hours.d": "Planning to drop by? Message us first to check whether we are open.",
    "kopi.more.title": "Come for the activities, stay for the coffee",
    "kopi.more.p": "Explore outbound, scout camps and camping at Pondok Masyhur.",
    "kopi.more.cta": "See activities"
  };

  var doc = document.documentElement;
  var ATTRS = [
    ["data-i18n-aria", "aria-label"],
    ["data-i18n-title", "title"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-content", "content"]
  ];
  var original = new Map(); // el -> { text, attrs }

  function remember() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var rec = original.get(el) || {};
      rec.text = el.innerHTML;
      original.set(el, rec);
    });
    ATTRS.forEach(function (pair) {
      document.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var rec = original.get(el) || {};
        rec[pair[1]] = el.getAttribute(pair[1]);
        original.set(el, rec);
      });
    });
  }

  function translate(lang) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = lang === "en" ? EN[key] : original.get(el).text;
      if (val != null) el.innerHTML = val;
    });
    ATTRS.forEach(function (pair) {
      document.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var key = el.getAttribute(pair[0]);
        var val = lang === "en" ? EN[key] : original.get(el)[pair[1]];
        if (val != null) el.setAttribute(pair[1], val);
      });
    });
  }

  function updateWhatsApp(lang) {
    document.querySelectorAll(".js-wa").forEach(function (a) {
      var type = a.getAttribute("data-wa") || "booking";
      var msg = (WA_MSG[lang] || WA_MSG.id)[type] || WA_MSG.id.booking;
      a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    });
  }

  var currentLang = "id";

  function setLang(lang, save) {
    if (lang !== "en") lang = "id";
    currentLang = lang;
    doc.lang = lang;
    translate(lang);
    updateWhatsApp(lang);
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "id_ID");
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    syncMenuLabel();
    if (save) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked */ }
    }
  }

  /* ---------- mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");

  function syncMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    var label = menuBtn.querySelector(".sr-only");
    if (!label) return;
    if (currentLang === "en") label.textContent = open ? EN["a11y.menuClose"] : EN["a11y.menu"];
    else label.textContent = open ? "Tutup menu" : "Buka menu";
  }

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    syncMenuLabel();
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (menuBtn.getAttribute("aria-expanded") === "true" && !e.target.closest(".site-header")) setMenu(false);
    });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- language toggle ---------- */
  document.querySelectorAll(".lang-toggle button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- reveal on scroll ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- year ---------- */
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- init ---------- */
  remember();
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage blocked */ }
  setLang(saved === "en" ? "en" : "id", false);
})();
