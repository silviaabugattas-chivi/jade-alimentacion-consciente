"use strict";

// EDITAR: Reemplaza estos dos valores antes de publicar.
const HOTMART_URL = "https://hotmart.com/es/marketplace";
const WHATSAPP_NUMBER = "51927132096";

const header = document.querySelector("#site-header");
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const navLinks = [...document.querySelectorAll(".main-nav a[href^='#']")];

function buildWhatsAppUrl() {
  const message = "Hola, me gustaría recibir más información sobre el Método JADE.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.querySelectorAll(".js-hotmart").forEach((link) => {
  link.href = HOTMART_URL;
});

document.querySelectorAll(".js-whatsapp").forEach((link) => {
  link.href = buildWhatsAppUrl();
});

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("open", !isOpen);
  header.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("open");
    header.classList.remove("menu-open");
  });
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) {
    menuButton.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("open");
    header.classList.remove("menu-open");
  }
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -52%", threshold: 0 });

document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll("[data-lightbox]").forEach((item) => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.lightbox;
    lightboxImage.alt = item.dataset.alt;
    lightbox.showModal();
    document.body.classList.add("modal-open");
  });
});

const privacyDialog = document.querySelector("#privacy-dialog");
document.querySelector("[data-open-privacy]").addEventListener("click", () => {
  privacyDialog.showModal();
  document.body.classList.add("modal-open");
});

document.querySelectorAll("dialog .modal-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
  });
});
