const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// These sample social buttons do not have real invite links yet.
const toast = document.getElementById("toast");
document.querySelectorAll("[data-placeholder]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    toast.textContent = "Add your real social media invite link in index.html first.";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2800);
  });
});

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));

// Local sensitivity note helper: the value is not uploaded or shared.
const saveSensitivity = document.getElementById("saveSensitivity");
if (saveSensitivity) {
  saveSensitivity.addEventListener("click", () => {
    const game = document.getElementById("gameName").value.trim();
    const value = document.getElementById("sensitivity").value.trim();
    const result = document.getElementById("sensitivityResult");
    result.textContent = (!game || !value)
      ? "Please enter both a game name and a sensitivity value."
      : `Saved note: ${game} — sensitivity ${value}.`;
  });
}
