/* ===== منجز — عرض ملف مستقل عام (مع معرض صور تفاعلي لكل مشروع) ===== */
(async function () {
  const id = new URLSearchParams(location.search).get("id");
  const wrap = document.getElementById("profileWrap");

  if (!id) {
    wrap.innerHTML = "<p class='pf-empty'>معرّف غير صالح.</p>";
    return;
  }

  const f = await getFreelancerById(id);
  if (!f) {
    wrap.innerHTML = "<p class='pf-empty'>" + I18N.t("dashboard.profileNotFound") + "</p>";
    return;
  }

  const isEn = I18N.current() === "en";
  const nicheKey = f.niche && NICHE_META[f.niche] ? NICHE_META[f.niche].key : "niche.all";
  const skills = (f.skills || "").split(/[,،\n]/).map((s) => s.trim()).filter(Boolean);

  const allFreelancers = await fetchFreelancers();
  const related = (allFreelancers || [])
    .filter((u) => u.id !== id && (u.niche === f.niche || !f.niche || !u.niche))
    .slice(0, 3);

  // Normalize portfolio to [{title, description, link, images: [{url}]}]
  let projects = Array.isArray(f.portfolio) ? f.portfolio : [];
  if (projects.length && !Array.isArray(projects[0].images)) {
    projects = [{ title: isEn ? "Portfolio" : "أعمال مختارة", description: "", link: "", images: projects }];
  }
  projects = projects.filter((p) => (Array.isArray(p.images) && p.images.length) || p.link || p.description);

  const validProjects = projects.map((p) => ({
    title: p.title || (isEn ? "Project" : "مشروع"),
    description: p.description || "",
    link: p.link || "",
    images: (Array.isArray(p.images) ? p.images : []).filter((w) => w && w.url),
  }));

  const projectsHtml = validProjects
    .map((p, idx) => {
      const hasImages = p.images.length > 0;
      const multi = p.images.length > 1;
      const linkLabel = /github\.com/i.test(p.link)
        ? (isEn ? "View on GitHub ↗" : "عرض على GitHub ↗")
        : /play\.google\.com/i.test(p.link)
        ? (isEn ? "Google Play ↗" : "Google Play ↗")
        : (isEn ? "Visit Project ↗" : "زيارة المشروع ↗");

      const carouselHtml = hasImages
        ? `
          <div class="pf-carousel" data-proj="${idx}" data-index="0">
            <div class="pf-carousel-stage" data-open-lb="${idx}">
              <img src="${esc(p.images[0].url)}" alt="${esc(p.title)}" loading="lazy" />
              ${multi ? `<button type="button" class="pf-carousel-btn pf-carousel-prev" data-dir="-1" aria-label="Previous">&#8249;</button>` : ""}
              ${multi ? `<button type="button" class="pf-carousel-btn pf-carousel-next" data-dir="1" aria-label="Next">&#8250;</button>` : ""}
              ${multi ? `<div class="pf-carousel-count">1 / ${p.images.length}</div>` : ""}
            </div>
            ${
              multi
                ? `<div class="pf-carousel-thumbs">${p.images
                    .map(
                      (img, i) => `
                        <button type="button" class="pf-carousel-thumb ${i === 0 ? "active" : ""}" data-thumb="${i}" aria-label="Image ${i + 1}">
                          <img src="${esc(img.url)}" alt="" loading="lazy" />
                        </button>`
                    )
                    .join("")}</div>`
                : ""
            }
          </div>`
        : "";

      return `
        <article class="pf-project">
          <div class="pf-project-head">
            <div>
              <h4>${esc(p.title)}</h4>
              ${p.description ? `<p class="pf-project-desc">${esc(p.description)}</p>` : ""}
            </div>
            ${p.link ? `<a class="btn btn-outline btn-sm pflink" href="${esc(p.link)}" target="_blank" rel="noopener">${linkLabel}</a>` : ""}
          </div>
          ${carouselHtml}
        </article>`;
    })
    .join("");

  const getInitials = (name) => {
    const parts = (name || "م").split(/\s+/).filter(Boolean);
    return parts.length > 1 ? parts[0][0] + parts[1][0] : (name || "م")[0];
  };

  const firstProfileImg = (validProjects.find((p) => p.images.length) || { images: [] }).images[0];
  const mainAvatarUrl = f.avatar_url || (firstProfileImg ? firstProfileImg.url : "");
  const avatarInner = mainAvatarUrl
    ? `<img src="${esc(mainAvatarUrl)}" alt="${esc(f.name || "")}" />`
    : esc(getInitials(f.name));

  const rate = f.rate
    ? (isEn ? `Starting from ${f.rate} EGP` : `الأجر: من ${f.rate} ج.م`)
    : "";

  const verifiedText = isEn ? "✓ Monjiz Verified Professional" : "✓ مستقل موثق من منجز";

  const relatedHtml = related.length
    ? `<div class="pf-recommend-grid">${related
        .map((u) => {
          const relatedSkills = (u.skills || "").split(/[,،\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 2);
          const relatedName = esc(u.name || (isEn ? "Freelancer" : "مستقل"));
          const relatedRole = u.niche && NICHE_META[u.niche] ? I18N.t(NICHE_META[u.niche].key) : (isEn ? "Freelancer" : "مستقل");
          const relatedAvatar = u.avatar_url
            ? `<img src="${esc(u.avatar_url)}" alt="${relatedName}" />`
            : esc(getInitials(u.name));
          return `
            <div class="pf-recommend-card">
              <div class="pf-recommend-top">
                <div class="pf-recommend-avatar">${relatedAvatar}</div>
                <div>
                  <h4>${relatedName}</h4>
                  <p>${relatedRole}</p>
                </div>
              </div>
              <div class="pf-skills">${
                relatedSkills.length
                  ? relatedSkills.map((s) => `<span class="pf-skill">${esc(s)}</span>`).join("")
                  : `<span class="pf-empty">${isEn ? "Various skills" : "مهارات متنوعة"}</span>`
              }</div>
              <div style="margin-top:12px"><a class="btn btn-outline btn-sm" href="profile.html?id=${esc(u.id)}">${isEn ? "View Profile" : "عرض الملف"}</a></div>
            </div>`;
        })
        .join("")}</div>`
    : `<span class="pf-empty">${isEn ? "No recommendations yet." : "لا توجد توصيات حالياً."}</span>`;

  const contactHref = typeof WHATSAPP !== "undefined" ? WHATSAPP : "https://wa.me/201556554537";

  wrap.innerHTML = `
    <div class="pf-head">
      <div class="row">
        <div class="pf-avatar">${avatarInner}</div>
        <div class="pf-head-info">
          <div class="pf-name">${esc(f.name || (isEn ? "Freelancer" : "مستقل"))}</div>
          <div class="pf-role">${I18N.t(nicheKey)}</div>
          <div class="pf-verified">${verifiedText}</div>
          ${rate ? `<div class="pf-rate">${esc(rate)}</div>` : ""}
        </div>
        <div class="pf-head-cta">
          <a class="btn" href="${contactHref}" target="_blank" rel="noopener">${I18N.t("dashboard.profileContact")}</a>
        </div>
      </div>
    </div>

    <div class="pf-box">
      <h3>${I18N.t("dashboard.profileAbout")}</h3>
      <p class="pf-bio">${esc(f.bio || I18N.t("dashboard.profileNoBio"))}</p>
    </div>

    <div class="pf-box">
      <h3>${I18N.t("dashboard.profileSkills")}</h3>
      <div class="pf-skills">${
        skills.length
          ? skills.map((s) => `<span class="pf-skill">${esc(s)}</span>`).join("")
          : "<span class='pf-empty'>" + I18N.t("dashboard.profileNoSkills") + "</span>"
      }</div>
    </div>

    <div class="pf-box">
      <h3>${I18N.t("dashboard.profileProjects")}</h3>
      ${projectsHtml || "<span class='pf-empty'>" + I18N.t("dashboard.profileNoProjects") + "</span>"}
    </div>

    <div class="pf-box pf-recommend">
      <h3>${I18N.t("dashboard.profileRecommended")}</h3>
      ${relatedHtml}
    </div>

    <div style="text-align:center;margin-top:20px">
      <a class="btn btn-dark" href="${contactHref}" target="_blank" rel="noopener">${I18N.t("dashboard.profileContact")}</a>
    </div>
  `;

  // ===== Carousel interactivity =====
  function updateCarousel(el, newIdx) {
    const pIdx = Number(el.dataset.proj);
    const images = validProjects[pIdx].images;
    if (!images.length) return;
    const idx = (newIdx + images.length) % images.length;
    el.dataset.index = String(idx);

    const imgEl = el.querySelector(".pf-carousel-stage img");
    if (imgEl) imgEl.src = images[idx].url;

    const countEl = el.querySelector(".pf-carousel-count");
    if (countEl) countEl.textContent = `${idx + 1} / ${images.length}`;

    const thumbs = el.querySelectorAll(".pf-carousel-thumb");
    thumbs.forEach((t, i) => {
      const isActive = i === idx;
      t.classList.toggle("active", isActive);
      if (isActive && typeof t.scrollIntoView === "function") {
        t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
  }

  wrap.querySelectorAll(".pf-carousel").forEach((el) => {
    const pIdx = Number(el.dataset.proj);
    const images = validProjects[pIdx].images;

    el.querySelectorAll(".pf-carousel-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const cur = Number(el.dataset.index || 0);
        updateCarousel(el, cur + Number(btn.dataset.dir));
      });
    });

    el.querySelectorAll(".pf-carousel-thumb").forEach((thumb) => {
      thumb.addEventListener("click", (e) => {
        e.stopPropagation();
        updateCarousel(el, Number(thumb.dataset.thumb));
      });
    });

    // Touch swipe support
    let startX = null;
    const stage = el.querySelector(".pf-carousel-stage");
    if (stage && images.length > 1) {
      stage.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) {
          const cur = Number(el.dataset.index || 0);
          updateCarousel(el, cur + (dx < 0 ? 1 : -1));
        }
        startX = null;
      }, { passive: true });
    }

    if (stage) {
      stage.addEventListener("click", () => {
        openLightbox(pIdx, Number(el.dataset.index || 0));
      });
    }
  });

  // ===== Lightbox =====
  const lb = document.getElementById("pfLightbox");
  const lbImg = document.getElementById("pfLbImg");
  const lbCounter = document.getElementById("pfLbCounter");
  const lbClose = document.getElementById("pfLbClose");
  const lbPrev = document.getElementById("pfLbPrev");
  const lbNext = document.getElementById("pfLbNext");
  let lbProj = 0;
  let lbIdx = 0;

  function renderLightbox() {
    const imgs = validProjects[lbProj] ? validProjects[lbProj].images : [];
    if (!imgs.length) return;
    lbImg.src = imgs[lbIdx].url;
    const multi = imgs.length > 1;
    lbPrev.style.display = multi ? "block" : "none";
    lbNext.style.display = multi ? "block" : "none";
    lbCounter.textContent = multi ? `${lbIdx + 1} / ${imgs.length}` : "";
  }

  function openLightbox(pIdx, i) {
    lbProj = pIdx;
    lbIdx = i;
    renderLightbox();
    lb.classList.add("open");
  }

  function closeLightbox() {
    lb.classList.remove("open");
  }

  function stepLightbox(dir) {
    const imgs = validProjects[lbProj] ? validProjects[lbProj].images : [];
    if (imgs.length <= 1) return;
    lbIdx = (lbIdx + dir + imgs.length) % imgs.length;
    renderLightbox();
  }

  if (lb) {
    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(-1); });
    lbNext.addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(1); });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }
})();
