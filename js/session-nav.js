/* ===== منجز — تبديل شريط التنقل حسب حالة الدخول =====
   العناصر التي تحمل class="only-guest" تظهر للمزوّر غير المسجل فقط.
   العناصر التي تحمل class="only-user" تظهر للمسجّل فقط. */
(async function () {
  try {
    const uid = await getUserId();
    const loggedIn = !!uid;

    document.querySelectorAll(".only-guest").forEach((el) => {
      el.style.display = loggedIn ? "none" : "";
    });
    document.querySelectorAll(".only-user").forEach((el) => {
      el.style.display = loggedIn ? "" : "none";
    });

    if (loggedIn) {
      const avatar = document.getElementById("navProfileAvatar");
      const avatarWrap = document.getElementById("navProfileInitial");
      const authClient = db();
      const { data: { user } = {} } = await authClient.auth.getUser();
      const metadata = user?.user_metadata || {};
      let avatarUrl = metadata.picture || metadata.avatar_url || "";
      const freelancer = await getFreelancerByAuth(uid);
      avatarUrl = avatarUrl || freelancer?.avatar_url || "";
      if (avatar && avatarUrl) {
        avatar.src = avatarUrl;
        avatar.hidden = false;
        if (avatarWrap) avatarWrap.hidden = true;
      }
    }

    if (loggedIn && (await isAdmin(uid))) {
      document.querySelectorAll(".only-admin").forEach((el) => {
        el.style.display = "";
      });
    }
  } catch (_) {
    /* ignore */
  }
})();
