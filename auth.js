// ===== DUSKCORE AUTH GUARD (auth.js) =====
// Include on every protected page, AFTER the supabase-js CDN script and config.js:
//   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
//   <script src="config.js"></script>
//   <script src="auth.js"></script>
//
// What it does
//  1. Hides the page until the Supabase session is verified (no flash of private content).
//  2. No valid session or no profile row  -> clears local data, redirects to login.html.
//  3. Valid session -> the username in localStorage ("dusk_username") is replaced by the
//     username that belongs to the REAL session, so editing localStorage in the console
//     no longer lets someone act as another player in the pages that read it.
//  4. Exposes window.AUTH  { ready, getUser(), logout(), client }  and window.currentUser.
//
// IMPORTANT: this protects the UI. It cannot protect your data by itself - the browser
// is not trusted. Real protection must be Row Level Security (RLS) + SQL functions in Supabase.
(function () {
  "use strict";

  var LOGIN_PAGE = "login.html";
  var HIDE_ID = "dusk-auth-hide";
  var TIMEOUT_MS = 10000;

  // Hide the page right away (a pre-inserted <style id="dusk-auth-hide"> may already exist).
  function hidePage() {
    if (document.getElementById(HIDE_ID)) return;
    var s = document.createElement("style");
    s.id = HIDE_ID;
    s.textContent = "html{visibility:hidden !important}";
    (document.head || document.documentElement).appendChild(s);
  }
  function showPage() {
    // remove every copy (the pages also ship a static one in <head>)
    var all = document.querySelectorAll("style#" + HIDE_ID);
    for (var i = 0; i < all.length; i++) all[i].remove();
    // If verification finished before the parser reached the static copy, remove it when it arrives.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        var late = document.querySelectorAll("style#" + HIDE_ID);
        for (var j = 0; j < late.length; j++) late[j].remove();
      });
    }
  }
  hidePage();

  function clearLocal() {
    try {
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf("dusk_") === 0 || k.indexOf("wallet_backup_") === 0) localStorage.removeItem(k);
      });
      sessionStorage.removeItem("dusk_auth_reloaded");
    } catch (e) { /* storage blocked - ignore */ }
  }

  function goLogin() {
    clearLocal();
    window.location.replace(LOGIN_PAGE);
  }

  // ---- sanity checks -------------------------------------------------------
  if (!window.supabase || !window.DUSK_CONFIG) {
    console.error("auth.js: supabase-js and config.js must be loaded before auth.js");
    goLogin();
    return;
  }

  var client = window.supabase.createClient(window.DUSK_CONFIG.url, window.DUSK_CONFIG.anonKey, {
    // The page's own client already refreshes tokens; this one only verifies.
    auth: { autoRefreshToken: false, persistSession: true, detectSessionInUrl: false }
  });

  var resolveReady, rejectReady;
  var ready = new Promise(function (res, rej) { resolveReady = res; rejectReady = rej; });
  ready.catch(function () { /* handled by redirect */ });

  // Safety net: never leave the user on a blank page.
  var timer = setTimeout(function () {
    console.error("auth.js: verification timed out");
    goLogin();
  }, TIMEOUT_MS);

  async function logout() {
    try { await client.auth.signOut(); } catch (e) { console.warn("signOut:", e); }
    clearLocal();
    window.location.replace("index.html");
  }

  async function findProfile(user) {
    var meta = user.user_metadata && user.user_metadata.username;
    var fallback = (user.email || "").split("@")[0];
    var names = [];
    if (meta) names.push(meta);
    if (fallback && fallback !== meta) names.push(fallback);
    for (var i = 0; i < names.length; i++) {
      var r = await client.from("user_profile").select("*").eq("username", names[i]).maybeSingle();
      if (r.data) return r.data;
    }
    return null;
  }

  async function protectPage() {
    var sess = await client.auth.getSession();
    var session = sess && sess.data && sess.data.session;
    if (sess.error || !session) return goLogin();

    var profile = await findProfile(session.user);
    if (!profile) return goLogin();

    var verified = profile.username;
    var previous = null;
    try { previous = localStorage.getItem("dusk_username"); } catch (e) {}

    // Overwrite whatever is in localStorage with the identity of the real session.
    try {
      localStorage.setItem("dusk_username", verified);
      if (profile.avatar_url) localStorage.setItem("dusk_profile_pic", profile.avatar_url);
    } catch (e) {}

    // Page scripts may already have read a wrong/empty username: reload once so they
    // start again with the verified one. The flag prevents a reload loop.
    if (previous !== verified) {
      var flagged = false;
      try { flagged = sessionStorage.getItem("dusk_auth_reloaded") === "1"; } catch (e) {}
      if (!flagged) {
        try { sessionStorage.setItem("dusk_auth_reloaded", "1"); } catch (e) {}
        window.location.reload();
        return;
      }
    }
    try { sessionStorage.removeItem("dusk_auth_reloaded"); } catch (e) {}

    window.currentUser = {
      username: verified,
      email: session.user.email,
      id: session.user.id,
      profile: profile
    };

    clearTimeout(timer);
    showPage();
    resolveReady(window.currentUser);

    function fillUserField() {
      var input = document.getElementById("user");
      if (input && !input.value) input.value = verified;
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fillUserField);
    else fillUserField();
  }

  // If the session ends in another tab (or expires for good), leave this page too.
  client.auth.onAuthStateChange(function (event) {
    if (event === "SIGNED_OUT") goLogin();
  });

  protectPage().catch(function (err) {
    console.error("auth.js error:", err);
    rejectReady(err);
    goLogin();
  });

  window.AUTH = {
    ready: ready,
    getUser: function () { return window.currentUser; },
    logout: logout,
    client: client
  };
  window.logoutUser = window.logoutUser || logout;
})();
