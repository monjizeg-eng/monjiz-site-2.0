/* ===== منجز — عارض قوائم المستقلين (من قاعدة بيانات Supabase مع معرض صور متحرك) ===== */
(function () {
  const params = new URLSearchParams(location.search);
  const nicheKey = params.get("niche");
  const niche = NICHE_META[nicheKey] ? nicheKey : null; // null = all

  const grid = document.getElementById("freelancerGrid");
  const empty = document.getElementById("emptyState");
  const none = document.getElementById("noneState");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");

  // Build niche tabs (localized)
  function buildTabs() {
    const tabs = document.getElementById("nicheTabs");
    tabs.innerHTML = "";
    const all = document.createElement("a");
    all.href = "freelancers.html";
    all.textContent = `▤ ${I18N.t("list.all")}`;
    if (!niche) all.classList.add("active");
    tabs.appendChild(all);
    Object.keys(NICHE_META).forEach((key) => {
      const a = document.createElement("a");
      a.href = `freelancers.html?niche=${key}`;
      a.textContent = `${NICHE_META[key].icon} ${I18N.t(NICHE_META[key].key)}`;
      if (key === niche) a.classList.add("active");
      tabs.appendChild(a);
    });
  }

  function extractImages(portfolio) {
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

  // Turn a Supabase row into a display profile
  function profileOf(u) {
    const skills = (u.skills || "")
      .split(/[,،\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const images = extractImages(u.portfolio);
    return {
      id: u.id,
      name: u.name || "؟",
      role: u.niche && NICHE_META[u.niche] ? I18N.t(NICHE_META[u.niche].key) : I18N.t("niche.all"),
      rating: 0,
      jobs: 0,
      skills: skills.length ? skills : [I18N.t("list.new")],
      bio: u.bio || "",
      rateNum: parseFloat(u.rate) || 0,
      avatar: u.avatar_url || "",
      images,
      isNew: true,
    };
  }

  // --- Render helpers ---
  function initials(name) {
    const parts = name.split(/\s+/).filter(Boolean);
    return parts.length > 1 ? parts[0][0] + parts[1][0] : (name[0] || "م");
  }
  function formatRate(n) {
    if (!n) return I18N.t("list.new");
    return I18N.current() === "ar" ? `من ${n} ج.م` : `from ${n} EGP`;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function render(list, hasAny) {
    grid.innerHTML = "";
    document.getElementById("listTitle").textContent =
      `${niche ? I18N.t(NICHE_META[niche].key) : I18N.t("list.all")} (${list.length})`;

    if (!list.length) {
      empty.style.display = "block";
      none.style.display = hasAny ? "none" : "block";
      return;
    }
    empty.style.display = "none";
    none.style.display = "none";

    const verifiedLabel = I18N.current() === "en" ? "✓ Verified" : "✓ مستقل موثق";

    list.forEach((f) => {
      const card = document.createElement("article");
      card.className = "freelancer-card";

      const hasImgs = f.images.length > 0;
      const multi = f.images.length > 1;
      const carouselHtml = hasImgs
        ? `
          <div class="fc-carousel" data-index="0">
            <img src="${esc(f.images[0])}" alt="${esc(f.name)}" loading="lazy" />
            ${multi ? `<button type="button" class="fc-carousel-btn fc-carousel-prev" data-dir="-1" aria-label="Previous">&#8249;</button>` : ""}
            ${multi ? `<button type="button" class="fc-carousel-btn fc-carousel-next" data-dir="1" aria-label="Next">&#8250;</button>` : ""}
            ${multi ? `<div class="fc-carousel-count">1 / ${f.images.length}</div>` : ""}
          </div>`
        : "";

      const avatarSrc = f.avatar || (hasImgs ? f.images[0] : "");
      const avatarHtml = avatarSrc
        ? `<img src="${esc(avatarSrc)}" alt="${esc(f.name)}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:top center">`
        : esc(initials(f.name));

      card.innerHTML = `
        ${carouselHtml}
        <div class="profile">
          <div class="profile-avatar">${avatarHtml}</div>
          <div>
            <div class="profile-name">${esc(f.name)}</div>
            <div class="profile-role">${f.role}</div>
          </div>
        </div>
        <span class="fc-verified">${verifiedLabel}</span>
        <div class="fc-skills">${f.skills.slice(0, 4).map((s) => `<span class="fc-skill">${esc(s)}</span>`).join("")}</div>
        <p class="fc-bio">${esc(f.bio)}</p>
        <div class="fc-foot">
          <div class="fc-rate">${formatRate(f.rateNum)}</div>
          <div class="fc-actions">
            <a class="btn btn-outline btn-sm" href="profile.html?id=${esc(f.id)}">${I18N.t("list.view")}</a>
            <a class="btn btn-dark btn-sm" href="${WHATSAPP}" target="_blank" rel="noopener">${I18N.t("list.contact")}</a>
          </div>
        </div>`;

      if (multi) {
        const car = card.querySelector(".fc-carousel");
        const imgEl = car.querySelector("img");
        const countEl = car.querySelector(".fc-carousel-count");
        car.querySelectorAll(".fc-carousel-btn").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const cur = Number(car.dataset.index || 0);
            const next = (cur + Number(btn.dataset.dir) + f.images.length) % f.images.length;
            car.dataset.index = String(next);
            imgEl.src = f.images[next];
            if (countEl) countEl.textContent = `${next + 1} / ${f.images.length}`;
          });
        });
      }

      grid.appendChild(card);
    });
  }

  async function applyFilterAndSort() {
    let all = await fetchFreelancers();          // real data from Supabase
    const profiles = all.map(profileOf);
    const hasAny = profiles.length > 0;

    let list = profiles;
    if (niche) list = list.filter((f) => f.role === I18N.t(NICHE_META[niche].key));

    const q = (searchInput.value || "").trim().toLowerCase();
    if (q) {
      list = list.filter(
        (f) => f.name.toLowerCase().includes(q) || f.skills.some((s) => s.toLowerCase().includes(q))
      );
    }

    const sort = sortSelect.value;
    if (sort === "rate-low") list.sort((a, b) => a.rateNum - b.rateNum);
    else if (sort === "rate-high") list.sort((a, b) => b.rateNum - a.rateNum);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    render(list, hasAny);

    document.getElementById("heroTitle").textContent =
      niche ? I18N.t(NICHE_META[niche].key) : I18N.t("list.all");
    document.getElementById("heroSub").textContent = I18N.t("list.heroSub");
    document.title = `${I18N.t(niche ? NICHE_META[niche].key : "list.all")} | Monjiz`;
  }

  // Static localized labels
  function staticLabels() {
    document.getElementById("listEyebrow").textContent = I18N.t("list.eyebrow");
    document.getElementById("emptyTitle").textContent = I18N.t("list.emptyTitle");
    document.getElementById("emptyText").textContent = I18N.t("list.emptyText");
    document.getElementById("noneTitle").textContent = I18N.t("list.noneTitle");
    document.getElementById("noneText").textContent = I18N.t("list.noneText");
    document.getElementById("joinText").textContent = I18N.t("list.joinText");
    document.getElementById("joinCta").textContent = I18N.t("list.joinCta");
    searchInput.setAttribute("placeholder", I18N.t("list.searchPlaceholder"));
    sortSelect.options[0].textContent = I18N.t("list.sortRating");
    sortSelect.options[1].textContent = I18N.t("list.sortRateLow");
    sortSelect.options[2].textContent = I18N.t("list.sortRateHigh");
    sortSelect.options[3].textContent = I18N.t("list.sortName");
    document.querySelectorAll(".footer [data-i18n]").forEach((el) => {
      el.innerHTML = I18N.t(el.getAttribute("data-i18n"));
    });
  }

  searchInput.addEventListener("input", () => applyFilterAndSort());
  sortSelect.addEventListener("change", () => applyFilterAndSort());
  document.addEventListener("monjiz:lang", () => { buildTabs(); staticLabels(); applyFilterAndSort(); });

  buildTabs();
  staticLabels();
  applyFilterAndSort();
})();
