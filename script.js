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
  window.location.href = "mailto:blanciajhon@sac.edu.ph?subject=" + subject + "&body=" + body;
});



// Reveal project cards as they enter the viewport.
const projectCards = document.querySelectorAll(".project-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  projectCards.forEach((card) => card.classList.add("is-visible"));
} else {
  document.documentElement.classList.add("project-motion");
  const projectObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  projectCards.forEach((card, index) => {
    card.style.setProperty("--reveal-delay", `${(index % 2) * 110}ms`);
    projectObserver.observe(card);
  });
}

