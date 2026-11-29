const year = document.getElementById("year");
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

year.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navMenu.classList.toggle("open", !isOpen);
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navMenu.classList.remove("open");
  });
});

document.querySelectorAll(".photo-slot > img").forEach((image) => {
  const placeholder = image.parentElement.querySelector(".photo-placeholder");
  const hidePlaceholder = () => { placeholder.hidden = true; };
  if (image.complete && image.naturalWidth > 0) hidePlaceholder();
  else image.addEventListener("load", hidePlaceholder, { once: true });
});

const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent("Portfolio inquiry from " + data.get("name"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message")
  );
  window.location.href = "mailto:you@example.com?subject=" + subject + "&body=" + body;
});



// Reveal page sections and cards as they enter the viewport.
const motionItems = document.querySelectorAll(
  ".hero-copy, .hero-visual, .about-grid > *, .section-title, .service-card, .skills-grid > *, .skill-row, .tool-grid > div, .project-card, .quote-grid blockquote, .contact-grid > *, .footer-inner"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  motionItems.forEach((item) => item.classList.add("motion-item", "is-visible"));
} else {
  document.documentElement.classList.add("project-motion");
  const pageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  motionItems.forEach((item, index) => {
    item.classList.add("motion-item");
    item.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    pageObserver.observe(item);
  });
}
