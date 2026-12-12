// Nomor WhatsApp harus dikonfirmasi dan diganti dengan nomor resmi Insan Space.
const WA_NUMBER = "62XXXXXXXXXX";
const DEFAULT_MESSAGE = "Halo Insan Space, saya ingin bertanya mengenai reservasi dan informasi fasilitas.";
const waLink = (message = DEFAULT_MESSAGE) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

["bookingButton","contactButton","floatingWa"].forEach((id) => {
  const el = document.getElementById(id);
  el.href = waLink();
  el.target = "_blank";
  el.rel = "noopener noreferrer";
});

const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("hide"), 850));

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".main-nav a");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) links.forEach(link =>
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
    );
  });
}, {rootMargin: "-35% 0px -55% 0px"});
sections.forEach(section => sectionObserver.observe(section));
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), {passive: true});
document.getElementById("year").textContent = new Date().getFullYear();
