const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme) {
  document.documentElement.dataset.theme = storedTheme;
}

function syncHeader() {
  header.dataset.elevated = window.scrollY > 24 ? "true" : "false";
}

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.dataset.open === "true";
  navLinks.dataset.open = String(!isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.dataset.open = "false";
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  }
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
});
