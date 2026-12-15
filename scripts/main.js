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
    id: "heatable-hoodie",
    category: "supplements",
    title: "HEAT HOODY",
    challenge: "Led by a Shopify CRO & Landing Page Specialist, Hasan helps eCommerce brands improve their customer journey, strengthen their offers, and build pages designed to convert more visitors into customers.",
    stats: { sales: "$188K+ SALES", cvr: "+20% CVR", aov: "+6% AOV" },
    bullets: [
      "Data-Driven Iteration After Launch",
      "Buy Box And Offer Structure To Reduce Friction",
      "Optimized 1-Pack, 2-Pack, And 3-Pack Options",
      "Product Storytelling Communication",
    ],
    before: {
      webp: "images/case-studies/heatable-hoodie-before.webp",
      fallback: "images/case-studies/heatable-hoodie-before.png",
      width: 300,
      height: 3077,
      alt: "HEAT HOODY storefront before redesign",
    },
    after: {
      webp: "images/case-studies/heatable-hoodie-after.webp",
      fallback: "images/case-studies/heatable-hoodie-after.png",
      width: 300,
      height: 3077,
      alt: "HEAT HOODY storefront after redesign",
    },
    comparison: {
      webp: "images/case-heathoody-comparison.jpg",
      fallback: "images/case-heathoody-comparison.jpg",
      width: 589,
      height: 755,
      alt: "HEAT HOODY before and after storefront comparison",
    },
  },
  {
    id: "wild-earth",
    category: "supplements",
    title: "WILD EARTH",
    challenge: "Led by a Shopify CRO & Landing Page Specialist, Hasan helps eCommerce brands improve their customer journey, strengthen their offers, and build pages designed to convert more visitors into customers.",
    stats: { sales: "$188K+ SALES", cvr: "+20% CVR", aov: "+6% AOV" },
    bullets: [
      "Data-Driven Iteration After Launch",
      "Buy Box And Offer Structure To Reduce Friction",
      "Optimized 1-Pack, 2-Pack, And 3-Pack Options",
      "Product Storytelling Communication",
    ],
    comparison: {
      fallback: "images/case-wild-earth-comparison.png",
      width: 1854,
      height: 2393,
      alt: "WILD EARTH before and after storefront comparison",
    },
  },
  {
    id: "wild-earth-mobile",
    category: "supplements",
    title: "WILD EARTH",
    challenge: "Led by a Shopify CRO & Landing Page Specialist, Hasan helps eCommerce brands improve their customer journey, strengthen their offers, and build pages designed to convert more visitors into customers.",
    stats: { sales: "$188K+ SALES", cvr: "+20% CVR", aov: "+6% AOV" },
    bullets: [
      "Data-Driven Iteration After Launch",
      "Buy Box And Offer Structure To Reduce Friction",
      "Optimized 1-Pack, 2-Pack, And 3-Pack Options",
      "Product Storytelling Communication",
    ],
    comparison: {
      fallback: "images/case-wild-earth-mobile-comparison.jpg",
      width: 1854,
      height: 2397,
      alt: "WILD EARTH before and after storefront comparison",
    },
  },
  {
    id: "alcami-shilajit",
    category: "food",
    title: "ALCAMI",
    challenge: "Led by a Shopify CRO & Landing Page Specialist, Hasan helps eCommerce brands improve their customer journey, strengthen their offers, and build pages designed to convert more visitors into customers.",
    stats: { sales: "$188K+ SALES", cvr: "+20% CVR", aov: "+6% AOV" },
    bullets: [
      "Data-Driven Iteration After Launch",
      "Buy Box And Offer Structure To Reduce Friction",
      "Optimized 1-Pack, 2-Pack, And 3-Pack Options",
      "Product Storytelling Communication",
    ],
    comparison: {
      fallback: "images/case-alcami-comparison.jpg",
      width: 1854,
      height: 2377,
      alt: "Alcami Himalayan Shilajit before and after storefront comparison",
    },
  },
  {
    id: "solarid",
    category: "beauty",
    title: "SOLARID",
    challenge: "Led by a Shopify CRO & Landing Page Specialist, Hasan helps eCommerce brands improve their customer journey, strengthen their offers, and build pages designed to convert more visitors into customers.",
    stats: { sales: "$188K+ SALES", cvr: "+20% CVR", aov: "+6% AOV" },
    bullets: [
      "Data-Driven Iteration After Launch",
      "Buy Box And Offer Structure To Reduce Friction",
      "Optimized 1-Pack, 2-Pack, And 3-Pack Options",
      "Product Storytelling Communication",
    ],
    comparison: {
      fallback: "images/case-solarid-comparison.jpg",
      width: 2304,
      height: 2954,
      alt: "SOLARID before and after storefront comparison",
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
const caseVisuals = document.querySelector("[data-case-visuals]");
const filterStatus = document.querySelector("[data-filter-status]");
const caseState = { category: "all", slideId: "heatable-hoodie" };
const preloadedCaseImages = new Set();
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const idle = window.requestIdleCallback?.bind(window) ?? ((callback) => window.setTimeout(callback, 150));
let caseSlideAnimationTimer;
let caseSlideAnimationToken = 0;
let caseSlideAnimating = false;

function filteredCaseSlides() {
  return caseState.category === "all"
    ? caseSlides
    : caseSlides.filter((slide) => slide.category === caseState.category);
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

function renderCaseImage(side, imageData, eager = false) {
  const slot = caseLayout?.querySelector(`[data-case-image-slot="${side}"]`);
  const source = slot?.querySelector("source");
  const image = slot?.querySelector("img[data-case-image]");
  const fallbackMessage = slot?.querySelector(".case-image-fallback");
  if (!(source instanceof HTMLSourceElement) || !(image instanceof HTMLImageElement)) {
    return;
  }

  slot.dataset.autoScrolling = "false";
  slot.dataset.hoverPending = slot.dataset.hovered === "true" ? "true" : "false";
  image.style.transition = "none";
  image.style.transform = "translate3d(0, 0, 0)";
  image.style.willChange = "auto";
  image.dataset.fallbackAttempted = "false";
  image.dataset.fallbackSrc = imageData.fallback;
  image.width = imageData.width;
  image.height = imageData.height;
  image.alt = imageData.alt;
  image.hidden = false;
  image.loading = "eager";
  image.fetchPriority = eager ? "high" : "auto";
  source.srcset = imageData.webp;
  image.src = imageData.fallback;
  if (fallbackMessage) {
    fallbackMessage.hidden = true;
  }
}

function updateCaseCard(slide) {
  const title = document.querySelector("#case-card-title");
  const categoryLabel = document.querySelector("[data-case-category-label]");
  const bullets = document.querySelector("[data-case-bullets]");
  const challenge = document.querySelector("[data-case-challenge]");
  if (title) {
    title.textContent = slide.title;
  }
  if (categoryLabel) {
    categoryLabel.textContent = caseCategoryLabels[slide.category] ?? "";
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

  const fragment = document.createDocumentFragment();
  filteredCaseSlides().forEach((slide, index) => {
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

function updateCaseFilterButtons() {
  caseFilters?.querySelectorAll("[data-case-category]").forEach((button) => {
    const isCurrent = button.dataset.caseCategory === caseState.category;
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
  updateCaseCard(slide);
  renderCaseDots();
  updateCaseFilterButtons();

  const visibleSlides = filteredCaseSlides();
  const position = visibleSlides.findIndex((item) => item.id === slide.id) + 1;
  if (filterStatus) {
    filterStatus.textContent = `Showing ${caseCategories[caseState.category]}: ${slide.title}, ${position} of ${visibleSlides.length}.`;
  }
}

function setCaseCategory(category) {
  if (!Object.hasOwn(caseCategories, category)) {
    return;
  }
  cancelCaseSlideAnimation();
  const returningToAll = category === "all" && caseState.category !== "all";
  caseState.category = category;
  if (returningToAll) {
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
  if (!slide) {
    return;
  }
  const sources = slide.comparison
    ? [slide.comparison.fallback]
    : [slide.before?.webp, slide.after?.webp].filter(Boolean);
  sources.forEach((source) => {
    if (preloadedCaseImages.has(source)) {
      return;
    }
    preloadedCaseImages.add(source);
    const image = new Image();
    image.fetchPriority = "low";
    image.src = source;
  });
}

function preloadAdjacentCaseSlides() {
  const visibleSlides = filteredCaseSlides();
  const currentPosition = visibleSlides.findIndex((slide) => slide.id === caseState.slideId);
  preloadCaseSlide(visibleSlides[(currentPosition + 1) % visibleSlides.length]);
  preloadCaseSlide(visibleSlides[(currentPosition - 1 + visibleSlides.length) % visibleSlides.length]);
}

function startCaseImageScroll(slot) {
  if (reducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    return;
  }
  const image = slot.querySelector("img[data-case-image]");
  if (!(image instanceof HTMLImageElement)) {
    return;
  }
  if (!image.complete || !image.naturalWidth) {
    slot.dataset.hoverPending = "true";
    return;
  }

  const imageHeight = image.getBoundingClientRect().height;
  const scrollDistance = Math.max(0, imageHeight - slot.clientHeight);
  slot.dataset.hoverPending = "false";
  if (scrollDistance <= 0) {
    return;
  }

  slot.dataset.autoScrolling = "true";
  image.style.willChange = "transform";
  image.style.transition = `transform ${Math.min(24, Math.max(8, scrollDistance / 100))}s linear`;
  image.style.transform = `translate3d(0, -${scrollDistance}px, 0)`;
}

function resetCaseImageScroll(slot) {
  const image = slot.querySelector("img[data-case-image]");
  if (!(image instanceof HTMLImageElement)) {
    return;
  }
  const wasScrolling = slot.dataset.autoScrolling === "true";
  slot.dataset.autoScrolling = "false";
  slot.dataset.hoverPending = "false";
  image.style.transition = reducedMotion.matches ? "none" : "transform 350ms ease-out";
  image.style.transform = "translate3d(0, 0, 0)";
  image.style.willChange = "auto";
  if (!wasScrolling || reducedMotion.matches) {
    image.style.transition = "";
    return;
  }
  const clearTransition = () => {
    image.style.transition = "";
  };
  image.addEventListener("transitionend", clearTransition, { once: true });
  window.setTimeout(() => {
    if (slot.dataset.hovered !== "true") {
      clearTransition();
    }
  }, 400);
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
  const arrow = event.target instanceof Element
    ? event.target.closest("[data-case-step]")
    : null;
  if (arrow instanceof HTMLButtonElement) {
    navigateCaseSlide(Number(arrow.dataset.caseStep));
  }
});

caseLayout?.addEventListener("pointerenter", (event) => {
  const slot = event.target instanceof Element
    ? event.target.closest("[data-case-image-slot]")
    : null;
  if (slot instanceof HTMLElement) {
    slot.dataset.hovered = "true";
    startCaseImageScroll(slot);
  }
}, true);

caseLayout?.addEventListener("pointerleave", (event) => {
  const slot = event.target instanceof Element
    ? event.target.closest("[data-case-image-slot]")
    : null;
  if (slot instanceof HTMLElement) {
    slot.dataset.hovered = "false";
    resetCaseImageScroll(slot);
  }
}, true);

caseLayout?.querySelectorAll("[data-case-image-slot] img[data-case-image]").forEach((image) => {
  image.addEventListener("load", () => {
    const slot = image.closest("[data-case-image-slot]");
    const fallbackMessage = slot?.querySelector(".case-image-fallback");
    if (fallbackMessage) {
      fallbackMessage.hidden = true;
    }
    if (slot?.dataset.hoverPending === "true") {
      startCaseImageScroll(slot);
    }
  });

  image.addEventListener("error", () => {
    const source = image.closest("picture")?.querySelector("source");
    const fallbackMessage = image.closest("[data-case-image-slot]")?.querySelector(".case-image-fallback");
    if (image.dataset.fallbackAttempted !== "true" && source?.srcset) {
      image.dataset.fallbackAttempted = "true";
      source.removeAttribute("srcset");
      image.src = image.dataset.fallbackSrc;
      return;
    }
    if (fallbackMessage) {
      fallbackMessage.hidden = false;
    }
    image.hidden = true;
    console.error(`Unable to load case-study image: ${image.currentSrc || image.src}`);
  });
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

caseLayout?.querySelectorAll("[data-case-step]").forEach((button) => {
  button.addEventListener("mouseenter", preloadAdjacentCaseSlides, { passive: true });
  button.addEventListener("focus", preloadAdjacentCaseSlides, { passive: true });
});

let casePointerStart;
caseVisuals?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") {
    casePointerStart = { x: event.clientX, y: event.clientY };
  }
}, { passive: true });

caseVisuals?.addEventListener("pointerup", (event) => {
  if (!casePointerStart || event.pointerType !== "touch") {
    return;
  }
  const deltaX = event.clientX - casePointerStart.x;
  const deltaY = event.clientY - casePointerStart.y;
  casePointerStart = undefined;
  if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
    navigateCaseSlide(deltaX < 0 ? 1 : -1);
  }
}, { passive: true });

caseVisuals?.addEventListener("pointercancel", () => {
  casePointerStart = undefined;
}, { passive: true });

caseSection?.addEventListener("keydown", (event) => {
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
window.setTimeout(() => idle(preloadAdjacentCaseSlides), 1800);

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