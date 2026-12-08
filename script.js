"use strict";

/**
 * The Urban Crown Salon — Client-Side Interactivity
 * Pure Vanilla JavaScript | Zero External Dependencies
 */

/* ==========================================================================
   1. Single Source of Truth: Categories & Services
   ========================================================================== */
const CATEGORY_ORDER = [
  "Cutting",
  "Massage",
  "Bleach",
  "Hair Spa & Treatments",
  "Colour",
  "Face Clean Up",
  "Facial"
];

const SERVICES_DATA = [
  // 1. Cutting
  { id: "hair-cut", category: "Cutting", name: "Hair Cut", price: 150 },
  { id: "hair-cut-design", category: "Cutting", name: "Hair Cut Design", price: 180 },
  { id: "beard-save-shave", category: "Cutting", name: "Beard Save (Shave)", price: 50 },
  { id: "beard-set", category: "Cutting", name: "Beard Set", price: 80 },

  // 2. Massage
  { id: "gold-massage", category: "Massage", name: "Gold Massage", price: 300 },
  { id: "lotus-massage", category: "Massage", name: "Lotus Massage", price: 300 },
  { id: "gold-scrub", category: "Massage", name: "Gold Scrub", price: 300 },
  { id: "lotus-scrub", category: "Massage", name: "Lotus Scrub", price: 300 },
  { id: "diamond-massage", category: "Massage", name: "Diamond Massage", price: 300 },
  { id: "shahnaz-massage", category: "Massage", name: "Shahnaz Massage", price: 400 },
  { id: "hade-head-massage", category: "Massage", name: "Hade (Head) Massage", price: 100 },

  // 3. Bleach
  { id: "oxy-life-bleach", category: "Bleach", name: "Oxy Life Bleach", price: 300 },
  { id: "vlcc-bleach", category: "Bleach", name: "VLCC Bleach", price: 300 },
  { id: "gold-bleach", category: "Bleach", name: "Gold Bleach", price: 300 },
  { id: "raga-dtan", category: "Bleach", name: "Raga Dtan", price: 400 },
  { id: "o3-dtan", category: "Bleach", name: "O3+ Dtan", price: 500 },
  { id: "ozone-dtan", category: "Bleach", name: "Ozone Dtan", price: 300 },

  // 4. Hair Spa & Treatments
  { id: "street-spa", category: "Hair Spa & Treatments", name: "Street Spa", price: 500 },
  { id: "loreal-spa", category: "Hair Spa & Treatments", name: "Loreal Spa", price: 700 },
  { id: "matrix-spa", category: "Hair Spa & Treatments", name: "Matrix Spa", price: 800 },
  { id: "hair-shampoo-conditioner", category: "Hair Spa & Treatments", name: "Hair Shampoo and Conditioner", price: 100 },
  { id: "hair-straightening", category: "Hair Spa & Treatments", name: "Hair Straightening", price: 500 },

  // 5. Colour
  { id: "fruit-colour", category: "Colour", name: "Fruit Colour", price: 250 },
  { id: "streek-colour", category: "Colour", name: "Streek Colour", price: 300 },
  { id: "matrix-colour", category: "Colour", name: "Matrix Colour", price: 400 },
  { id: "loreal-colour", category: "Colour", name: "Loreal Colour", price: 500 },
  { id: "inova-colour", category: "Colour", name: "Inova Colour", price: 700 },
  { id: "highlight-hair-colour", category: "Colour", name: "Highlight Hair Colour", price: 1000 },

  // 6. Face Clean Up
  { id: "natures-gold-clean-up", category: "Face Clean Up", name: "Nature's Gold Clean Up", price: 500 },
  { id: "oxy-life-clean-up", category: "Face Clean Up", name: "Oxy Life Clean Up", price: 700 },

  // 7. Facial
  { id: "oxy-life-facial", category: "Facial", name: "Oxy Life Facial", price: 1200 },
  { id: "lotus-facial", category: "Facial", name: "Lotus Facial", price: 1500 },
  { id: "vlcc-facial", category: "Facial", name: "VLCC Facial", price: 1800 },
  { id: "natures-gold-facial", category: "Facial", name: "Nature's Gold Facial", price: 2000 },
  { id: "shahnaz-facial", category: "Facial", name: "Shahnaz Facial", price: 2000 },
  { id: "o3-facial", category: "Facial", name: "O3+ Facial", price: 2500 }
];

const GALLERY_ITEMS = [
  {
    src: "assets/images/salon/salon-interior-main.jpeg",
    alt: "Interior view of The Urban Crown Salon showing reclining barber chairs, illuminated mirrors, wash station, and marble-patterned interior",
    caption: "Grooming Lounge & Seating — Air-conditioned interior at Ravidas Gate, Lanka"
  },
  {
    src: "assets/images/salon/salon-grooming-station.jpeg",
    alt: "Styling trolley, hair dryer, beard care liquids, and wall-mounted price list inside The Urban Crown Salon",
    caption: "Grooming Station & Care Products — Stocked tools and grooming essentials"
  },
  {
    src: "assets/images/salon/salon-storefront-night.jpeg",
    alt: "Evening exterior of The Urban Crown Salon showing the main illuminated signboard and glass entrance",
    caption: "Lanka Storefront — Illuminated entrance on Trama Center Road"
  },
  {
    src: "assets/images/salon/salon-bhu-standee.jpeg",
    alt: "The Urban Crown Salon standee board highlighting 15% discount for BHU students and core grooming services",
    caption: "BHU 15% Student Discount Board — Available on all services with valid student ID"
  },
  {
    src: "assets/images/salon/salon-door-emblem.jpeg",
    alt: "Close-up of the custom bearded gentleman and scissors decal on the glass entrance of the salon",
    caption: "Entrance Glass Emblem — Custom barber artwork at the salon entrance"
  },
  {
    src: "assets/images/salon/salon-exterior-wide.jpeg",
    alt: "Wide evening view of The Urban Crown Salon exterior showing the air-conditioned salon interior and signage",
    caption: "Ravidas Gate Location — Nagwan Chauraha, Lanka, Varanasi"
  },
  {
    src: "assets/images/salon/salon-price-list.jpeg",
    alt: "Printed price list displayed inside The Urban Crown Salon showing service categories and rates",
    caption: "In-Salon Price Menu Display — Online menu reflects the official listed service rates"
  }
];

const BHU_DISCOUNT_RATE = 0.15;
const SALON_PHONE_DISPLAY = "7233926293";

/* ==========================================================================
   2. Utility Helpers
   ========================================================================== */
function formatINR(amount) {
  const rounded = Math.round(amount * 100) / 100;
  const formatted = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  return "\u20B9" + formatted;
}

function getServiceById(serviceId) {
  return SERVICES_DATA.find((service) => service.id === serviceId) || null;
}

function calculateBhuBreakdown(price) {
  const saved = Math.round(price * BHU_DISCOUNT_RATE * 100) / 100;
  const finalPrice = Math.round((price - saved) * 100) / 100;
  return { original: price, saved, finalPrice };
}

function populateGroupedServiceSelect(selectEl, includePlaceholder) {
  if (!selectEl) return;
  selectEl.replaceChildren();

  if (includePlaceholder) {
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select a grooming service...";
    selectEl.appendChild(placeholder);
  }

  CATEGORY_ORDER.forEach((category) => {
    const groupServices = SERVICES_DATA.filter((item) => item.category === category);
    if (!groupServices.length) return;

    const optgroup = document.createElement("optgroup");
    optgroup.label = category;

    groupServices.forEach((service) => {
      const option = document.createElement("option");
      option.value = service.id;
      option.textContent = `${service.name} (${formatINR(service.price)})`;
      optgroup.appendChild(option);
    });

    selectEl.appendChild(optgroup);
  });
}

/* ==========================================================================
   3. Navigation, Ribbon & Scroll Behaviour
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const ribbon = document.getElementById("bhu-ribbon");
  const closeRibbonBtn = document.getElementById("close-bhu-ribbon");
  const floatingCta = document.getElementById("floating-cta");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (closeRibbonBtn && ribbon) {
    closeRibbonBtn.addEventListener("click", () => {
      ribbon.hidden = true;
    });
  }

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Header scroll state & floating CTA visibility
  const appointmentSection = document.getElementById("appointment");
  const contactSection = document.getElementById("contact");

  function updateScrollUI() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    if (floatingCta) {
      const pastHero = window.scrollY > 360;
      let hideForLowerSections = false;

      [appointmentSection, contactSection].forEach((sec) => {
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.85 && rect.bottom > 100) {
          hideForLowerSections = true;
        }
      });

      floatingCta.classList.toggle("is-hidden", !pastHero || hideForLowerSections);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Active nav highlighting via IntersectionObserver
  const observedSections = ["home", "about", "services", "gallery", "offers", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }
}

/* ==========================================================================
   4. Interactive Services Menu (Categories, Search, Expandable Cards)
   ========================================================================== */
function initServicesMenu(onBookService, onCalculateService) {
  const tabsContainer = document.getElementById("category-tabs");
  const gridContainer = document.getElementById("services-grid");
  const searchInput = document.getElementById("service-search");
  const clearSearchBtn = document.getElementById("clear-search");
  const summaryEl = document.getElementById("menu-result-summary");
  const emptyEl = document.getElementById("services-empty");
  const resetFiltersBtn = document.getElementById("reset-menu-filters");

  if (!tabsContainer || !gridContainer) return;

  let activeCategory = "All";
  let searchQuery = "";
  let expandedServiceId = null;

  function renderTabs() {
    tabsContainer.replaceChildren();
    const categories = ["All", ...CATEGORY_ORDER];

    categories.forEach((category) => {
      const count =
        category === "All"
          ? SERVICES_DATA.length
          : SERVICES_DATA.filter((item) => item.category === category).length;

      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "category-tab" + (activeCategory === category ? " is-active" : "");
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(activeCategory === category));

      const labelSpan = document.createElement("span");
      labelSpan.textContent = category;

      const countSpan = document.createElement("span");
      countSpan.className = "category-tab__count";
      countSpan.textContent = `(${count})`;

      tab.append(labelSpan, countSpan);

      tab.addEventListener("click", () => {
        activeCategory = category;
        renderTabs();
        renderServices();
      });

      tabsContainer.appendChild(tab);
    });
  }

  function buildServiceCard(service) {
    const isExpanded = expandedServiceId === service.id;
    const { saved, finalPrice } = calculateBhuBreakdown(service.price);

    const card = document.createElement("article");
    card.className = "service-card" + (isExpanded ? " is-expanded" : "");

    const summaryBtn = document.createElement("button");
    summaryBtn.type = "button";
    summaryBtn.className = "service-card__summary";
    summaryBtn.setAttribute("aria-expanded", String(isExpanded));

    const leftDiv = document.createElement("div");
    const catSpan = document.createElement("span");
    catSpan.className = "service-card__category";
    catSpan.textContent = service.category;

    const titleEl = document.createElement("h3");
    titleEl.className = "service-card__title";
    titleEl.textContent = service.name;
    leftDiv.append(catSpan, titleEl);

    const rightDiv = document.createElement("div");
    rightDiv.className = "service-card__right";

    const priceSpan = document.createElement("span");
    priceSpan.className = "service-card__price";
    priceSpan.textContent = formatINR(service.price);

    const chevronSpan = document.createElement("span");
    chevronSpan.className = "service-card__chevron";
    chevronSpan.setAttribute("aria-hidden", "true");
    chevronSpan.textContent = "\u25BE";

    rightDiv.append(priceSpan, chevronSpan);
    summaryBtn.append(leftDiv, rightDiv);

    const detailsDiv = document.createElement("div");
    detailsDiv.className = "service-card__details";
    detailsDiv.hidden = !isExpanded;

    const bhuRow = document.createElement("div");
    bhuRow.className = "service-card__bhu-row";

    const bhuLabel = document.createElement("span");
    bhuLabel.textContent = `With BHU Student ID (15% OFF — save ${formatINR(saved)}):`;

    const bhuPrice = document.createElement("strong");
    bhuPrice.textContent = formatINR(finalPrice);

    bhuRow.append(bhuLabel, bhuPrice);

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "service-card__actions";

    const bookBtn = document.createElement("button");
    bookBtn.type = "button";
    bookBtn.className = "btn btn--bronze btn--sm";
    bookBtn.textContent = "Book This Service";
    bookBtn.addEventListener("click", () => {
      onBookService(service.id);
    });

    const calcBtn = document.createElement("button");
    calcBtn.type = "button";
    calcBtn.className = "btn btn--outline-bronze btn--sm";
    calcBtn.textContent = "BHU Price Breakdown";
    calcBtn.addEventListener("click", () => {
      onCalculateService(service.id);
    });

    actionsDiv.append(bookBtn, calcBtn);
    detailsDiv.append(bhuRow, actionsDiv);

    summaryBtn.addEventListener("click", () => {
      expandedServiceId = expandedServiceId === service.id ? null : service.id;
      renderServices();
    });

    card.append(summaryBtn, detailsDiv);
    return card;
  }

  function renderServices() {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = SERVICES_DATA.filter((service) => {
      const matchesCategory = activeCategory === "All" || service.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        service.name.toLowerCase().includes(normalizedQuery) ||
        service.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });

    gridContainer.replaceChildren();

    if (filtered.length === 0) {
      if (emptyEl) emptyEl.hidden = false;
    } else {
      if (emptyEl) emptyEl.hidden = true;
      filtered.forEach((service) => {
        gridContainer.appendChild(buildServiceCard(service));
      });
    }

    if (summaryEl) {
      const catLabel = activeCategory === "All" ? "all categories" : activeCategory;
      const querySuffix = normalizedQuery ? ` matching "${searchQuery.trim()}"` : "";
      summaryEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "service" : "services"} in ${catLabel}${querySuffix}`;
    }

    if (clearSearchBtn) {
      clearSearchBtn.hidden = normalizedQuery.length === 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderServices();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      renderServices();
      searchInput.focus();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      activeCategory = "All";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      renderTabs();
      renderServices();
    });
  }

  renderTabs();
  renderServices();
}

/* ==========================================================================
   5. BHU Student 15% Discount Calculator
   ========================================================================== */
function initDiscountCalculator(onEnquireWithBhu) {
  const selectEl = document.getElementById("calc-service-select");
  const nameEl = document.getElementById("calc-service-name");
  const originalEl = document.getElementById("calc-original-price");
  const savedEl = document.getElementById("calc-amount-saved");
  const finalEl = document.getElementById("calc-final-price");
  const quickPickButtons = document.querySelectorAll(".quick-pick-btn");
  const enquireBtn = document.getElementById("enquire-with-bhu");

  if (!selectEl) return;

  populateGroupedServiceSelect(selectEl, false);

  function updateCalculator(serviceId) {
    const service = getServiceById(serviceId) || SERVICES_DATA[0];
    if (!service) return;

    selectEl.value = service.id;
    const { original, saved, finalPrice } = calculateBhuBreakdown(service.price);

    if (nameEl) nameEl.textContent = service.name;
    if (originalEl) originalEl.textContent = formatINR(original);
    if (savedEl) savedEl.textContent = `- ${formatINR(saved)}`;
    if (finalEl) finalEl.textContent = formatINR(finalPrice);
  }

  selectEl.addEventListener("change", (event) => {
    updateCalculator(event.target.value);
  });

  quickPickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-service-id");
      if (id) updateCalculator(id);
    });
  });

  if (enquireBtn) {
    enquireBtn.addEventListener("click", () => {
      onEnquireWithBhu(selectEl.value);
    });
  }

  updateCalculator(SERVICES_DATA[0].id);

  return {
    selectService(serviceId) {
      updateCalculator(serviceId);
      const offersSection = document.getElementById("offers");
      if (offersSection) {
        offersSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };
}

/* ==========================================================================
   6. Gallery Resilience & Lightbox Viewer
   ========================================================================== */
function initGalleryLightbox() {
  const triggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const galleryImgs = document.querySelectorAll("#gallery-grid img, .hero-frame img, .about-photo img");
  const lightbox = document.getElementById("gallery-lightbox");
  const backdrop = document.getElementById("lightbox-backdrop");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");

  // Graceful image error fallback so broken assets never collapse layout
  galleryImgs.forEach((img) => {
    img.addEventListener("error", () => {
      const parentItem = img.closest(".gallery-item");
      if (parentItem) parentItem.classList.add("gallery-item--broken");
      img.style.visibility = "hidden";
    });
  });

  if (!lightbox || !triggers.length) return;

  let currentIndex = 0;
  let lastFocusedElement = null;

  function renderSlide(index) {
    const total = GALLERY_ITEMS.length;
    currentIndex = (index + total) % total;
    const item = GALLERY_ITEMS[currentIndex];

    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;
    }
  }

  function openLightbox(index) {
    lastFocusedElement = document.activeElement;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const idx = Number(trigger.getAttribute("data-gallery-index")) || 0;
      openLightbox(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(currentIndex + 1);
    }
  });
}

/* ==========================================================================
   7. Appointment Enquiry Form (Static Validation & Honest Enquiry Prep)
   ========================================================================== */
function initAppointmentForm() {
  const form = document.getElementById("enquiry-form");
  const nameInput = document.getElementById("customer-name");
  const phoneInput = document.getElementById("customer-phone");
  const serviceSelect = document.getElementById("preferred-service");
  const dateInput = document.getElementById("preferred-date");
  const timeInput = document.getElementById("preferred-time");
  const bhuCheckbox = document.getElementById("bhu-student-check");
  const messageInput = document.getElementById("optional-message");

  const outputPanel = document.getElementById("enquiry-output");
  const previewEl = document.getElementById("enquiry-message-preview");
  const copyBtn = document.getElementById("copy-enquiry-btn");
  const copyFeedbackEl = document.getElementById("copy-feedback");
  const smsLink = document.getElementById("sms-enquiry-link");

  if (!form || !serviceSelect) return null;

  populateGroupedServiceSelect(serviceSelect, true);

  // Set minimum date to today (local date)
  if (dateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function validateForm() {
    let isValid = true;
    let firstInvalidEl = null;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "error-customer-name", "Please enter your name (at least 2 characters).");
      isValid = false;
      firstInvalidEl = firstInvalidEl || nameInput;
    } else {
      setFieldError(nameInput, "error-customer-name", "");
    }

    const digitsOnly = phoneInput.value.replace(/\D/g, "");
    const validIndianPhone =
      (digitsOnly.length === 10 && /^[6-9]/.test(digitsOnly)) ||
      (digitsOnly.length === 12 && digitsOnly.startsWith("91") && /^[6-9]/.test(digitsOnly.slice(2)));
    if (!validIndianPhone) {
      setFieldError(phoneInput, "error-customer-phone", "Please enter a valid 10-digit Indian mobile number.");
      isValid = false;
      firstInvalidEl = firstInvalidEl || phoneInput;
    } else {
      setFieldError(phoneInput, "error-customer-phone", "");
    }

    if (!serviceSelect.value) {
      setFieldError(serviceSelect, "error-preferred-service", "Please choose a preferred service.");
      isValid = false;
      firstInvalidEl = firstInvalidEl || serviceSelect;
    } else {
      setFieldError(serviceSelect, "error-preferred-service", "");
    }

    if (!dateInput.value) {
      setFieldError(dateInput, "error-preferred-date", "Please select a preferred date.");
      isValid = false;
      firstInvalidEl = firstInvalidEl || dateInput;
    } else if (dateInput.min && dateInput.value < dateInput.min) {
      setFieldError(dateInput, "error-preferred-date", "Please select today or a future date.");
      isValid = false;
      firstInvalidEl = firstInvalidEl || dateInput;
    } else {
      setFieldError(dateInput, "error-preferred-date", "");
    }

    if (!timeInput.value) {
      setFieldError(timeInput, "error-preferred-time", "Please select a preferred time.");
      isValid = false;
      firstInvalidEl = firstInvalidEl || timeInput;
    } else {
      setFieldError(timeInput, "error-preferred-time", "");
    }

    if (!isValid && firstInvalidEl) {
      firstInvalidEl.focus();
    }

    return isValid;
  }

  function formatReadableTime(time24) {
    const [hoursStr, minutesStr] = time24.split(":");
    const hours = Number(hoursStr);
    if (Number.isNaN(hours)) return time24;
    const period = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;
    return `${hours12}:${minutesStr} ${period}`;
  }

  let latestEnquiryText = "";

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const service = getServiceById(serviceSelect.value);
    const serviceLabel = service ? `${service.name} (${formatINR(service.price)})` : serviceSelect.value;
    const isBhu = Boolean(bhuCheckbox && bhuCheckbox.checked);

    const lines = [
      "Appointment Enquiry — The Urban Crown Salon",
      `Name: ${nameInput.value.trim()}`,
      `Phone: ${phoneInput.value.trim()}`,
      `Service: ${serviceLabel}`,
      `Preferred Date: ${dateInput.value}`,
      `Preferred Time: ${formatReadableTime(timeInput.value)}`
    ];

    if (isBhu && service) {
      const { finalPrice } = calculateBhuBreakdown(service.price);
      lines.push(`BHU Student Offer: Yes (15% OFF with valid ID — Est. ${formatINR(finalPrice)})`);
    } else if (isBhu) {
      lines.push("BHU Student Offer: Yes (15% OFF with valid ID)");
    }

    const extraNotes = messageInput ? messageInput.value.trim() : "";
    if (extraNotes) {
      lines.push(`Notes: ${extraNotes}`);
    }

    lines.push("Status: Enquiry prepared online — awaiting confirmation from salon.");

    latestEnquiryText = lines.join("\n");

    if (previewEl) {
      previewEl.textContent = latestEnquiryText;
    }
    if (smsLink) {
      smsLink.href = `sms:+91${SALON_PHONE_DISPLAY}?body=${encodeURIComponent(latestEnquiryText)}`;
    }
    if (copyFeedbackEl) {
      copyFeedbackEl.textContent = "";
    }
    if (outputPanel) {
      outputPanel.hidden = false;
      outputPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  // Clear field errors interactively as user corrects them
  [nameInput, phoneInput, serviceSelect, dateInput, timeInput].forEach((input) => {
    if (!input) return;
    input.addEventListener("input", () => {
      input.classList.remove("is-invalid");
      const err = document.getElementById(`error-${input.id}`);
      if (err) err.textContent = "";
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!latestEnquiryText) return;
      try {
        await navigator.clipboard.writeText(latestEnquiryText);
        if (copyFeedbackEl) {
          copyFeedbackEl.textContent = "Enquiry message copied. You can paste it or call 7233926293 to confirm.";
        }
      } catch (_err) {
        if (copyFeedbackEl) {
          copyFeedbackEl.textContent = "Copy unavailable in this browser — please select the text above or call 7233926293.";
        }
      }
    });
  }

  return {
    prefillService(serviceId, withBhuOffer) {
      if (serviceId && getServiceById(serviceId)) {
        serviceSelect.value = serviceId;
        serviceSelect.classList.remove("is-invalid");
        const err = document.getElementById("error-preferred-service");
        if (err) err.textContent = "";

        serviceSelect.classList.add("is-prefilled");
        window.setTimeout(() => serviceSelect.classList.remove("is-prefilled"), 1600);
      }

      if (typeof withBhuOffer === "boolean" && bhuCheckbox) {
        bhuCheckbox.checked = withBhuOffer;
      }

      const appointmentSection = document.getElementById("appointment");
      if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(() => {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 450);
    }
  };
}

/* ==========================================================================
   8. Scroll Reveal Animations
   ========================================================================== */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

/* ==========================================================================
   9. Cinematic Silk Scarf Editorial Intro (3.4s, Skippable)
   ========================================================================== */
function initEditorialIntro() {
  const introEl = document.getElementById("editorial-intro");
  const skipBtn = document.getElementById("skip-intro-btn");
  const replayBtn = document.getElementById("replay-intro-btn");

  if (!introEl) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let sweepTimer = null;
  let hideTimer = null;

  function clearIntroTimers() {
    if (sweepTimer) window.clearTimeout(sweepTimer);
    if (hideTimer) window.clearTimeout(hideTimer);
    sweepTimer = null;
    hideTimer = null;
  }

  function finishIntro(immediate) {
    clearIntroTimers();
    if (immediate) {
      introEl.hidden = true;
      introEl.classList.remove("is-playing", "is-sweeping");
      document.body.classList.remove("no-scroll");
      return;
    }

    introEl.classList.add("is-sweeping");
    hideTimer = window.setTimeout(() => {
      introEl.hidden = true;
      introEl.classList.remove("is-playing", "is-sweeping");
      document.body.classList.remove("no-scroll");
    }, 1000);
  }

  function playIntro() {
    if (prefersReduced) return;
    clearIntroTimers();

    introEl.classList.remove("is-playing", "is-sweeping");
    introEl.hidden = false;
    document.body.classList.add("no-scroll");

    // Force style flush so repeated playback re-triggers CSS transitions cleanly
    void introEl.offsetWidth;

    window.requestAnimationFrame(() => {
      introEl.classList.add("is-playing");
    });

    sweepTimer = window.setTimeout(() => {
      finishIntro(false);
    }, 2350);
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", () => finishIntro(false));
  }

  document.addEventListener("keydown", (event) => {
    if (!introEl.hidden && event.key === "Escape") {
      finishIntro(false);
    }
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "auto" });
      playIntro();
    });
  }

  const hash = window.location.hash;
  const isDeepLink = Boolean(hash && hash !== "#home");
  if (!prefersReduced && !isDeepLink) {
    playIntro();
  }
}

/* ==========================================================================
   10. Bootstrap Application
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initEditorialIntro();
  initNavigation();
  const bookingController = initAppointmentForm();
  const calcController = initDiscountCalculator((serviceId) => {
    if (bookingController) {
      bookingController.prefillService(serviceId, true);
    }
  });

  initServicesMenu(
    (serviceId) => {
      if (bookingController) {
        bookingController.prefillService(serviceId, false);
      }
    },
    (serviceId) => {
      if (calcController) {
        calcController.selectService(serviceId);
      }
    }
  );

  initGalleryLightbox();
  initScrollReveal();
});
