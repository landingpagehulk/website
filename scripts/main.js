const navigationEntry = performance.getEntriesByType("navigation")[0];

const currentDateLabel = document.querySelector("[data-current-date]");

if (currentDateLabel instanceof HTMLTimeElement) {
  const updateCurrentDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const formattedDate = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(now).toUpperCase();

    currentDateLabel.dateTime = `${year}-${month}-${day}`;
    currentDateLabel.textContent = `UPDATED: ${formattedDate}`;
  };

  const updateAtMidnight = () => {
    updateCurrentDate();
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    window.setTimeout(updateAtMidnight, tomorrow.getTime() - now.getTime());
  };

  updateAtMidnight();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      updateCurrentDate();
    }
  });
}

if (navigationEntry?.type !== "back_forward" && !window.location.hash && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
  window.addEventListener("pageshow", () => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previousScrollBehavior;
  }, { once: true });
}

const previewDialog = document.querySelector(".preview-dialog");
const openPreviewButton = document.querySelector("[data-open-preview]");
const closePreviewButton = document.querySelector("[data-close-preview]");

if (previewDialog instanceof HTMLDialogElement) {
  const previewVideo = previewDialog.querySelector("iframe[data-src]");

  openPreviewButton?.addEventListener("click", () => {
    if (previewVideo instanceof HTMLIFrameElement) {
      previewVideo.src = previewVideo.dataset.src;
    }
    previewDialog.showModal();
  });

  closePreviewButton?.addEventListener("click", () => {
    previewDialog.close();
  });

  previewDialog.addEventListener("click", (event) => {
    if (event.target === previewDialog) {
      previewDialog.close();
    }
  });

  previewDialog.addEventListener("close", () => {
    if (previewVideo instanceof HTMLIFrameElement) {
      previewVideo.src = "about:blank";
    }
  });
}

const caseSlides = [
  {
    id: "wellness-nest",
    category: "supplements",
    categoryLabel: "Health & Wellness",
    brandColor: "#1F644F",
    title: "Wellness Nest",
    url: "https://wellnessnest.co/products/shilasource-himalayan-shilajit-resin",
    challenge: "ShilaSource helps men reclaim their drive and confidence, but the original page felt too gentle, buried its strongest proof, and failed to make the 90-day offer feel urgent or compelling.",
    stats: { sales: "$210K+ SALES", cvr: "3.2%+ CVR", aov: "31%+ AOV" },
    bullets: [
      "Section-by-Section, Data-Driven Experiments",
      "Bold, AI-Assisted Copy and Visuals",
      "Six Benefit Icons in a Scannable Outcome Grid",
      "Testimonial-Backed Gold CTA",
    ],
    comparison: {
      fallback: "images/case-wellness-nest-comparison.jpg",
      width: 927,
      height: 1189,
      alt: "Wellness Nest ShilaSource product page before and after CRO redesign",
    },
  },
  {
    id: "longevity-store",
    category: "supplements",
    categoryLabel: "Health & Wellness",
    brandColor: "#611B26",
    title: "The Longevity Store",
    url: "https://thelongevitystore.com/products/longevity-one",
    challenge: "Longevity One replaces ten-plus supplements with one daily drink, but the old page underplayed its value, buried free gifts, and made the subscription offer hard to understand quickly for visitors.",
    stats: { sales: "$188K+ SALES", cvr: "45%+ CVR Uplift", aov: "13%+ AOV" },
    bullets: [
      "Whole Lander Design by Creative",
      "Buy Box And Offer Made Easy To Understand",
      "All 90-Day, 30-Day, One-Time Options Optimized",
      "Benefit-Led Product Storytelling",
    ],
    comparison: {
      fallback: "images/case-longevity-comparison.jpg",
      width: 927,
      height: 1205,
      alt: "The Longevity Store product page before and after CRO redesign",
    },
  },
  {
    id: "elare",
    category: "supplements",
    categoryLabel: "Supplements",
    brandColor: "#AF5054",
    title: "Elaré",
    url: "https://elare.store/products/aged-garlic-extract-7500mg-odorless?variant=50881080295717",
    challenge: "Elaré had a strong odorless formula, but shoppers saw mismatched benefits, limited education, and scattered proof, making its 24-month aging story and bundle value easy to miss.",
    stats: { sales: "$365K+ SALES", cvr: "80%+ CVR Uplift", aov: "11%+ AOV" },
    bullets: [
      "Brand-Led Visual Refresh",
      "Clear Bundle Tiers That Make the Best Value Obvious",
      "Improved Reviews and Product Education",
      "Free E-book Bonus Highlighted",
    ],
    comparison: {
      fallback: "images/case-elare-comparison.jpg",
      width: 950,
      height: 1205,
      alt: "Elaré aged garlic extract product page before and after CRO redesign",
    },
  },
  {
    id: "boochbod",
    category: "supplements",
    categoryLabel: "Supplements",
    brandColor: "#09756F",
    title: "BoochBod",
    url: "https://www.boochbod.com/products/boochbod-probiotic-kombucha-gummies?variant=53051148599603",
    challenge: "BoochBod turned real kombucha into a daily gummy, but the original page felt flat, explained benefits poorly, and made subscription savings and frequency choices harder to understand than they needed to be.",
    stats: { sales: "$128K+ SALES", cvr: "73%+ CVR Uplift", aov: "18%+ AOV" },
    bullets: [
      "Real-Time UGC and Reviews Added",
      "Autoship Savings Lead with Clear Frequency Choices",
      "Bundle and Subscription Offers Simplified",
      "Lab Testing and Trust Signals Highlighted",
    ],
    comparison: {
      fallback: "images/case-boochbod-comparison.jpg",
      width: 927,
      height: 1189,
      alt: "BoochBod probiotic kombucha gummies product page before and after CRO redesign",
    },
  },
  {
    id: "wild-earth",
    category: "supplements",
    categoryLabel: "Supplements",
    brandColor: "#697A27",
    title: "Wild Earth",
    url: "https://wildearth.com/products/performance-formula-dog-food?variant=40703971033131",
    challenge: "Wild Earth sold plant-based performance food for dogs, but skeptical owners needed clearer proof, and the original page did not make bag sizes or subscription savings easy to understand.",
    stats: { sales: "$174K+ REVENUE", cvr: "3.02% CVR", aov: "24%+ AOV" },
    bullets: [
      "Refreshed Green-Bag Product Hero",
      "Large-Bag Savings and Subscription Made Clear",
      "Comparison, Ingredients, and FAQ Reworked to Build Trust",
      "30-Day Happiness Guarantee",
    ],
    comparison: {
      fallback: "images/case-wild-earth-comparison.jpg",
      width: 927,
      height: 1199,
      alt: "Wild Earth plant-based dog food product page before and after CRO redesign",
    },
  },
  {
    id: "super-coffee",
    category: "food",
    categoryLabel: "Food & Bev",
    brandColor: "#9B5B12",
    title: "Super Coffee",
    url: "https://www.drinksupercoffee.com/products/triple-shot-super-espresso-11oz",
    challenge: "Super Coffee packed triple espresso, B vitamins, and L-theanine into one can, but the original page looked plain and made flavor and subscription choices unnecessarily confusing for daily shoppers.",
    stats: { sales: "$328K+ SALES", cvr: "2.32% CVR", aov: "11%+ AOV" },
    bullets: [
      "Cinematic Product-Pour Hero",
      "Flavor, Frequency, and Savings Made Easy to Compare",
      "UGC, Comparison, and FAQ Sections Reworked",
      "Positive Energy Promise Brought Forward",
    ],
    comparison: {
      fallback: "images/case-super-coffee-comparison.jpg",
      width: 927,
      height: 1189,
      alt: "Super Coffee triple-shot espresso product page before and after CRO redesign",
    },
  },
  {
    id: "javvy-coffee",
    category: "food",
    categoryLabel: "Food & Bev",
    brandColor: "#9D1C31",
    title: "Javvy Coffee",
    url: "https://try.javvycoffee.com/",
    challenge: "Javvy needed a new landing page to sell protein coffee, explain bundles and free gifts clearly, and make choosing a flavor and subscription simple for daily shoppers.",
    stats: { sales: "$301K+ SALES", cvr: "102% CVR Uplift", aov: "41%+ AOV" },
    bullets: [
      "Landing Page Designed from Scratch",
      "Free Gifts That Strengthen Bundle Value",
      "Flavor, Reviews, and Product Comparison Brought Together",
      "Cancel-Anytime Subscription Reassurance Added",
    ],
    comparison: {
      fallback: "images/case-javvy-coffee-comparison.jpg",
      width: 927,
      height: 1189,
      alt: "Javvy Coffee protein coffee landing page before and after CRO redesign",
    },
  },
  {
    id: "nuday",
    category: "food",
    categoryLabel: "Food & Bev",
    brandColor: "#087B49",
    title: "NUDAY",
    url: "https://drinknuday.com/products/nuday-hydration-focus-mix",
    challenge: "NUDAY needed a new page to explain caffeine-free hydration and focus, make the afternoon-crash problem relatable, and turn curious visitors into confident subscribers without overwhelming them.",
    stats: { sales: "$301K+/MONTH", cvr: "3.66% CVR", aov: "$43 AOV" },
    bullets: [
      "Black-and-Green Brand Hero",
      "Flavor, Gifts, and Subscription Made Easy to Understand",
      "Formula, Ritual, and Review Sections Built Together",
      "Transparent Formula Highlighted",
    ],
    comparison: {
      fallback: "images/case-nuday-comparison.jpg",
      width: 927,
      height: 1189,
      alt: "NUDAY hydration and focus mix landing page before and after CRO redesign",
    },
  },
  {
    id: "vyve",
    category: "food",
    categoryLabel: "Food & Bev",
    brandColor: "#AD1768",
    title: "VYVE",
    url: "https://www.vyve.uk/products/awake",
    challenge: "VYVE sold mushroom coffee for sharper focus and steadier energy, but the original page buried its offer, flavors, and gift value, leaving shoppers unsure which pack was right for them.",
    stats: { sales: "$129K+/MONTH", cvr: "3.5%+ CVR", aov: "29%+ AOV" },
    bullets: [
      "Refreshed Bold Pink Hero",
      "Pack Savings and Free Gifts Made Obvious",
      "Benefits, Reviews, and Ingredients Reworked",
      "90-Day Guarantee Highlighted",
    ],
    comparison: {
      fallback: "images/case-vyve-comparison.jpg",
      width: 950,
      height: 1206,
      alt: "VYVE mushroom coffee product page before and after CRO redesign",
    },
  },
  {
    id: "beauty-sleep-club",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#A36568",
    title: "Beauty Sleep Club",
    url: "https://beautysleepclub.com/products/beauty-sleep-mouth-tape",
    challenge: "Beauty Sleep Club promised quieter nights and fresher mornings, but the original page made bundle value, free gifts, and per-night costs hard to compare before checkout.",
    stats: { sales: "$329K+/MONTH", cvr: "4.4%+ CVR", aov: "15%+ AOV" },
    bullets: [
      "Soft-Pink Product Gallery Refreshed",
      "Bundle Value and Per-Night Cost Made Clear",
      "Problem, Ritual, and Timeline Sections Reworked",
      "99-Night Guarantee Highlighted",
    ],
    comparison: {
      fallback: "images/case-beauty-sleep-club-comparison.jpg",
      width: 927,
      height: 1195,
      alt: "Beauty Sleep Club mouth tape product page before and after CRO redesign",
    },
  },
  {
    id: "solawave",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#A93C4C",
    title: "SolaWave",
    url: "https://www.solawave.co/products/neck-chest-pro-light-therapy-mask",
    challenge: "SolaWave needed a new page to justify a premium light-therapy mask, explain its four wavelengths simply, and make the buy-one-get-one offer feel valuable and trustworthy.",
    stats: { sales: "$121K+/MONTH", cvr: "2.4%+ CVR", aov: "GOOD AOV" },
    bullets: [
      "Glowing Red Product Hero",
      "Free Second Item Made Clear and Valuable",
      "Science, Results, and Ritual Sections Reworked",
      "100-Day Returns Highlighted",
    ],
    comparison: {
      fallback: "images/case-solawave-comparison.jpg",
      width: 927,
      height: 1194,
      alt: "SolaWave neck and chest light therapy mask landing page before and after CRO redesign",
    },
  },
  {
    id: "healthy-sol-soap",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#B43B20",
    title: "Healthy Sol Soap",
    url: "https://healthysolsoap.com/pages/pdp",
    challenge: "Healthy Sol had honest copy but a plain layout, making it hard for shoppers to compare scents and bundle savings or see why five simple ingredients belong in their daily shower routine.",
    stats: { sales: "$121K+/MONTH", cvr: "3.4%+ CVR", aov: "16%+ AOV" },
    bullets: [
      "Same Copy, Warmer Layout",
      "Scent Options and Bundle Savings Easy to Compare",
      "Ingredient and Brand Story Sections Reworked",
      "Lifetime Guarantee Highlighted",
    ],
    comparison: {
      fallback: "images/case-healthy-sol-soap-comparison.jpg",
      width: 927,
      height: 1200,
      alt: "Healthy Sol Soap product page before and after CRO redesign",
    },
  },
  {
    id: "seranova",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#1B756D",
    title: "Seranova",
    url: "https://seranova.com/products/the-micro-infusion-kit?view=infusion-toggle-h-b-r14&_abr=1",
    challenge: "Seranova promised clinic-level skin results at home, but shoppers needed to understand micro-infusion, trust its safety, and compare supply plans with clear per-application value.",
    stats: { sales: "$211K+ REVENUE", cvr: "72%+ CVR Uplift", aov: "55%+ AOV" },
    bullets: [
      "Refreshed Clinical Kit Visuals",
      "Supply Plans Clearly Show Cost per Use and Savings",
      "Results, Steps, and Ingredients Sections Reworked",
      "Dermatologist-Backed Trust Highlighted",
    ],
    comparison: {
      fallback: "images/case-seranova-comparison.jpg",
      width: 950,
      height: 1189,
      alt: "Seranova micro-infusion kit product page before and after CRO redesign",
    },
  },
  {
    id: "botanic",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#9F6A40",
    title: "Botanic",
    url: "https://trybotanic.com/products/batana-natural-hair-growth-oil",
    challenge: "Botanic sold single-ingredient batana oil for shedding and thinning edges, but viral claims made shoppers skeptical while bundle and subscription savings were easy to miss.",
    stats: { sales: "$174K+ REVENUE", cvr: "2.49% CVR", aov: "16%+ AOV" },
    bullets: [
      "Warm, Benefit-Led Hero",
      "Bundle Offers and Free Gifts Made Easy to See",
      "Timeline and FAQ Sections Reworked for Clarity",
      "Batch-Tested Purity Proof Highlighted",
    ],
    comparison: {
      fallback: "images/case-botanic-comparison.jpg",
      width: 927,
      height: 1199,
      alt: "Botanic batana hair growth oil product page before and after CRO redesign",
    },
  },
  {
    id: "heat-hoody",
    category: "beauty",
    categoryLabel: "Beauty & Fashion",
    brandColor: "#246B9A",
    title: "HeatHoody",
    url: "https://heathoody.com/",
    challenge: "HeatHoody promised warmth for people who always feel cold, but flat product photos and unclear sizing, power-bank, and bundle choices made shoppers hesitate over which heated hoodie to choose.",
    stats: { sales: "$374K+ REVENUE", cvr: "5.02% CVR", aov: "44%+ AOV" },
    bullets: [
      "Couple Lifestyle Visual Added",
      "Sizing, Savings, and Free Gloves Made Clear",
      "Heating, Reviews, and Returns Sections Reworked",
      "50,000+ Customers Featured",
    ],
    comparison: {
      fallback: "images/case-heat-hoody-comparison.jpg",
      width: 927,
      height: 1195,
      alt: "HeatHoody heated hoodie product page before and after CRO redesign",
    },
  },
];
const caseCategories = {
  all: "all case studies",
  supplements: "supplements case studies",
  food: "food and beverage case studies",
  beauty: "beauty and fashion case studies",
};
const caseCategoryLabels = {
  supplements: "Supplements",
  food: "Food & Bev",
  beauty: "Beauty & Fashion",
};
const caseSection = document.querySelector(".case-studies");
const caseFilters = document.querySelector(".case-filters");
const caseDots = document.querySelector(".case-dots");
const caseLayout = document.querySelector("[data-case-carousel]");
const caseImageDialog = document.querySelector(".case-image-dialog");
const caseImageDialogImage = caseImageDialog?.querySelector("[data-case-image-dialog-image]");
const caseImageDialogTitle = caseImageDialog?.querySelector("[data-case-image-dialog-title]");
const closeCaseImageButton = caseImageDialog?.querySelector("[data-close-case-image]");
const filterStatus = document.querySelector("[data-filter-status]");
const caseState = { category: "all", slideId: "wellness-nest" };
const preloadedCaseImages = new Set();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopCaseImageMedia = window.matchMedia("(min-width: 1101px)");
const idle = window.requestIdleCallback?.bind(window) ?? ((callback) => window.setTimeout(callback, 150));
let caseSlideAnimationTimer;
let caseSlideAnimationToken = 0;
let caseSlideAnimating = false;

function filteredCaseSlides() {
  if (caseState.category === "all") {
    return caseSlides;
  }

  const slides = caseSlides.filter((slide) => slide.category === caseState.category);
  if (caseState.category === "supplements") {
    const wildEarthIndex = slides.findIndex((slide) => slide.id === "wild-earth");
    if (wildEarthIndex > 0) {
      const [wildEarth] = slides.splice(wildEarthIndex, 1);
      slides.unshift(wildEarth);
    }
  }
  return slides;
}

function currentCaseSlide() {
  return caseSlides.find((slide) => slide.id === caseState.slideId) ?? caseSlides[0];
}

function cancelCaseSlideAnimation() {
  if (!caseSlideAnimating) {
    return;
  }
  caseSlideAnimationToken += 1;
  window.clearTimeout(caseSlideAnimationTimer);
  caseLayout?.classList.remove("is-sliding-out", "is-sliding-in");
  caseSlideAnimating = false;
}

function getCaseBrandIconFilter(color) {
  const match = /^#([\da-f]{6})$/i.exec(color);
  if (!match) {
    throw new Error(`Invalid case study brand color: ${color}`);
  }

  const channels = [0, 2, 4].map((index) => (
    Number.parseInt(match[1].slice(index, index + 2), 16) / 255
  ));
  const [red, green, blue] = channels.map((channel) => (
    channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  ));
  const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  const whiteContrast = 1.05 / (luminance + 0.05);
  const darkContrast = (luminance + 0.05) / 0.05;

  return whiteContrast >= darkContrast
    ? "brightness(0) invert(1)"
    : "brightness(0)";
}

function updateCaseCard(slide) {
  const title = document.querySelector("#case-card-title");
  const card = document.querySelector(".achievement-card");
  const categoryLabel = document.querySelector("[data-case-category-label]");
  const bullets = document.querySelector("[data-case-bullets]");
  const challenge = document.querySelector("[data-case-challenge]");
  if (card) {
    if (slide.brandColor) {
      card.style.setProperty("--case-brand-accent", slide.brandColor);
      card.style.setProperty("--case-brand-icon-filter", getCaseBrandIconFilter(slide.brandColor));
    } else {
      card.style.removeProperty("--case-brand-accent");
      card.style.removeProperty("--case-brand-icon-filter");
    }
  }
  if (title) {
    if (slide.url) {
      const link = document.createElement("a");
      link.href = slide.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "achievement-card__title-link";
      link.textContent = slide.title;
      title.replaceChildren(link);
    } else {
      title.textContent = slide.title;
    }
  }
  if (categoryLabel) {
    categoryLabel.textContent = slide.categoryLabel ?? caseCategoryLabels[slide.category] ?? "";
  }
  if (challenge) {
    challenge.textContent = slide.challenge ?? "";
  }

  for (const [key, value] of Object.entries(slide.stats ?? {})) {
    const stat = document.querySelector(`[data-case-stat="${key}"]`);
    if (stat) {
      stat.textContent = value;
    }
  }
  if (!slide.stats) {
    document.querySelectorAll("[data-case-stat]").forEach((stat) => {
      const label = stat.dataset.caseStat?.toUpperCase();
      stat.textContent = `— ${label ?? ""}`.trim();
    });
  }

  bullets?.replaceChildren(...slide.bullets.map((copy) => {
    const item = document.createElement("li");
    item.textContent = copy;
    return item;
  }));
}

function renderCaseDots() {
  if (!caseDots) {
    return;
  }

  const slides = filteredCaseSlides();
  const fragment = document.createDocumentFragment();
  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    const isCurrent = slide.id === caseState.slideId;
    dot.type = "button";
    dot.dataset.caseDotId = slide.id;
    dot.className = isCurrent ? "is-active" : "";
    dot.setAttribute("aria-label", `Go to case study ${index + 1}: ${slide.title}`);
    dot.setAttribute("aria-current", String(isCurrent));
    fragment.append(dot);
  });
  caseDots.replaceChildren(fragment);
}

function updateCaseImageAccessibility(image, slide) {
  if (desktopCaseImageMedia.matches && slide.comparison) {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-haspopup", "dialog");
    image.setAttribute("aria-label", `View full-size image: ${slide.title}`);
    return;
  }

  image.removeAttribute("tabindex");
  image.removeAttribute("role");
  image.removeAttribute("aria-haspopup");
  image.removeAttribute("aria-label");
}

function openCaseImageDialog(image) {
  if (
    !desktopCaseImageMedia.matches
    || !(caseImageDialog instanceof HTMLDialogElement)
    || !(caseImageDialogImage instanceof HTMLImageElement)
    || image.hidden
    || !image.currentSrc
  ) {
    return;
  }

  const slide = currentCaseSlide();
  caseImageDialogImage.src = image.currentSrc;
  caseImageDialogImage.alt = image.alt;
  if (caseImageDialogTitle) {
    caseImageDialogTitle.textContent = slide.title;
  }
  caseImageDialog.showModal();
}

function updateCaseFilterButtons() {
  caseFilters?.querySelectorAll("[data-case-category]").forEach((button) => {
    const category = button.dataset.caseCategory;
    const isCurrent = button.dataset.caseCategory === caseState.category;
    button.disabled = category !== "all" && !caseSlides.some((slide) => slide.category === category);
    button.classList.toggle("is-active", isCurrent);
    button.setAttribute("aria-pressed", String(isCurrent));
  });

  if (window.matchMedia("(max-width: 767px)").matches) {
    const activeButton = caseFilters?.querySelector(".case-filter.is-active");
    if (activeButton && caseFilters) {
      const filterRect = caseFilters.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      const left = caseFilters.scrollLeft
        + buttonRect.left
        - filterRect.left
        - (caseFilters.clientWidth - buttonRect.width) / 2;
      caseFilters.scrollTo({
        left: Math.max(0, left),
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    }
  }
}

function renderCaseSlide({ eager = false } = {}) {
  const slide = currentCaseSlide();
  const comparison = document.querySelector("[data-case-comparison]");
  const image = document.querySelector("[data-case-comparison-image]");
  const fallback = comparison?.querySelector(".case-comparison__fallback");
  if (image instanceof HTMLImageElement && slide.comparison) {
    image.hidden = false;
    image.width = slide.comparison.width;
    image.height = slide.comparison.height;
    image.alt = slide.comparison.alt;
    image.loading = eager ? "eager" : "lazy";
    image.src = slide.comparison.fallback;
    if (fallback) fallback.hidden = true;
  } else if (image instanceof HTMLImageElement) {
    image.hidden = true;
    if (fallback) fallback.hidden = false;
  }
  if (image instanceof HTMLImageElement) {
    updateCaseImageAccessibility(image, slide);
  }
  updateCaseCard(slide);
  renderCaseDots();
  updateCaseFilterButtons();

  const visibleSlides = filteredCaseSlides();
  const position = visibleSlides.findIndex((item) => item.id === slide.id) + 1;
  if (filterStatus) {
    filterStatus.textContent = visibleSlides.length === 1
      ? `Showing case study: ${slide.title}.`
      : `Showing ${caseCategories[caseState.category]}: ${slide.title}, ${position} of ${visibleSlides.length}.`;
  }
}

function setCaseCategory(category) {
  if (
    !Object.hasOwn(caseCategories, category)
    || (category !== "all" && !caseSlides.some((slide) => slide.category === category))
  ) {
    return;
  }
  cancelCaseSlideAnimation();
  const returningToAll = category === "all" && caseState.category !== "all";
  caseState.category = category;
  if (category === "supplements") {
    caseState.slideId = filteredCaseSlides()[0]?.id ?? caseSlides[0].id;
  } else if (returningToAll) {
    caseState.slideId = caseSlides[0].id;
  } else if (!filteredCaseSlides().some((slide) => slide.id === caseState.slideId)) {
    caseState.slideId = filteredCaseSlides()[0]?.id ?? caseSlides[0].id;
  }
  renderCaseSlide();
}

function navigateCaseSlide(direction) {
  if (caseSlideAnimating) {
    return;
  }
  const visibleSlides = filteredCaseSlides();
  const currentPosition = visibleSlides.findIndex((slide) => slide.id === caseState.slideId);
  const nextPosition = (currentPosition + direction + visibleSlides.length) % visibleSlides.length;
  const nextSlide = visibleSlides[nextPosition];
  if (reducedMotion.matches || !caseLayout) {
    caseState.slideId = nextSlide.id;
    renderCaseSlide();
    return;
  }

  const animationToken = ++caseSlideAnimationToken;
  caseSlideAnimating = true;
  caseLayout.dataset.slideDirection = direction > 0 ? "next" : "previous";
  caseLayout.classList.add("is-sliding-out");
  caseSlideAnimationTimer = window.setTimeout(() => {
    if (animationToken !== caseSlideAnimationToken) {
      return;
    }
    caseState.slideId = nextSlide.id;
    renderCaseSlide();
    caseLayout.classList.remove("is-sliding-out");
    caseLayout.classList.add("is-sliding-in");

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (animationToken !== caseSlideAnimationToken) {
          return;
        }
        caseLayout.classList.remove("is-sliding-in");
        caseSlideAnimationTimer = window.setTimeout(() => {
          if (animationToken === caseSlideAnimationToken) {
            caseSlideAnimating = false;
          }
        }, 180);
      });
    });
  }, 180);
}

function preloadCaseSlide(slide) {
  const source = slide?.comparison?.fallback;
  if (!source || preloadedCaseImages.has(source)) {
    return;
  }
  preloadedCaseImages.add(source);
  const image = new Image();
  image.fetchPriority = "low";
  image.src = source;
}

function preloadAdjacentCaseSlides() {
  const visibleSlides = filteredCaseSlides();
  if (visibleSlides.length < 2) {
    return;
  }
  const currentPosition = visibleSlides.findIndex((slide) => slide.id === caseState.slideId);
  preloadCaseSlide(visibleSlides[(currentPosition + 1) % visibleSlides.length]);
  preloadCaseSlide(visibleSlides[(currentPosition - 1 + visibleSlides.length) % visibleSlides.length]);
}

caseFilters?.addEventListener("click", (event) => {
  const button = event.target instanceof Element
    ? event.target.closest("[data-case-category]")
    : null;
  if (button instanceof HTMLButtonElement) {
    setCaseCategory(button.dataset.caseCategory);
  }
});

caseDots?.addEventListener("click", (event) => {
  const dot = event.target instanceof Element
    ? event.target.closest("[data-case-dot-id]")
    : null;
  if (!(dot instanceof HTMLButtonElement)) {
    return;
  }
  const slide = filteredCaseSlides().find((item) => item.id === dot.dataset.caseDotId);
  if (slide) {
    cancelCaseSlideAnimation();
    caseState.slideId = slide.id;
    renderCaseSlide();
  }
});

caseLayout?.addEventListener("click", (event) => {
  const image = event.target instanceof Element
    ? event.target.closest("[data-case-comparison-image]")
    : null;
  if (image instanceof HTMLImageElement) {
    openCaseImageDialog(image);
    return;
  }

  const arrow = event.target instanceof Element
    ? event.target.closest("[data-case-step]")
    : null;
  if (arrow instanceof HTMLButtonElement) {
    navigateCaseSlide(Number(arrow.dataset.caseStep));
  }
});

caseLayout?.addEventListener("keydown", (event) => {
  if (!(event.target instanceof HTMLImageElement) || event.target !== caseLayout.querySelector("[data-case-comparison-image]")) {
    return;
  }
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openCaseImageDialog(event.target);
  }
});

closeCaseImageButton?.addEventListener("click", () => {
  if (caseImageDialog instanceof HTMLDialogElement) {
    caseImageDialog.close();
  }
});

caseImageDialog?.addEventListener("click", (event) => {
  if (event.target === caseImageDialog && caseImageDialog instanceof HTMLDialogElement) {
    caseImageDialog.close();
  }
});

caseImageDialog?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && caseImageDialog instanceof HTMLDialogElement) {
    event.preventDefault();
    caseImageDialog.close();
  }
});

desktopCaseImageMedia.addEventListener("change", () => {
  const image = caseLayout?.querySelector("[data-case-comparison-image]");
  if (image instanceof HTMLImageElement) {
    updateCaseImageAccessibility(image, currentCaseSlide());
  }
  if (!desktopCaseImageMedia.matches && caseImageDialog instanceof HTMLDialogElement && caseImageDialog.open) {
    caseImageDialog.close();
  }
});

const caseComparisonImage = document.querySelector("[data-case-comparison-image]");
const caseComparisonFallback = document.querySelector(".case-comparison__fallback");
caseComparisonImage?.addEventListener("error", () => {
  caseComparisonImage.hidden = true;
  if (caseComparisonFallback) {
    caseComparisonFallback.hidden = false;
  }
  console.error(`Unable to load case-study comparison image: ${caseComparisonImage.currentSrc || caseComparisonImage.src}`);
});

caseSection?.addEventListener("keydown", (event) => {
  if (caseSlides.length < 2) {
    return;
  }
  if (event.target instanceof Element && event.target.matches("input, textarea, select, a, button")) {
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    navigateCaseSlide(event.key === "ArrowRight" ? 1 : -1);
  }
});

const comparisonSection = document.querySelector(".comparison");
const comparisonMetrics = [...document.querySelectorAll(".comparison-card__metric")];
const comparisonAnimationState = new WeakSet();

function countComparisonMetric(metric) {
  if (comparisonAnimationState.has(metric)) {
    return;
  }
  comparisonAnimationState.add(metric);

  const target = Number.parseFloat(metric.textContent);
  if (!Number.isFinite(target)) {
    return;
  }

  if (reducedMotion.matches) {
    metric.textContent = `${target.toFixed(2)}%`;
    return;
  }

  const duration = 1400;
  const startedAt = performance.now();

  function update(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    metric.textContent = `${(target * easedProgress).toFixed(2)}%`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  metric.textContent = "0.00%";
  requestAnimationFrame(update);
}

if (comparisonSection && "IntersectionObserver" in window) {
  const comparisonObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      comparisonMetrics.forEach(countComparisonMetric);
      observer.disconnect();
    }
  }, { threshold: 0.35 });

  comparisonObserver.observe(comparisonSection);
} else {
  comparisonMetrics.forEach(countComparisonMetric);
}

const ingredientsSection = document.querySelector(".ingredients");
const trustScoreCard = document.querySelector(".ingredient-card--social");
const trustScoreValue = trustScoreCard?.querySelector(".trust-score strong");
const trustScoreFill = trustScoreCard?.querySelector(".trust-score i b");
const trustScoreTarget = 94;
let trustScoreAnimated = false;

function animateTrustScore() {
  if (trustScoreAnimated || !trustScoreValue || !trustScoreFill) {
    return;
  }
  trustScoreAnimated = true;

  if (reducedMotion.matches) {
    trustScoreValue.textContent = `${trustScoreTarget}%`;
    trustScoreFill.style.width = `${trustScoreTarget}%`;
    return;
  }

  const duration = 1400;
  const startedAt = performance.now();

  function update(now) {
    const progress = Math.min((now - startedAt) / duration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(trustScoreTarget * easedProgress);
    trustScoreValue.textContent = `${value}%`;
    trustScoreFill.style.width = `${value}%`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

if (ingredientsSection && "IntersectionObserver" in window) {
  const ingredientsObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      animateTrustScore();
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  ingredientsObserver.observe(ingredientsSection);
} else {
  animateTrustScore();
}

const mobileFirstShot = document.querySelector(".ingredient-card__mobile-shot");

if (mobileFirstShot && "IntersectionObserver" in window) {
  const mobileFirstObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      mobileFirstShot.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.15 });

  mobileFirstObserver.observe(mobileFirstShot);
} else if (mobileFirstShot) {
  mobileFirstShot.classList.add("is-visible");
}

const processList = document.querySelector(".process-list");

if (processList) {
  const processSteps = [...processList.children].filter((step) => step instanceof HTMLElement);
  let processProgressScheduled = false;

  function updateProcessLineProgress() {
    processProgressScheduled = false;
    const activationY = window.innerHeight * 0.6;

    processSteps.forEach((step, index) => {
      const currentMarker = step.querySelector(".process-list__number");
      if (!(currentMarker instanceof HTMLElement)) {
        return;
      }

      const currentY = currentMarker.getBoundingClientRect().top + currentMarker.offsetHeight / 2;
      step.classList.toggle("is-active", index === 0 || currentY <= activationY);

      const nextMarker = processSteps[index + 1]?.querySelector(".process-list__number");
      if (!(nextMarker instanceof HTMLElement)) {
        return;
      }

      const nextY = nextMarker.getBoundingClientRect().top + nextMarker.offsetHeight / 2;
      const distance = nextY - currentY;
      const progress = distance > 0
        ? Math.min(1, Math.max(0, (activationY - currentY) / distance))
        : 0;

      step.style.setProperty("--process-line-progress", `${progress * 100}%`);
    });
  }

  function scheduleProcessLineProgress() {
    if (processProgressScheduled) {
      return;
    }
    processProgressScheduled = true;
    requestAnimationFrame(updateProcessLineProgress);
  }

  window.addEventListener("scroll", scheduleProcessLineProgress, { passive: true });
  window.addEventListener("resize", scheduleProcessLineProgress);
  scheduleProcessLineProgress();
}

renderCaseSlide({ eager: true });
if (caseSlides.length > 1) {
  window.setTimeout(() => idle(preloadAdjacentCaseSlides), 1800);
}

const faqItems = [...document.querySelectorAll(".faq-list details")];

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.open) {
          otherItem.open = false;
        }
      });
    }

    const summary = item.querySelector("summary");
    if (summary) {
      summary.setAttribute("aria-expanded", String(item.open));
    }
  });
});

const croCalculator = document.querySelector("[data-cro-calculator]");

if (croCalculator instanceof HTMLElement) {
  const visitorsSlider = croCalculator.querySelector("#cro-visitors");
  const orderValueSlider = croCalculator.querySelector("#cro-order-value");
  const conversionRateSlider = croCalculator.querySelector("#cro-conversion-rate");
  const conversionLiftSlider = croCalculator.querySelector("#cro-conversion-lift");
  const visitorsOutput = croCalculator.querySelector("#cro-visitors-value");
  const orderValueOutput = croCalculator.querySelector("#cro-order-value-value");
  const conversionRateOutput = croCalculator.querySelector("#cro-conversion-rate-value");
  const conversionLiftOutput = croCalculator.querySelector("#cro-conversion-lift-value");
  const currentRevenueOutput = croCalculator.querySelector("#cro-current-revenue");
  const newConversionRateOutput = croCalculator.querySelector("#cro-new-conversion-rate");
  const monthlyLiftOutput = croCalculator.querySelector("#cro-monthly-lift");
  const annualLiftOutput = croCalculator.querySelector("#cro-annual-lift");

  if (
    visitorsSlider instanceof HTMLInputElement
    && orderValueSlider instanceof HTMLInputElement
    && conversionRateSlider instanceof HTMLInputElement
    && conversionLiftSlider instanceof HTMLInputElement
    && visitorsOutput instanceof HTMLOutputElement
    && orderValueOutput instanceof HTMLOutputElement
    && conversionRateOutput instanceof HTMLOutputElement
    && conversionLiftOutput instanceof HTMLOutputElement
    && currentRevenueOutput instanceof HTMLOutputElement
    && newConversionRateOutput instanceof HTMLOutputElement
    && monthlyLiftOutput instanceof HTMLOutputElement
    && annualLiftOutput instanceof HTMLOutputElement
  ) {
    const numberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
    const currencyFormatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

    const updateRangeProgress = (slider) => {
      const minimum = Number(slider.min);
      const maximum = Number(slider.max);
      const value = Number(slider.value);
      const progress = ((value - minimum) / (maximum - minimum)) * 100;
      slider.style.setProperty("--range-progress", `${progress}%`);
    };

    const updateCroCalculator = () => {
      const visitors = Number(visitorsSlider.value);
      const orderValue = Number(orderValueSlider.value);
      const conversionRate = Number(conversionRateSlider.value);
      const conversionLift = Number(conversionLiftSlider.value);
      const currentMonthlyRevenue = visitors * orderValue * (conversionRate / 100);
      const newConversionRate = conversionRate * (1 + conversionLift / 100);
      const extraMonthlyRevenue = currentMonthlyRevenue * (conversionLift / 100);

      visitorsOutput.value = numberFormatter.format(visitors);
      orderValueOutput.value = currencyFormatter.format(orderValue);
      conversionRateOutput.value = `${conversionRate.toFixed(1)}%`;
      conversionLiftOutput.value = `+${conversionLift.toFixed(0)}%`;
      currentRevenueOutput.value = currencyFormatter.format(currentMonthlyRevenue);
      newConversionRateOutput.value = `${newConversionRate.toFixed(2)}%`;
      monthlyLiftOutput.value = currencyFormatter.format(extraMonthlyRevenue);
      annualLiftOutput.value = currencyFormatter.format(extraMonthlyRevenue * 12);

      visitorsSlider.setAttribute("aria-valuetext", `${numberFormatter.format(visitors)} monthly visitors`);
      orderValueSlider.setAttribute("aria-valuetext", `${currencyFormatter.format(orderValue)} average order value`);
      conversionRateSlider.setAttribute("aria-valuetext", `${conversionRate.toFixed(1)} percent conversion rate`);
      conversionLiftSlider.setAttribute("aria-valuetext", `${conversionLift.toFixed(0)} percent conversion rate lift`);

      [
        visitorsSlider,
        orderValueSlider,
        conversionRateSlider,
        conversionLiftSlider,
      ].forEach(updateRangeProgress);
    };

    [
      visitorsSlider,
      orderValueSlider,
      conversionRateSlider,
      conversionLiftSlider,
    ].forEach((slider) => slider.addEventListener("input", updateCroCalculator));

    updateCroCalculator();
  } else {
    console.error("CRO calculator markup is missing a required control or output.");
  }
}