const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const quoteForm = document.querySelector(".quote-form");
const GA_MEASUREMENT_ID = "";

// Google Analytics
if (GA_MEASUREMENT_ID) {
  const gtagScript = document.createElement("script");
  gtagScript.async = true;
  gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(gtagScript);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);
}

// Mobile navigation toggle
navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close nav when link clicked
siteNav?.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

// Project filtering
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.type === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

// Quote form submission
quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  
  // Validate form
  const formData = new FormData(quoteForm);
  const name = formData.get("name")?.trim();
  const phone = formData.get("phone")?.trim();
  const county = formData.get("county")?.trim();
  
  if (!name || !phone || !county) {
    alert("Please fill in all required fields (Name, Phone, County).");
    return;
  }
  
  // Build WhatsApp message
  const message = [
    "Hello HYDROSILL, I would like a borehole quote.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${formData.get("email")?.trim() || "Not provided"}`,
    `County: ${county}`,
    `Project: ${formData.get("project")}`,
    `Message: ${formData.get("message")?.trim() || "Not provided"}`,
  ].join("\n");

  // Send to WhatsApp
  try {
    window.location.href = `https://wa.me/254722174908?text=${encodeURIComponent(message)}`;
    // Clear form after submission
    quoteForm.reset();
  } catch (error) {
    console.error("Form submission error:", error);
    alert("There was an error sending your request. Please try again or call us directly.");
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Image lazy loading and error handling
// (also makes backgrounds fail gracefully via JS fallback)
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.backgroundColor = "#e0e7ff";
    img.alt = "Image unavailable";
    img.classList.remove("loaded");
  });

  // Add loading state
  img.addEventListener("load", () => {
    img.classList.add("loaded");
  });
});

// Background-image fallback for hero sections (backgrounds can't be caught by <img> error events)
const BG_FALLBACK = {
  // Works with the same gradient overlay you already use
  backgroundImage: 'linear-gradient(90deg, rgba(6, 40, 63, 0.94), rgba(6, 40, 63, 0.50))',
};

function applyFallbackBackgrounds() {
  const candidates = [
    ...document.querySelectorAll('.page-hero'),
    ...document.querySelectorAll('.hero-media'),
  ];

  candidates.forEach((el) => {
    const bg = window.getComputedStyle(el).backgroundImage;
    if (!bg || bg === 'none') return;

    // Preload current background image(s). If any fails, switch to gradient fallback.
    const matches = [...bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)];
    const urls = matches.map((m) => m[1]).filter((u) => u && u.startsWith('http'));

    // If there aren't any URLs, nothing to validate.
    if (!urls.length) return;

    let failed = false;
    let loaded = 0;

    urls.forEach((url) => {
      const im = new Image();
      im.decoding = 'async';
      im.loading = 'eager';
      im.onload = () => {
        loaded += 1;
        // If all succeeded, do nothing.
        if (!failed && loaded === urls.length) {
          // keep original background
        }
      };
      im.onerror = () => {
        failed = true;
        el.style.backgroundImage = BG_FALLBACK.backgroundImage;
      };
      im.src = url;
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyFallbackBackgrounds);
} else {
  applyFallbackBackgrounds();
}

