"use strict";
const WHATSAPP_PHONE = "+55 11 99448-9906";
const whatsappButtons = document.querySelectorAll("[data-whatsapp]");
whatsappButtons.forEach((button) => {
  const message =
    button.dataset.message ||
    "Olá, gostaria de falar com a LS Engenharia e Climatização sobre ar-condicionado Split Hi-wall.";
  const destination = WHATSAPP_PHONE.trim()
    ? `https://wa.me/${WHATSAPP_PHONE.trim()}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;
  button.href = destination;
});

const yearTarget = document.querySelector("[data-current-year]");
if (yearTarget) yearTarget.textContent = String(new Date().getFullYear());

const menu = document.getElementById("mainNav");
if (menu && window.bootstrap) {
  menu.querySelectorAll("a.nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 991.98px)").matches) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
}
