// script.js

// Smooth scroll for buttons and nav links with data-scroll or href="#id"
function txmSmoothScroll(targetSelector) {
  const el = document.querySelector(targetSelector);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 70;
  window.scrollTo({ top: y, behavior: "smooth" });
}

// Attach to hero buttons
document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll");
    if (target) txmSmoothScroll(target);
  });
});

// Attach to nav links
document.querySelectorAll(".txm-nav a[href^='#']").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("href");
    if (target) txmSmoothScroll(target);
  });
});

// Simple active-section highlighting (intersection observer)
const sections = document.querySelectorAll("main > section[id]");
const navLinks = document.querySelectorAll(".txm-nav a[href^='#']");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle(
            "txm-nav-active",
            link.getAttribute("href") === `#${id}`
          );
        });
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => observer.observe(section));
}

// Optional: subtle card focus on hover via JS (for future behaviors)
document.querySelectorAll(".txm-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("txm-card-hover");
  });
  card.addEventListener("mouseleave", () => {
    card.classList.remove("txm-card-hover");
  });
});
