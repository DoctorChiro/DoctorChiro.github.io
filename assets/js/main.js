document.addEventListener("DOMContentLoaded", () => {
  // Day / Night theme toggle (also swaps doctor portrait)
  const root = document.documentElement;
  const themeBtn = document.querySelector(".theme-toggle");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("dc-theme", theme);
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.textContent = isDark ? "حالت روز" : "حالت شب";
    }
  };

  const savedTheme = localStorage.getItem("dc-theme");
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (systemDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Mobile navigation toggle
  const menuBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Scroll Reveal via IntersectionObserver
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  // Interactive Spine Explorer
  const spineData = {
    cervical: {
      title: "ناحیه گردنی (مهره‌های C1 تا C7)",
      desc: "خم شدن مداوم سر هنگام کار با موبایل و لپ‌تاپ یا استرس‌های روزانه باعث فشار به مهره‌های گردنی و اسپاسم عضلات شانه می‌شود.",
      tags: ["گردن‌درد و خشکی شانه", "سردردهای تنشی", "گزگز دست‌ها", "تنظیم ملایم گردن"]
    },
    thoracic: {
      title: "ناحیه پشتی (مهره‌های T1 تا T12)",
      desc: "نشستن طولانی‌مدت پشت میز منجر به قوز پشتی، گرفتگی بین دو کتف و محدودیت حرکت قفسه سینه می‌شود.",
      tags: ["درد بین کتف‌ها", "اصلاح قوز پشتی", "آزادسازی دنده‌ها", "تنفس عمیق‌تر"]
    },
    lumbar: {
      title: "ناحیه کمری (مهره‌های L1 تا L5)",
      desc: "بیشترین بار وزن بدن روی مهره‌های کمری است. تنظیم دقیق کایروپرکتیک فشار روی دیسک‌ها را کاهش داده و دامنه حرکتی را بازمی‌گرداند.",
      tags: ["کمردرد حاد و مزمن", "فشار و بیرون‌زدگی دیسک", "اصلاح گودی کمر", "تقویت ثبات لگن"]
    },
    sacral: {
      title: "لگن و مسیر عصب سیاتیک",
      desc: "عدم تقارن لگن می‌تواند ریشه عصب سیاتیک را تحریک کند و درد تیرکشنده به باسن و پا ایجاد نماید. ترکیب کایروپرکتیک و انرژی درمانی اسپاسم عمقی را رها می‌سازد.",
      tags: ["درد سیاتیک", "نامتقارنی لگن", "رهاسازی عصب", "تعادل انرژی پایین‌تنه"]
    }
  };

  const spineTabs = document.querySelectorAll(".spine-tab");
  const spineRegions = document.querySelectorAll(".spine-region");
  const spinePanel = document.getElementById("spine-panel");

  const selectSpineRegion = (key) => {
    const info = spineData[key];
    if (!info || !spinePanel) return;

    spineTabs.forEach((t) => {
      const active = t.dataset.region === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    spineRegions.forEach((r) => {
      r.classList.toggle("active", r.dataset.region === key);
    });

    spinePanel.innerHTML = `
      <h3>${info.title}</h3>
      <p>${info.desc}</p>
      <div class="spine-tags">
        ${info.tags.map((tag) => `<span class="spine-tag-item">${tag}</span>`).join("")}
      </div>
      <a href="#contact" class="btn btn-primary">رزرو ارزیابی این ناحیه</a>
    `;
  };

  spineTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectSpineRegion(tab.dataset.region));
  });
  spineRegions.forEach((reg) => {
    reg.addEventListener("click", () => selectSpineRegion(reg.dataset.region));
    reg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectSpineRegion(reg.dataset.region);
      }
    });
  });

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

  // Reading progress bar on blog articles
  const progressEl = document.querySelector(".reading-progress");
  const articleEl = document.querySelector(".article-wrap");
  if (progressEl && articleEl) {
    const updateProgress = () => {
      const rect = articleEl.getBoundingClientRect();
      const total = articleEl.offsetHeight - window.innerHeight * 0.5;
      const scrolled = Math.max(0, -rect.top);
      const pct = total > 0 ? Math.min(100, (scrolled / total) * 100) : 0;
      progressEl.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }
});
