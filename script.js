// ADNAN TECH — Website interactions
"use strict";

const WHATSAPP_NUMBER = "966550853244";
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");
const toTop = document.querySelector("#toTop");
const contactForm = document.querySelector("#contactForm");
const serviceSelect = document.querySelector("#service");

function closeMenu() {
  if (!menuToggle || !navMenu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("open");
}

function toggleMenu() {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  navMenu.classList.toggle("open", !open);
}

if (menuToggle) menuToggle.addEventListener("click", toggleMenu);
document.querySelectorAll("#navMenu a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

function updateTopButton() {
  if (!toTop) return;
  toTop.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateTopButton, { passive: true });
updateTopButton();

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

const countObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateNumber(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.7 });

function animateNumber(element) {
  const target = Number(element.dataset.count || 0);
  const duration = 1300;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

document.querySelectorAll("[data-count]").forEach(item => countObserver.observe(item));

const filterButtons = document.querySelectorAll("[data-filter]");
const workCards = document.querySelectorAll("[data-kind]");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    workCards.forEach(card => {
      const show = selected === "all" || card.dataset.kind === selected;
      card.classList.toggle("hide", !show);
    });
  });
});

document.querySelectorAll(".faq-item button").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const answer = item.querySelector("div");
    const wasOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item").forEach(other => {
      other.classList.remove("open");
      other.querySelector("button").setAttribute("aria-expanded", "false");
      other.querySelector("div").style.maxHeight = "";
    });

    if (!wasOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    if (serviceSelect) serviceSelect.value = link.dataset.service;
  });
});

function makeMessage(data) {
  const name = String(data.get("name") || "").trim();
  const service = String(data.get("service") || "").trim();
  const details = String(data.get("message") || "").trim();

  return [
    "السلام عليكم، أرغب بالاستفسار عن خدمات عدنان تيك.",
    "",
    `الاسم: ${name}`,
    `الخدمة المطلوبة: ${service}`,
    `تفاصيل الطلب: ${details || "أرغب بمعرفة التفاصيل."}`
  ].join("\n");
}

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const message = makeMessage(formData);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#navMenu a[href^='#']");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const current = `#${entry.target.id}`;
    navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === current));
  });
}, { rootMargin: "-38% 0px -52% 0px" });

sections.forEach(section => sectionObserver.observe(section));

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

console.info("Adnan Tech website loaded successfully.");
