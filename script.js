(() => {
  "use strict";
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Открыть меню" : "Закрыть меню");
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Открыть меню");
      });
    });
  }

  document.addEventListener("keydown", (event) => {\n    if (event.key === "Escape" && toggle && nav && nav.classList.contains("is-open")) {\n      nav.classList.remove("is-open");\n      toggle.setAttribute("aria-expanded", "false");\n      toggle.setAttribute("aria-label", "Открыть меню");\n      toggle.focus();\n    }\n  });\n\n  const filters = document.querySelectorAll(".filter");
  const dishes = document.querySelectorAll(".dish");
  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const category = filter.dataset.filter;
      filters.forEach((button) => {
        const active = button === filter;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      dishes.forEach((dish) => {
        dish.hidden = category !== "all" && dish.dataset.category !== category;
      });
    });
  });
})();
