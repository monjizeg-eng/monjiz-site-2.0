(function () {
  const $ = (id) => document.getElementById(id);
  const app = $("adminApp");
  const state = { user: null, profiles: [], audit: [], selected: null, view: "overview", status: "all", role: "all", confirm: null, realtimeTimer: null };
  const t = (en, ar) => (window.I18N && I18N.current() === "ar" ? ar : en);
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const initials = (name) => String(name || "?").trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
  const profileName = (p) => p.full_name || p.email || t("Unnamed account", "حساب بلا اسم");
  const client = () => db();

  function notify(message, error) {
    const box = $("adminAlert");
    box.textContent = message;
    box.classList.toggle("is-error", !!error);
    box.hidden = false;
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => { box.hidden = true; }, 5000);
  }

  function applyLanguage() {
    const ar = window.I18N && I18N.current() === "ar";
    document.querySelectorAll("[data-admin-en]").forEach((el) => { el.textContent = ar ? el.dataset.adminAr : el.dataset.adminEn; });
    document.querySelectorAll("[data-admin-en-placeholder]").forEach((el) => { el.placeholder = ar ? el.dataset.adminArPlaceholder : el.dataset.adminEnPlaceholder; });
    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";
    const titles = { overview: ["Overview", "نظرة عامة"], accounts: ["All accounts", "كل الحسابات"], freelancers: ["Freelancers", "المستقلون"], clients: ["Clients", "العملاء"], audit: ["Audit log", "سجل المراجعة"] };
    $("pageTitle").textContent = t(...titles[state.view]);
    if (state.selected) $("detailStatus").textContent = statusLabel(state.selected.status);
    render();
  }

  function statusLabel(status) {
    return ({ pending_review: t("Pending review", "بانتظار المراجعة"), approved: t("Approved", "معتمد"), suspended: t("Suspended", "موقوف") })[status] || status;
  }
  function roleLabel(role) { return ({ freelancer: t("Freelancer", "مستقل"), client: t("Client", "عميل"), admin: t("Admin", "مدير") })[role] || role; }
  function statusPill(status) { return `<span class="status-pill status-${esc(status)}">${esc(statusLabel(status))}</span>`; }
  function avatar(p, className = "account-avatar") {
    return p.avatar_url ? `<img class="${className}" src="${esc(p.avatar_url)}" alt="" referrerpolicy="no-referrer">` : `<span class="${className} avatar-fallback">${esc(initials(profileName(p)))}</span>`;
  }
  function date(value) {
    if (!value) return "—";
    return new Intl.DateTimeFormat(I18N.current() === "ar" ? "ar" : "en", { year: "numeric", month: "short", day: "numeric" }).format(new Date(value));
  }

  async function guard() {
    const session = await getSession();
    if (!session?.user) { location.replace("index.html"); return false; }
    state.user = session.user;
    const { data, error } = await client().from("profiles").select("*").eq("id", session.user.id).maybeSingle();
    if (error || !data || data.role !== "admin" || data.status !== "approved" || data.deleted_at) { location.replace("index.html"); return false; }
    app.hidden = false;
    const name = profileName(data);
    $("adminUserName").textContent = name;
    $("adminUserEmail").textContent = data.email || session.user.email || "";
    $("adminAvatarInitial").textContent = initials(name) || "M";
    if (data.avatar_url) { $("adminAvatar").src = data.avatar_url; $("adminAvatar").hidden = false; $("adminAvatarInitial").hidden = true; }
    return true;
  }

  async function load() {
    const [profilesResult, auditResult] = await Promise.all([
      client().from("profiles").select("*").is("deleted_at", null).order("created_at", { ascending: false }),
      client().from("admin_account_audit_log").select("*").order("created_at", { ascending: false }).limit(100)
    ]);
    if (profilesResult.error) throw profilesResult.error;
    if (auditResult.error) throw auditResult.error;
    state.profiles = profilesResult.data || [];
    state.audit = auditResult.data || [];
    const noteIds = state.profiles.map((p) => p.id);
    if (noteIds.length) {
      const notes = await client().from("admin_account_notes").select("profile_id,notes").in("profile_id", noteIds);
      if (notes.error) throw notes.error;
      const noteMap = new Map((notes.data || []).map((n) => [n.profile_id, n.notes]));
      state.profiles.forEach((p) => { p.admin_notes = noteMap.get(p.id) || ""; });
    }
    render();
  }

  function renderKpis() {
    const people = state.profiles;
    $("kpiPending").textContent = people.filter((p) => p.status === "pending_review").length;
    $("kpiFreelancers").textContent = people.filter((p) => p.role === "freelancer" && p.status === "approved").length;
    $("kpiClients").textContent = people.filter((p) => p.role === "client" && p.status === "approved").length;
    $("kpiSuspended").textContent = people.filter((p) => p.status === "suspended").length;
    $("navPendingCount").textContent = people.filter((p) => p.status === "pending_review").length;
  }

  function renderPending() {
    const pending = state.profiles.filter((p) => p.status === "pending_review");
    $("pendingEmpty").hidden = pending.length > 0;
    $("pendingList").innerHTML = pending.map((p) => `<article class="pending-card" data-open="${esc(p.id)}">${avatar(p)}<div class="pending-info"><strong>${esc(profileName(p))}</strong><span>${esc(p.email)}</span><small>${esc(roleLabel(p.role))}${p.specialty_or_company ? ` · ${esc(p.specialty_or_company)}` : ""}</small></div><div class="pending-actions"><button class="moderation-approve" data-action="approve" data-id="${esc(p.id)}">${esc(t("Approve", "اعتماد"))}</button><button class="moderation-suspend" data-action="suspend" data-id="${esc(p.id)}">${esc(t("Suspend", "إيقاف"))}</button></div></article>`).join("");
  }

  function filtered() {
    const query = $("accountSearch").value.trim().toLowerCase();
    return state.profiles.filter((p) => {
      if (state.view === "freelancers" && p.role !== "freelancer") return false;
      if (state.view === "clients" && p.role !== "client") return false;
      if (state.role !== "all" && p.role !== state.role) return false;
      if (state.status !== "all" && p.status !== state.status) return false;
      return !query || [p.full_name, p.email, p.specialty_or_company].some((v) => String(v || "").toLowerCase().includes(query));
    });
  }

  function renderTable() {
    const rows = filtered();
    $("accountTotal").textContent = rows.length;
    $("accountsEmpty").hidden = rows.length > 0;
    $("accountRows").innerHTML = rows.map((p) => `<tr data-open="${esc(p.id)}"><td><div class="account-user-cell">${avatar(p)}<span><strong>${esc(profileName(p))}</strong><small>${esc(p.email)}</small></span></div></td><td><span class="role-badge role-${esc(p.role)}">${esc(roleLabel(p.role))}</span></td><td>${esc(p.specialty_or_company || "—")}</td><td>${esc(date(p.created_at))}</td><td>${statusPill(p.status)}</td><td><button class="row-action" data-open="${esc(p.id)}" aria-label="${esc(t("View account", "عرض الحساب"))}">···</button></td></tr>`).join("");
  }

  function renderAudit() {
    $("auditEmpty").hidden = state.audit.length > 0;
    $("auditList").innerHTML = state.audit.map((entry) => {
      const target = state.profiles.find((p) => p.id === entry.target_profile_id);
      const action = entry.action.replaceAll("_", " ");
      return `<article class="audit-item"><span class="audit-dot"></span><div><strong>${esc(action)}</strong><p>${esc(target ? profileName(target) : entry.target_profile_id || t("Account", "حساب"))}</p><small>${esc(date(entry.created_at))} · ${esc(entry.actor_id === state.user.id ? t("You", "أنت") : entry.actor_id || t("System", "النظام"))}</small></div></article>`;
    }).join("");
  }

  function render() {
    if (!state.profiles) return;
    renderKpis(); renderPending(); renderTable(); renderAudit();
  }

  function openDrawer(id) {
    const p = state.profiles.find((item) => item.id === id);
    if (!p) return;
    state.selected = p;
    $("drawerTitle").textContent = profileName(p);
    $("drawerName").textContent = profileName(p);
    $("drawerEmail").textContent = p.email || "";
    $("drawerAvatar").innerHTML = avatar(p, "");
    $("detailName").value = p.full_name || "";
    $("detailEmail").value = p.email || "";
    $("detailPassword").value = "";
    $("detailRole").value = p.role;
    $("detailSpecialty").value = p.specialty_or_company || "";
    $("detailPhone").value = p.phone || "";
    $("detailCreated").textContent = date(p.created_at);
    $("detailStatus").className = `status-pill status-${p.status}`;
    $("detailStatus").textContent = statusLabel(p.status);
    $("detailNotes").value = p.admin_notes || "";
    $("drawerBackdrop").hidden = false;
    $("accountDrawer").hidden = false;
    document.body.classList.add("drawer-open");
  }
  function closeDrawer() { $("drawerBackdrop").hidden = true; $("accountDrawer").hidden = true; document.body.classList.remove("drawer-open"); }

  async function patchProfile(patch) {
    if (!state.selected) return;
    const { data, error } = await client().from("profiles").update(patch).eq("id", state.selected.id).select("*").single();
    if (error) throw error;
    state.selected = { ...state.selected, ...data };
    await syncFreelancer(state.selected);
    await load();
    const fresh = state.profiles.find((p) => p.id === state.selected.id);
    if (fresh) { state.selected = fresh; openDrawer(fresh.id); }
  }

  async function syncFreelancer(profile) {
    if (profile.role !== "freelancer") {
      const { error } = await client().from("freelancers").update({ approved: false }).eq("auth_id", profile.id);
      if (error) throw error;
      return;
    }
    const { data: existing, error: lookupError } = await client().from("freelancers").select("id").eq("auth_id", profile.id).maybeSingle();
    if (lookupError) throw lookupError;
    const patch = { auth_id: profile.id, name: profile.full_name || "", email: profile.email || "", phone: profile.phone || "", niche: profile.specialty_or_company || "", approved: profile.status === "approved" && !profile.deleted_at, avatar_url: profile.avatar_url || null };
    const result = existing
      ? await client().from("freelancers").update(patch).eq("auth_id", profile.id)
      : await client().from("freelancers").insert(patch);
    if (result.error) throw result.error;
  }

  async function saveDetails() {
    const p = state.selected;
    if (!p) return;
    try {
      const name = $("detailName").value.trim();
      const email = $("detailEmail").value.trim();
      const password = $("detailPassword").value;
      const note = $("detailNotes").value.trim();
      if (!name || !email) throw new Error(t("Name and email are required.", "الاسم والبريد الإلكتروني مطلوبان."));
      if (password && password.length < 8) throw new Error(t("Password must be at least 8 characters.", "يجب ألا تقل كلمة المرور عن 8 أحرف."));
      if (name !== p.full_name || email !== p.email || password) {
        const { data, error } = await client().functions.invoke("admin-update-account", { body: { id: p.id, full_name: name, email, password: password || undefined } });
        if (error) throw error;
        if (data?.error) throw new Error(data.error);
      }
      $("detailPassword").value = "";
      await patchProfile({ role: $("detailRole").value, specialty_or_company: $("detailSpecialty").value.trim(), phone: $("detailPhone").value.trim() });
      const { error } = await client().from("admin_account_notes").upsert({ profile_id: p.id, notes: note, updated_by: state.user.id, updated_at: new Date().toISOString() });
      if (error) throw error;
      notify(t("Account details saved.", "تم حفظ بيانات الحساب."));
      await load();
      const fresh = state.profiles.find((item) => item.id === p.id);
      if (fresh) openDrawer(fresh.id);
    } catch (error) { notify(error.message || t("Could not save changes.", "تعذر حفظ التغييرات."), true); }
  }

  function askConfirm(kind) {
    const p = state.selected;
    if (!p) return;
    state.confirm = kind;
    const labels = {
      suspend: [t("Suspend this account?", "إيقاف هذا الحساب؟"), t("The account will be marked as suspended.", "سيتم إيقاف هذا الحساب." )],
      delete: [t("Permanently delete this account?", "حذف هذا الحساب نهائيًا؟"), t("This permanently removes the Auth user, profile, and linked account data. This cannot be undone.", "سيؤدي ذلك إلى حذف مستخدم Auth والملف وبيانات الحساب المرتبطة نهائيًا ولا يمكن التراجع عنه.")]
    }[kind];
    $("confirmTitle").textContent = labels[0];
    $("confirmText").textContent = labels[1];
    $("confirmBackdrop").hidden = false;
  }

  async function confirmAction() {
    const kind = state.confirm;
    $("confirmBackdrop").hidden = true;
    if (!state.selected || !kind) return;
    try {
      if (kind === "suspend") {
        await patchProfile({ status: "suspended" });
        notify(t("Account suspended.", "تم إيقاف الحساب."));
      } else {
        const { data, error } = await client().functions.invoke("admin-delete-account", { body: { id: state.selected.id } });
        if (error) throw error;
        if (data?.error) throw new Error(data.error);
        closeDrawer();
        state.selected = null;
        await load();
        notify(t("Account permanently deleted.", "تم حذف الحساب نهائيًا."));
      }
    } catch (error) { notify(error.message || t("The action failed.", "تعذر تنفيذ الإجراء."), true); }
    state.confirm = null;
  }
  async function moderate(id, status) {
    const profile = state.profiles.find((p) => p.id === id);
    if (!profile) return;
    state.selected = profile;
    try { await patchProfile({ status }); notify(status === "approved" ? t("Account approved.", "تم اعتماد الحساب.") : t("Account suspended.", "تم إيقاف الحساب.")); }
    catch (error) { notify(error.message || t("Could not update account.", "تعذر تحديث الحساب."), true); }
  }

  function setView(view) {
    state.view = view;
    document.querySelectorAll(".admin-nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
    $("overviewView").hidden = view !== "overview";
    $("accountsView").hidden = !(view === "accounts" || view === "freelancers" || view === "clients");
    $("auditView").hidden = view !== "audit";
    const titles = { overview: ["Overview", "نظرة عامة"], accounts: ["All accounts", "كل الحسابات"], freelancers: ["Freelancers", "المستقلون"], clients: ["Clients", "العملاء"], audit: ["Audit log", "سجل المراجعة"] };
    $("pageTitle").textContent = t(...titles[view]);
    if (view === "freelancers") { state.role = "all"; $("roleFilter").value = "all"; }
    if (view === "clients") { state.role = "all"; $("roleFilter").value = "all"; }
    renderTable();
    $("adminSidebar").classList.remove("open");
  }

  function bind() {
    document.addEventListener("click", async (event) => {
      const nav = event.target.closest("[data-view]");
      if (nav) { setView(nav.dataset.view); return; }
      const go = event.target.closest("[data-go-view]");
      if (go) { setView(go.dataset.goView); return; }
      const action = event.target.closest("[data-action]");
      if (action) { event.stopPropagation(); await moderate(action.dataset.id, action.dataset.action === "approve" ? "approved" : "suspended"); return; }
      const open = event.target.closest("[data-open]");
      if (open) { openDrawer(open.dataset.open); return; }
    });
    $("accountSearch").addEventListener("input", renderTable);
    $("roleFilter").addEventListener("change", (event) => { state.role = event.target.value; renderTable(); });
    $("statusFilters").addEventListener("click", (event) => { const button = event.target.closest("[data-status]"); if (!button) return; state.status = button.dataset.status; $("statusFilters").querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button)); renderTable(); });
    $("refreshButton").addEventListener("click", () => load().catch((error) => notify(error.message, true)));
    $("saveDetails").addEventListener("click", saveDetails);
    $("approveAccount").addEventListener("click", () => state.selected && moderate(state.selected.id, "approved"));
    $("suspendAccount").addEventListener("click", () => askConfirm("suspend"));
    $("deleteAccount").addEventListener("click", () => askConfirm("delete"));
    $("cancelConfirm").addEventListener("click", () => { $("confirmBackdrop").hidden = true; state.confirm = null; });
    $("confirmAction").addEventListener("click", confirmAction);
    $("closeDrawer").addEventListener("click", closeDrawer);
    $("drawerBackdrop").addEventListener("click", closeDrawer);
    $("adminMenuButton").addEventListener("click", () => { const menu = $("adminUserDropdown"); menu.hidden = !menu.hidden; $("adminMenuButton").setAttribute("aria-expanded", String(!menu.hidden)); });
    $("adminLogout").addEventListener("click", async () => { await signOut(); location.replace("index.html"); });
    $("adminSidebarToggle").addEventListener("click", () => { const sidebar = $("adminSidebar"); sidebar.classList.toggle("open"); $("adminSidebarToggle").setAttribute("aria-expanded", String(sidebar.classList.contains("open"))); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") { closeDrawer(); $("confirmBackdrop").hidden = true; $("adminUserDropdown").hidden = true; } if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); $("accountSearch").focus(); } });
    document.querySelectorAll(".lang-switch button").forEach((button) => button.addEventListener("click", () => setTimeout(applyLanguage, 0)));
    document.addEventListener("monjiz:lang", applyLanguage);
  }

  document.addEventListener("DOMContentLoaded", async () => {
    bind();
    if (window.I18N?.init) I18N.init();
    if (!(await guard())) return;
    applyLanguage();
    try { await load(); } catch (error) { notify(error.message || t("Could not load admin data.", "تعذر تحميل بيانات لوحة الإدارة."), true); }
    client().channel("admin-profile-updates")
      .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, () => {
        clearTimeout(state.realtimeTimer);
        state.realtimeTimer = setTimeout(() => load().catch((error) => notify(error.message, true)), 250);
      })
      .subscribe();
  });
})();
