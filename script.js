const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  if (themeIcon) themeIcon.textContent = theme === "dark" ? "☼" : "◐";
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("jk_portfolio_theme") || localStorage.getItem("portfolio-theme") || "light"; } catch (error) {}
applyTheme(savedTheme);
if (themeToggle) themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
  try { localStorage.setItem("portfolio-theme", nextTheme); localStorage.setItem("jk_portfolio_theme", nextTheme); } catch (error) {}
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    navLinks.classList.toggle("open", !isOpen);
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }));
}

document.querySelectorAll(".photo-slot > img").forEach((image) => {
  const placeholder = image.parentElement.querySelector(".photo-placeholder");
  const hidePlaceholder = () => { if (placeholder) placeholder.hidden = true; };
  if (image.complete && image.naturalWidth > 0) hidePlaceholder();
  else image.addEventListener("load", hidePlaceholder, { once: true });
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach((button) => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filterButtons.forEach((item) => item.classList.toggle("active", item === button));
  projectCards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
}));

const projectDetails = {
  invest: { meta: "YEAR 1 · 2024 · SYSTEM PROJECT", title: "Investracture", description: "A mobile-based application for investment, entrepreneurial partnerships, and negotiations. The project explores ways to connect entrepreneurs with potential investors and business partners." },
  blood: { meta: "YEAR 2 · 2025 · IM 102 / CC106", title: "Blood Donation Community App", description: "A mobile-based community engagement platform for blood donation, developed for Database Management Systems 102 and Applications Development and Emerging Technologies." },
  tri: { meta: "YEAR 3 · 2026 · SIA 102", title: "Tri-Ligtas", description: "A tricycle driver registry and violation logging system for San Jose, Antique. The proposal includes QR-based identity checks and complaint reporting." },
  clinic: { meta: "YEAR 4 · 2026 · CAPSTONE", title: "ClinicSys", description: "An AI-assisted decision support system with RFID-based check-in and TOPSIS-based medical supply prioritization for public high school clinics in Antique." }
};
const caseModal = document.getElementById("case-modal");
const modalKicker = document.getElementById("modal-kicker");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
let lastFocused = null;
document.querySelectorAll(".case-open").forEach((button) => button.addEventListener("click", () => {
  const detail = projectDetails[button.dataset.project];
  if (!detail || !caseModal) return;
  lastFocused = button;
  modalKicker.textContent = detail.meta;
  modalTitle.textContent = detail.title;
  modalDescription.textContent = detail.description;
  caseModal.hidden = false;
  caseModal.querySelector(".modal-close").focus();
}));
function closeCaseModal() {
  if (!caseModal) return;
  caseModal.hidden = true;
  if (lastFocused) lastFocused.focus();
}
if (caseModal) {
  caseModal.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closeCaseModal));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !caseModal.hidden) closeCaseModal(); });
}

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion || !("IntersectionObserver" in window)) revealItems.forEach((item) => item.classList.add("is-visible"));
else {
  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, instance) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); instance.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}
