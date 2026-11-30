document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Blog category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const blogCards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && blogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.dataset.filter;
        blogCards.forEach((card) => {
          const match = target === "all" || card.dataset.category === target;
          card.style.display = match ? "flex" : "none";
        });
      });
    });
  }
});
