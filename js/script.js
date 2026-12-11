/* VENKATES G. PORTFOLIO — INTERACTIONS */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle (Bootstrap handles collapse when data attributes are used;
  // this small handler keeps the skeleton independent and accessible).
  const toggler = document.querySelector(".custom-toggler");
  const nav = document.querySelector("#mainNav");

  if (toggler && nav) {
    toggler.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("show");
      toggler.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        toggler.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year in footer.
  const year = document.querySelector("#currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the current section in the navbar while scrolling.
  const sections = document.querySelectorAll("main section[id], footer[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }
});
