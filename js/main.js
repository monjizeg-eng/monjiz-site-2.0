// Mobile nav toggle
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  // Close menu when a link is clicked
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

// Reveal-on-scroll (subtle)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".service-card, .step, .why-item, .top-fc-card").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});

// Wire up Top 3 Freelancers showcase on index.html (carousel + live Supabase profile links + Monjiz WhatsApp)
(async function initTopFreelancers() {
  const grid = document.getElementById("topFreelancersGrid");
  if (!grid) return;

  const waBase = typeof WHATSAPP !== "undefined" ? WHATSAPP : "";

  const LOCAL_COUNTS = {
    "zain-eldin": 38,
    "yousef-elhamaki": 17,
    "abdallah-atef": 23,
  };

  function makeLocalList(slug) {
    const count = LOCAL_COUNTS[slug] || 0;
    const out = [];
    for (let i = 1; i <= count; i++) {
      out.push(`img/freelancers/${slug}/${String(i).padStart(2, "0")}.jpg`);
    }
    return out;
  }

  function extractPortfolioUrls(portfolio) {
    if (!Array.isArray(portfolio)) return [];
    const urls = [];
    portfolio.forEach((item) => {
      if (!item) return;
      if (typeof item.url === "string" && item.url) urls.push(item.url);
      if (Array.isArray(item.images)) {
        item.images.forEach((img) => {
          if (img && typeof img.url === "string" && img.url) urls.push(img.url);
        });
      }
    });
    return urls;
  }

  function attachCarousel(card, initialUrls) {
    const cover = card.querySelector(".top-fc-cover");
    const imgEl = cover && cover.querySelector("img");
    if (!cover || !imgEl) return null;

    let urls = initialUrls.length ? initialUrls : [imgEl.src];
    let idx = 0;

    let prevBtn = cover.querySelector(".top-fc-prev");
    let nextBtn = cover.querySelector(".top-fc-next");
    let countEl = cover.querySelector(".top-fc-count");

    if (!prevBtn) {
      prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "top-fc-btn top-fc-prev";
      prevBtn.setAttribute("aria-label", "Previous project photo");
      prevBtn.innerHTML = "&#8249;";
      cover.appendChild(prevBtn);
    }
    if (!nextBtn) {
      nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "top-fc-btn top-fc-next";
      nextBtn.setAttribute("aria-label", "Next project photo");
      nextBtn.innerHTML = "&#8250;";
      cover.appendChild(nextBtn);
    }
    if (!countEl) {
      countEl = document.createElement("div");
      countEl.className = "top-fc-count";
      cover.appendChild(countEl);
    }

    const render = () => {
      const multi = urls.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      countEl.hidden = !multi;
      imgEl.src = urls[idx];
      countEl.textContent = `${idx + 1} / ${urls.length}`;
    };

    const step = (dir) => {
      if (urls.length <= 1) return;
      idx = (idx + dir + urls.length) % urls.length;
      render();
    };

    prevBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      step(-1);
    });
    nextBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      step(1);
    });

    imgEl.style.cursor = "pointer";
    imgEl.addEventListener("click", () => {
      const viewBtn = card.querySelector(".top-fc-view");
      if (viewBtn && viewBtn.href) location.href = viewBtn.href;
    });

    let startX = null;
    cover.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    cover.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 35) step(dx < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });

    render();

    return (newUrls) => {
      if (!Array.isArray(newUrls) || !newUrls.length) return;
      urls = newUrls;
      idx = 0;
      render();
    };
  }

  const updateContactButtons = () => {
    const isEnNow = typeof I18N !== "undefined" && I18N.current() === "en";
    grid.querySelectorAll(".top-fc-contact").forEach((btn) => {
      const name = btn.dataset.name || "a freelancer";
      btn.textContent = isEnNow ? `contact ${name}` : `تواصل مع ${name}`;
      if (!waBase) return;
      const msg = isEnNow
        ? `Hi Monjiz, I'd like to hire ${name}`
        : `مرحباً منجز، أريد التواصل مع المستقل ${name}`;
      btn.href = `${waBase}?text=${encodeURIComponent(msg)}`;
    });
  };
  updateContactButtons();
  document.addEventListener("click", (e) => {
    if (e.target.closest(".lang-switch button")) setTimeout(updateContactButtons, 30);
  });

  // Immediately initialize carousels using local portfolio images
  const updaters = new Map();
  grid.querySelectorAll(".top-fc-card").forEach((card) => {
    const slug = card.dataset.slug || "";
    const updater = attachCarousel(card, makeLocalList(slug));
    if (updater) updaters.set(card, updater);
  });

  if (typeof fetchFreelancers !== "function") return;
  try {
    const all = await fetchFreelancers();
    if (!Array.isArray(all) || !all.length) return;
    grid.querySelectorAll(".top-fc-card").forEach((card) => {
      const needle = (card.dataset.match || "").toLowerCase();
      const match = all.find((u) => (u.name || "").toLowerCase().includes(needle));
      if (!match) return;
      const viewBtn = card.querySelector(".top-fc-view");
      if (viewBtn) viewBtn.href = `profile.html?id=${encodeURIComponent(match.id)}`;
      const liveUrls = extractPortfolioUrls(match.portfolio);
      const updater = updaters.get(card);
      if (updater && liveUrls.length) updater(liveUrls);
    });
  } catch (_) {}
})();

// Animated workspace controls
const workspaceDemo = document.getElementById("workspaceDemo");
const motionToggle = document.getElementById("motionToggle");

if (workspaceDemo && motionToggle) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) workspaceDemo.classList.add("is-paused");

  motionToggle.addEventListener("click", () => {
    const isPaused = workspaceDemo.classList.toggle("is-paused");
    motionToggle.setAttribute("aria-pressed", String(isPaused));
    motionToggle.setAttribute("aria-label", isPaused ? "تشغيل الحركة" : "إيقاف الحركة");
    motionToggle.textContent = isPaused ? "▶" : "Ⅱ";
  });
}

// Interactive controls and drag behavior for the workspace preview.
const workspaceWindow = document.querySelector(".workspace-window");
const workspaceBar = document.getElementById("workspaceDragHandle");
const workspaceRestore = document.querySelector(".workspace-restore");

if (workspaceDemo && workspaceWindow && workspaceBar) {
  const maximizeButton = workspaceDemo.querySelector('[data-workspace-action="maximize"]');
  workspaceDemo.querySelectorAll("[data-workspace-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.workspaceAction;
      if (action === "close") {
        workspaceDemo.classList.add("is-closed");
        workspaceRestore.hidden = false;
      } else if (action === "minimize") {
        workspaceWindow.classList.toggle("is-collapsed");
        workspaceWindow.classList.remove("is-maximized");
        maximizeButton.setAttribute("aria-pressed", "false");
      } else if (action === "maximize") {
        const maximized = workspaceWindow.classList.toggle("is-maximized");
        workspaceWindow.classList.remove("is-collapsed");
        maximizeButton.setAttribute("aria-pressed", String(maximized));
      }
    });
  });

  workspaceRestore.addEventListener("click", () => {
    workspaceDemo.classList.remove("is-closed");
    workspaceRestore.hidden = true;
  });

  let dragPointer = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  const getOffset = (name) => parseFloat(workspaceWindow.style.getPropertyValue(name)) || 0;

  workspaceBar.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button") || workspaceWindow.classList.contains("is-maximized")) return;
    dragPointer = event.pointerId;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragOffsetX = getOffset("--workspace-drag-x");
    dragOffsetY = getOffset("--workspace-drag-y");
    workspaceBar.setPointerCapture(dragPointer);
  });

  workspaceBar.addEventListener("pointermove", (event) => {
    if (event.pointerId !== dragPointer) return;
    const maxX = Math.max(45, (workspaceDemo.clientWidth - workspaceWindow.offsetWidth) / 2);
    const maxY = Math.max(35, (workspaceDemo.clientHeight - workspaceWindow.offsetHeight) / 2);
    const nextX = Math.max(-maxX, Math.min(maxX, dragOffsetX + event.clientX - dragStartX));
    const nextY = Math.max(-maxY, Math.min(maxY, dragOffsetY + event.clientY - dragStartY));
    workspaceWindow.style.setProperty("--workspace-drag-x", `${nextX}px`);
    workspaceWindow.style.setProperty("--workspace-drag-y", `${nextY}px`);
  });

  const stopDragging = (event) => {
    if (event.pointerId === dragPointer) dragPointer = null;
  };
  workspaceBar.addEventListener("pointerup", stopDragging);
  workspaceBar.addEventListener("pointercancel", stopDragging);
}
