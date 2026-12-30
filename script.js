/* ==========================================================================
   YofiBalloon – Site Configuration & Interactive Features
   ========================================================================== */

/**
 * EDIT YOUR REAL BUSINESS LINKS HERE (updates the entire website automatically):
 * - whatsappNumber: digits only with country code (e.g. "972501234567" for 050-123-4567)
 * - whatsappMessage: unified pre-filled WhatsApp message used across the entire site
 * - phoneDisplay: formatted phone number for tel: links
 * - email: business email for booking form mailto fallback
 * - instagramUrl: full Instagram profile URL
 * - formspreeEndpoint: optional (e.g. "https://formspree.io/f/yourFormId") for direct email delivery
 */
const SITE_CONFIG = {
  businessName: "YofiBalloon – יפית מליק",
  whatsappNumber: "972504455793",
  whatsappMessage: "היי יפית! ראיתי את האתר שלך ואשמח לשמוע פרטים על עיצוב בלונים לאירוע",
  phoneDisplay: "+972-50-445-5793",
  email: "yafitbri@walla.co.il",
  instagramUrl: "https://www.instagram.com/yofiballoon",
  formspreeEndpoint: "" // Optional: paste Formspree/Web3Forms URL for direct email sending
};

/* ==========================================================================
   Event Categories Gallery Data (Page 4 interactive lightbox)
   ========================================================================== */
const CATEGORY_GALLERIES = {
  "bar-bat-mitzvah": {
    title: "בת / בר מצווה",
    desc: "עיצובי בלונים וקירות צילום יוקרתיים – חישוקים, קשתות ושערים בהתאמה מלאה לקונספט האירוע.",
    images: [
      { src: "assets/images/event-bat-mitzvah.webp", alt: "קיר צילום לבת מצווה בגווני ורוד פודרה ולבן עם ספרות מוארות 12" },
      { src: "assets/images/gallery/bar-bat-mitzvah/01-arch-olive-13.webp", alt: "קשת בלונים אורגנית בירוק זית, זהב ושמנת עם ספרות 13 לבר מצווה" },
      { src: "assets/images/gallery/bar-bat-mitzvah/02-hoop-purple-12.jpg", alt: "חישוק בלונים חגיגי בגינה בגווני סגול ולבן עם ספרות 12 לבת מצווה" },
      { src: "assets/images/gallery/bar-bat-mitzvah/04-columns-hearts-12.jpg", alt: "עמודי בלונים לבת מצווה עם ספרות 12 כסופות ולבבות בגווני ורוד עתיק וזהב" },
      { src: "assets/images/gallery/bar-bat-mitzvah/05-entrance-arch-12.jpg", alt: "שער בלונים בכניסה לאירוע בת מצווה בגווני תכלת, ורוד ולבן עם ספרות 12" },
      { src: "assets/images/gallery/bar-bat-mitzvah/06-black-gold-12.jpg", alt: "מעמד בלוני ספרות 12 כסופות עם כתר ובסיס שחור וזהב כרום לבת מצווה" },
      { src: "assets/images/gallery/bar-bat-mitzvah/07-blue-crown-13.jpg", alt: "מעמד בלוני ספרות 13 לבר מצווה עם כתר זהב ובסיס כחול וכסף" }
    ]
  },
  "brit": {
    title: "ברית / בריתה",
    desc: "עיצובים עדינים ואלגנטיים בגוונים רכים ליצירת אווירה מרגשת ומושלמת ביום המיוחד שלכם.",
    images: [
      { src: "assets/images/event-brit.webp", alt: "חישוק בלונים בגווני תכלת, כחול ושמנת עם קוביות BABY לברית" }
    ]
  },
  "bouquets": {
    title: "זרי בלונים",
    desc: "זרי בלונים מעוצבים בקפידה – הדרך המושלמת לרגש, להפתיע ולשמח בהתאמה אישית לכל אירוע.",
    images: [
      { src: "assets/images/gallery/bouquets/01-hollow-heart.jpg", alt: "סידור בלון לב חלול בגוון ורוד עתיק עם בלוני הליום רוז גולד ושמנת" },
      { src: "assets/images/gallery/bouquets/02-red-white-hearts.jpg", alt: "צמד זרי בלונים עומדים באדום ולבן פנינה עם לבבות כסף ומתנת בלונים" },
      { src: "assets/images/gallery/bouquets/03-star-helium-bouquet.jpg", alt: "זר בלוני הליום בסגול וזהב עם מרכז שולחן כוכב כסוף" },
      { src: "assets/images/gallery/bouquets/04-gold-gift-bouquet.jpg", alt: "מתנת בלונים בזהב כרום וסרט כסוף עם זר בלוני הליום בכחול וזהב" },
      { src: "assets/images/gallery/bouquets/05-blue-gift-bouquet.jpg", alt: "מתנת בלונים בכחול רויאל וזהב עם בלוני הליום תואמים" }
    ]
  },
  "birthday": {
    title: "הפתעת יום הולדת",
    desc: "עיצובי הפתעה מרשימים ומשמחים שיוצרים רגעים של התרגשות אמיתית לכל גיל.",
    images: [
      { src: "assets/images/gallery/birthday/01-room-blue-18.jpg", alt: "הפתעת יום הולדת 18 בסלון בגווני כחול, כסף וזהב עם כתר ומתנת בלונים" },
      { src: "assets/images/gallery/birthday/02-room-blush-17.jpg", alt: "הפתעת יום הולדת 17 בסלון בגווני ורוד בייבי, לבן ורוז גולד עם לב ענק" },
      { src: "assets/images/gallery/birthday/03-room-lilac-43.jpg", alt: "הפתעת יום הולדת 43 בסלון בגווני לילך, סגול, זהב וכסף עם כתר וכוכב" },
      { src: "assets/images/gallery/birthday/04-arch-pink-9.jpg", alt: "קשת בלונים אורגנית ליום הולדת 9 בגווני ורוד עתיק, שמנת וזהב כרום" },
      { src: "assets/images/gallery/birthday/05-hoop-navy-80.jpg", alt: "חישוק בלונים חגיגי בכחול כהה וזהב עם ספרות 80 כסופות" },
      { src: "assets/images/gallery/birthday/06-room-pink-30.jpg", alt: "הפתעת יום הולדת 30 בבית עם בלוני ספרות כסופים ובלוני הליום בתקרה" },
      { src: "assets/images/gallery/birthday/07-happy-birthday-room.jpg", alt: "הפתעת יום הולדת בבית עם אותיות HAPPY BIRTHDAY, מתנת בלונים והליום בתקרה" }
    ]
  },
  "custom-balloons": {
    title: "בלונים מעוצבים",
    desc: "בלונים יוקרתיים עם הקדשות אישיות, שילובי כרום וסטייל ייחודי לכל אירוע מיוחד.",
    images: [
      { src: "assets/images/gallery/custom-balloons/01-gold-crowns.jpg", alt: "צמד מרכזי שולחן מעוצבים עם כתרי זהב על בסיס כרום זהב ולבן" },
      { src: "assets/images/whyus-gold-50.webp", alt: "עיצוב בלונים יוקרתי ליום הולדת 50 בגווני זהב שמפניה ולבן עם כתר ובקבוק שמפניה" },
      { src: "assets/images/gallery/custom-balloons/02-luxury-50-crowns.jpg", alt: "עיצוב בלונים יוקרתי לספרות 50 בשחור וזהב עם צמד כתרים מוזהבים" },
      { src: "assets/images/gallery/custom-balloons/03-sculpted-bow-15.jpg", alt: "עיצוב בלונים יוקרתי עם פפיון רוז גולד מפוסל וספרות 15 בלבן מט" },
      { src: "assets/images/gallery/custom-balloons/04-themed-spongebob-26.jpg", alt: "עיצוב בלונים נושאי מותאם אישית עם בלוני בובספוג וספרות 26 בכסף וצהוב" }
    ]
  },
  "corporate": {
    title: "עיצוב אירועים עסקיים",
    desc: "עיצוב חלל בהתאמה אישית, בלונים ממותגים ושילוב צבעי המותג לשפה עיצובית מדויקת.",
    images: [
      { src: "assets/images/gallery/corporate/01-venue-orbs-tables.webp", alt: "עיצוב שולחנות אירוע עם ראנר ירוק מרווה, ורדים ורודים ובלוני הליום זהב ולבן" },
      { src: "assets/images/gallery/corporate/02-hall-round-tables.webp", alt: "אולם אירועים מעוצב עם שולחנות לבנים, ראנר מרווה ובלוני לב וכוכב" },
      { src: "assets/images/gallery/corporate/03-long-table-orbs.webp", alt: "שולחן אירוע ארוך מעוצב עם בלוני זהב ולבן וסידורי פרחים" },
      { src: "assets/images/gallery/corporate/04-centerpiece-pink-roses.webp", alt: "מרכז שולחן אלגנטי עם ורדים ורודים, אקליפטוס ואגרטלי זכוכית" },
      { src: "assets/images/gallery/corporate/05-centerpiece-white-roses.webp", alt: "מרכז שולחן עם ורדים לבנים, אקליפטוס וסרטי זהב על פלטת עץ" }
    ]
  }
};

/* ==========================================================================
   Authentic Client Testimonials (Page 5 rotating carousel)
   ========================================================================== */
const TESTIMONIALS = [
  {
    name: "יעקב סודרי",
    initials: "יס",
    event: "הפתעת יום הולדת ועיצוב מלא",
    messages: [
      "הייתה הפתעה אדירה! תודה רבה יצא מושלם.",
      "כל ההמלצות שלך עזרו מאוד – הפרחים, העוגה טעימה מאוד. שרק נזכה בשמחות! ותודה גם על המתנה, זה היה מכל הלב בשבילך."
    ],
    reply: "תודה 🙏🙏 שתהיה שבת שלום 🌸"
  },
  {
    name: "מישל",
    initials: "מי",
    event: "עיצוב בלונים ליום הולדת 43",
    messages: [
      "תודה אלופה יצא מהמם",
      "מרשים מאוד שווה את הכסף"
    ],
    reply: "שיהיה מזל טוב וחג שמייח 💫 באהבה 🌸💕"
  },
  {
    name: "אסנת פרס גלבוע",
    initials: "אפ",
    event: "עיצוב בלונים והפתעה",
    messages: [
      "וואאווווו יפית אין מילים. תודה רבה ❣️",
      "בוקר טוב, תודה. ההפתעה הייתה מדהימה 💛🩵 יש לך עמוד אינסטגרם?"
    ],
    reply: "באהבה 🤍 איזה משמח! תהנו ושבת שלום 💫"
  }
];

/* ==========================================================================
   Helpers: Wire WhatsApp & Social Links from SITE_CONFIG
   ========================================================================== */
function buildWhatsAppUrl(message = SITE_CONFIG.whatsappMessage) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

function wireBusinessLinks() {
  const waUrl = buildWhatsAppUrl();
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.setAttribute("href", waUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const ig = document.querySelector('[data-social="instagram"]');
  if (ig) ig.setAttribute("href", SITE_CONFIG.instagramUrl);

  const phone = document.querySelector('[data-social="phone"]');
  if (phone) phone.setAttribute("href", `tel:${SITE_CONFIG.phoneDisplay.replace(/[^\d+]/g, "")}`);

  const email = document.querySelector('[data-social="email"]');
  if (email) email.setAttribute("href", `mailto:${SITE_CONFIG.email}`);

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Sticky Navbar Brand Visibility (show navbar logo once hero logo scrolls off)
   ========================================================================== */
function initStickyNavBrand() {
  const siteNav = document.getElementById("siteNav");
  const navBrand = document.getElementById("navBrand");
  const heroLogo = document.getElementById("heroLogoImg");
  if (!siteNav || !navBrand || !heroLogo) return;

  function setDocked(docked) {
    siteNav.classList.toggle("is-docked", docked);
    if (docked) {
      navBrand.removeAttribute("aria-hidden");
      navBrand.removeAttribute("tabindex");
    } else {
      navBrand.setAttribute("aria-hidden", "true");
      navBrand.setAttribute("tabindex", "-1");
    }
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const scrolledPast = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
        setDocked(scrolledPast);
      },
      { threshold: 0 }
    );
    observer.observe(heroLogo);
  } else {
    const onScroll = () => {
      setDocked(heroLogo.getBoundingClientRect().bottom <= 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
}

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  if (!toggle || !menu) return;

  function setMenuOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "סגירת תפריט" : "פתיחת תפריט");
  }

  toggle.addEventListener("click", () => {
    setMenuOpen(menu.hidden);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}

/* ==========================================================================
   Rotating Testimonials Carousel
   ========================================================================== */
function initTestimonials() {
  const carousel = document.querySelector(".testimonial-carousel");
  const viewport = document.getElementById("testimonialViewport");
  const dotsWrap = document.getElementById("testimonialDots");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  if (!viewport || !dotsWrap) return;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let autoTimer = null;

  function renderDots(focusActive = false) {
    dotsWrap.innerHTML = "";
    TESTIMONIALS.forEach((item, idx) => {
      const isActive = idx === activeIndex;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.role = "tab";
      dot.id = `testimonialTab-${idx}`;
      dot.className = `carousel-dot${isActive ? " is-active" : ""}`;
      dot.tabIndex = isActive ? 0 : -1;
      dot.setAttribute("aria-label", `המלצה ${idx + 1} מתוך ${TESTIMONIALS.length} – ${item.name}`);
      dot.setAttribute("aria-selected", String(isActive));
      dot.setAttribute("aria-controls", "testimonialViewport");
      dot.addEventListener("click", () => {
        if (idx === activeIndex) return;
        const direction = idx > activeIndex ? "left" : "right";
        goTo(idx, direction, true);
        restartAuto();
      });
      dot.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goTo(activeIndex + 1, "left", true, true);
          restartAuto();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          goTo(activeIndex - 1, "right", true, true);
          restartAuto();
        } else if (e.key === "Home") {
          e.preventDefault();
          goTo(0, "right", true, true);
          restartAuto();
        } else if (e.key === "End") {
          e.preventDefault();
          goTo(TESTIMONIALS.length - 1, "left", true, true);
          restartAuto();
        }
      });
      dotsWrap.appendChild(dot);
      if (focusActive && isActive) {
        dot.focus();
      }
    });
  }

  function renderSlide(direction = null, announce = false, focusActiveDot = false) {
    const item = TESTIMONIALS[activeIndex];
    const bubblesHtml = item.messages
      .map((msg) => `<div class="wa-bubble wa-bubble-client">${msg}</div>`)
      .join("");
    const animClass =
      direction === "left"
        ? " slide-from-left"
        : direction === "right"
          ? " slide-from-right"
          : "";

    viewport.setAttribute("aria-live", announce ? "polite" : "off");
    viewport.innerHTML = `
      <article class="testimonial-card${animClass}" role="tabpanel" aria-roledescription="slide" aria-label="המלצה ${activeIndex + 1} מתוך ${TESTIMONIALS.length}" aria-labelledby="testimonialTab-${activeIndex}">
        <div class="wa-card-header">
          <div class="wa-client-info">
            <div class="wa-avatar" aria-hidden="true">${item.initials}</div>
            <div>
              <p class="wa-client-name">${item.name}</p>
              <p class="wa-client-event">${item.event}</p>
            </div>
          </div>
          <div class="wa-stars" role="img" aria-label="דירוג 5 מתוך 5 כוכבים"><span aria-hidden="true">★★★★★</span></div>
        </div>
        <div class="wa-chat-body">
          ${bubblesHtml}
          <div class="wa-bubble wa-bubble-yaffit">${item.reply}</div>
        </div>
      </article>
    `;
    renderDots(focusActiveDot);
  }

  function goTo(idx, direction = "left", announce = false, focusActiveDot = false) {
    activeIndex = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderSlide(direction, announce, focusActiveDot);
  }

  function startAuto() {
    stopAuto();
    if (reducedMotionQuery.matches) return;
    autoTimer = window.setInterval(() => goTo(activeIndex + 1, "left", false), 6500);
  }

  function stopAuto() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAuto() {
    stopAuto();
    startAuto();
  }

  prevBtn?.addEventListener("click", () => {
    goTo(activeIndex - 1, "right", true);
    restartAuto();
  });

  nextBtn?.addEventListener("click", () => {
    goTo(activeIndex + 1, "left", true);
    restartAuto();
  });

  const pauseTargets = [carousel, dotsWrap].filter(Boolean);
  pauseTargets.forEach((target) => {
    target.addEventListener("mouseenter", stopAuto);
    target.addEventListener("mouseleave", startAuto);
    target.addEventListener("focusin", stopAuto);
    target.addEventListener("focusout", (e) => {
      const nextFocus = e.relatedTarget;
      const stillInside = pauseTargets.some((el) => nextFocus && el.contains(nextFocus));
      if (!stillInside) startAuto();
    });
  });

  reducedMotionQuery.addEventListener?.("change", () => {
    if (reducedMotionQuery.matches) {
      stopAuto();
    } else {
      startAuto();
    }
  });

  renderSlide();
  startAuto();
}

/* ==========================================================================
   Category & Photo Lightbox Modal
   ========================================================================== */
function initGalleryModal() {
  const modal = document.getElementById("galleryModal");
  const panel = modal?.querySelector(".modal-panel");
  const titleEl = document.getElementById("modalTitle");
  const descEl = document.getElementById("modalDesc");
  const imgEl = document.getElementById("modalImage");
  const thumbsEl = document.getElementById("modalThumbs");
  const counterEl = document.getElementById("modalCounter");
  const waCta = document.getElementById("modalWaCta");
  const prevBtn = document.getElementById("modalPrev");
  const nextBtn = document.getElementById("modalNext");
  const closeBtn = document.getElementById("modalClose");
  if (!modal || !panel) return;

  const backgroundLandmarks = Array.from(document.body.children).filter(
    (el) => el !== modal && el.tagName !== "SCRIPT"
  );

  let currentImages = [];
  let currentIdx = 0;
  let lastFocusedElement = null;

  function getFocusableElements() {
    return Array.from(
      panel.querySelectorAll(
        'a[href], button:not([disabled]):not([hidden]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function setBackgroundInert(isInert) {
    backgroundLandmarks.forEach((el) => {
      if ("inert" in el) {
        el.inert = isInert;
      }
      if (isInert) {
        el.setAttribute("aria-hidden", "true");
      } else {
        el.removeAttribute("aria-hidden");
      }
    });
  }

  function renderModalImage() {
    const item = currentImages[currentIdx];
    if (!item) return;
    imgEl.src = item.src;
    imgEl.alt = item.alt || "";

    const multi = currentImages.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    thumbsEl.hidden = !multi;
    counterEl.textContent = multi ? `תמונה ${currentIdx + 1} מתוך ${currentImages.length}` : "";

    thumbsEl.innerHTML = "";
    if (multi) {
      currentImages.forEach((img, idx) => {
        const isActive = idx === currentIdx;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `modal-thumb${isActive ? " is-active" : ""}`;
        btn.setAttribute(
          "aria-label",
          `הצגת תמונה ${idx + 1} מתוך ${currentImages.length}${img.alt ? `: ${img.alt}` : ""}`
        );
        btn.setAttribute("aria-current", isActive ? "true" : "false");
        btn.innerHTML = `<img src="${img.src}" alt="">`;
        btn.addEventListener("click", () => {
          currentIdx = idx;
          renderModalImage();
        });
        thumbsEl.appendChild(btn);
      });
    }
  }

  function openModal({ title, desc, images, startIndex = 0 }) {
    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    currentImages = images;
    currentIdx = Math.max(0, Math.min(startIndex, images.length - 1));
    titleEl.textContent = title;
    descEl.textContent = desc || "";
    if (desc) {
      modal.setAttribute("aria-describedby", "modalDesc");
    } else {
      modal.removeAttribute("aria-describedby");
    }
    waCta.setAttribute("href", buildWhatsAppUrl());
    waCta.setAttribute("target", "_blank");
    waCta.setAttribute("rel", "noopener noreferrer");

    renderModalImage();
    modal.hidden = false;
    setBackgroundInert(true);
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = "";
    imgEl.removeAttribute("src");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  // Event category cards
  document.querySelectorAll(".event-card[data-category]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-category");
      const data = CATEGORY_GALLERIES[key];
      if (data) openModal(data);
    });
  });

  // Single photo cards (Services & Showcase trio)
  document.querySelectorAll("[data-lightbox-img]").forEach((el) => {
    const activate = () => {
      const src = el.getAttribute("data-lightbox-img");
      const title = el.getAttribute("data-lightbox-title") || "YofiBalloon";
      const desc = el.getAttribute("data-lightbox-desc") || "";
      const cardImg = el.querySelector("img");
      const alt = cardImg?.getAttribute("alt")?.replace(/^הגדלת תמונה:\s*/, "") || title;
      openModal({
        title,
        desc,
        images: [{ src, alt }]
      });
    };

    el.addEventListener("click", activate);

    if (el.tagName !== "BUTTON" && el.tagName !== "A") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    }
  });

  prevBtn.addEventListener("click", () => {
    currentIdx = (currentIdx - 1 + currentImages.length) % currentImages.length;
    renderModalImage();
  });

  nextBtn.addEventListener("click", () => {
    currentIdx = (currentIdx + 1) % currentImages.length;
    renderModalImage();
  });

  closeBtn.addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === "ArrowLeft" && currentImages.length > 1) nextBtn.click();
    if (e.key === "ArrowRight" && currentImages.length > 1) prevBtn.click();
  });
}

/* ==========================================================================
   Booking Form: Minimal Callback Submission
   ========================================================================== */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  const statusEl = document.getElementById("formStatus");
  const nameInput = document.getElementById("clientName");
  const phoneInput = document.getElementById("clientPhone");
  if (!form || !statusEl || !nameInput || !phoneInput) return;

  function setFieldValidity(input, isInvalid) {
    if (isInvalid) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", "formStatus");
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function setStatus(message, type = "") {
    statusEl.textContent = message;
    statusEl.className = type ? `form-status is-${type}` : "form-status";
    statusEl.setAttribute("role", type === "error" ? "alert" : "status");
  }

  [nameInput, phoneInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim()) {
        setFieldValidity(input, false);
      }
    });
  });

  function collectFormData() {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const nameInvalid = !name;
    const phoneInvalid = !phone;

    setFieldValidity(nameInput, nameInvalid);
    setFieldValidity(phoneInput, phoneInvalid);

    if (nameInvalid || phoneInvalid) {
      setStatus("אנא מלאו שם וטלפון כדי שאוכל לחזור אליכם.", "error");
      (nameInvalid ? nameInput : phoneInput).focus();
      return null;
    }

    return { name, phone };
  }

  function formatSummary(data) {
    return [
      "היי יפית! בקשה לחזרה מאתר YofiBalloon 🎈",
      `שם: ${data.name}`,
      `טלפון: ${data.phone}`
    ].join("\n");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = collectFormData();
    if (!data) return;

    if (SITE_CONFIG.formspreeEndpoint) {
      try {
        setStatus("שולח פרטים...");
        const res = await fetch(SITE_CONFIG.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            phone: data.phone
          })
        });
        if (!res.ok) throw new Error("Submit failed");
        setStatus("תודה רבה! הפרטים התקבלו ואחזור אליכם בהקדם.", "success");
        form.reset();
        setFieldValidity(nameInput, false);
        setFieldValidity(phoneInput, false);
      } catch {
        setStatus("אירעה שגיאה בשליחה. אפשר לשלוח הודעה ישירה בוואטסאפ למענה מיידי.", "error");
      }
      return;
    }

    const subject = encodeURIComponent(`בקשה לחזרה מאתר YofiBalloon – ${data.name}`);
    const body = encodeURIComponent(formatSummary(data));
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatus("נפתחה הודעת מייל מוכנה לשליחה עם הפרטים שלכם.", "success");
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  wireBusinessLinks();
  initStickyNavBrand();
  initMobileNav();
  initTestimonials();
  initGalleryModal();
  initBookingForm();
});
