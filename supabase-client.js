/* ============================================================
   Supabase wrapper for the public site.
   Needs config.js and the supabase-js CDN script loaded first.
   Every method fails soft: the site keeps working if the backend is down.
   ============================================================ */
(function () {
  var cfg = window.KVM_CONFIG || {};
  var placeholder = !cfg.supabaseUrl || cfg.supabaseUrl.indexOf("YOUR-") !== -1 ||
                    !cfg.supabaseAnonKey || cfg.supabaseAnonKey.indexOf("YOUR-") !== -1;

  var client = null;
  if (!placeholder && window.supabase && window.supabase.createClient) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  // One random id per browser session; used only to de-duplicate visits.
  function sessionHash() {
    try {
      var h = sessionStorage.getItem("kvm_session");
      if (!h) {
        var a = new Uint8Array(12);
        crypto.getRandomValues(a);
        h = Array.prototype.map.call(a, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
        sessionStorage.setItem("kvm_session", h);
      }
      return h;
    } catch (e) {
      return "nosession";
    }
  }

  async function logEvent(eventType, page) {
    if (!client) return false;
    try {
      var res = await client.from("analytics_events").insert({
        event_type: eventType,
        page: page || null,
        session_hash: sessionHash(),
      });
      return !res.error;
    } catch (e) {
      return false;
    }
  }

  // One visit per browser session, however many pages they open.
  async function logVisitOnce(page) {
    try {
      if (sessionStorage.getItem("kvm_visit_logged")) return;
      sessionStorage.setItem("kvm_visit_logged", "1");
    } catch (e) { /* storage blocked: log anyway */ }
    await logEvent("visit", page);
  }

  // Returns { ticket } on success (ticket is null for suggestions) or { error }.
  async function submitFeedback(payload) {
    if (!client) return { error: "not_configured" };
    try {
      var res = await client.rpc("submit_feedback", {
        p_type: payload.type,
        p_name: payload.name,
        p_discord_username: payload.discord || null,
        p_email: payload.email || null,
        p_platform: payload.platform || null,
        p_issue_category: payload.issue || null,
        p_message: payload.message,
      });
      if (res.error) return { error: "failed" };
      return { ticket: res.data || null };
    } catch (e) {
      return { error: "failed" };
    }
  }

  // Returns { ticket: {...} | null } or { error }.
  async function trackComplaint(ticketId) {
    if (!client) return { error: "not_configured" };
    try {
      var res = await client.rpc("track_complaint", { p_ticket_id: ticketId });
      if (res.error) return { error: "failed" };
      var row = Array.isArray(res.data) ? res.data[0] : res.data;
      return { ticket: row || null };
    } catch (e) {
      return { error: "failed" };
    }
  }

  window.KVM_DB = {
    configured: !!client,
    logEvent: logEvent,
    logVisitOnce: logVisitOnce,
    submitFeedback: submitFeedback,
    trackComplaint: trackComplaint,
  };
})();
