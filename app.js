/* ============================================================
   KVM Link site — page logic (home, download, feedback).
   Runs after config.js, supabase-client.js and i18n.js.
   ============================================================ */
(function () {
  var cfg = window.KVM_CONFIG || {};
  var DB = window.KVM_DB;
  var T = function (k) { return window.I18N.t(k); };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- Toast + copy ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); } finally { document.body.removeChild(ta); }
    });
  }

  function copyWithToast(text, chipEl) {
    copyText(text).then(function () {
      toast(T("toast.copied"));
      if (chipEl) {
        chipEl.classList.add("is-copied");
        setTimeout(function () { chipEl.classList.remove("is-copied"); }, 900);
      }
    }, function () { toast(T("toast.copyFail")); });
  }

  // Any <code class="chip"> in the guide copies its text when clicked.
  document.addEventListener("click", function (e) {
    var chip = e.target.closest("code.chip");
    if (chip) copyWithToast(chip.textContent.trim(), chip);
  });

  /* ---------- Home ---------- */
  function initHome() {
    // Swap the mockup for a real screenshot when config.showcaseScreenshot is set.
    if (cfg.showcaseScreenshot) {
      var mock = $("#appMock");
      if (mock) {
        var wrap = document.createElement("div");
        wrap.className = "showcase-swap";
        var img = document.createElement("img");
        img.src = cfg.showcaseScreenshot;
        img.alt = "KVM Link";
        wrap.appendChild(img);
        mock.replaceWith(wrap);
        return;
      }
    }

    var mock = $("#appMock");
    if (!mock) return;

    var state = { mode: "usb", edge: "right", running: false, connected: false, flash: null };
    var wifiBox = $("#wifiBox", mock);
    var statusText = $("#appStatusText", mock);
    var statusDot = $("#appStatusDot", mock);
    var startBtn = $("#appStart", mock);
    var phoneAddr = $("#phoneAddr", mock);

    function setText(el, key) {
      el.setAttribute("data-i18n", key);
      el.textContent = T(key);
    }

    function render() {
      $$("[data-mode]", mock).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === state.mode)); });
      $$("[data-edge]", mock).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-edge") === state.edge)); });
      wifiBox.hidden = state.mode !== "wifi";

      var key;
      if (state.flash) key = state.flash;
      else if (state.running) key = "app.status.running." + state.edge;
      else if (state.mode === "usb") key = "app.status.usb";
      else if (state.connected) key = "app.status.wifi";
      else key = "app.status.stopped";
      setText(statusText, key);
      statusDot.classList.toggle("on", state.running || (!state.flash && (state.mode === "usb" || state.connected)));

      startBtn.classList.toggle("running", state.running);
      setText(startBtn, state.running ? "app.stop" : "app.start");
    }

    $$("[data-mode]", mock).forEach(function (b) {
      b.addEventListener("click", function () {
        state.mode = b.getAttribute("data-mode");
        state.running = false;
        state.flash = null;
        render();
      });
    });
    $$("[data-edge]", mock).forEach(function (b) {
      b.addEventListener("click", function () {
        state.edge = b.getAttribute("data-edge");
        state.flash = null;
        render();
      });
    });
    $("#appPair", mock).addEventListener("click", function () { state.flash = "app.pair.done"; render(); });
    $("#appConnect", mock).addEventListener("click", function () {
      state.flash = null;
      state.connected = phoneAddr.value.trim().length > 0;
      if (!state.connected) state.flash = "app.status.noaddr";
      render();
    });
    startBtn.addEventListener("click", function () {
      state.flash = null;
      if (state.running) {
        state.running = false;
      } else if (state.mode === "wifi" && !state.connected) {
        state.flash = "app.status.noaddr";
      } else {
        state.running = true;
      }
      render();
    });

    render();
  }

  /* ---------- Download ---------- */
  function initDownload() {
    var vb = $("#versionBadge");
    if (vb) vb.textContent = cfg.version || "";

    $$("[data-dl]").forEach(function (btn) {
      var which = btn.getAttribute("data-dl"); // "windows" | "android"
      var url = cfg.downloads && cfg.downloads[which];
      var msg = $("#dlmsg-" + which);
      var configured = url && url.indexOf("YOUR-") === -1;
      if (configured) btn.setAttribute("href", url);

      btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (!configured) {
          if (msg) msg.textContent = T("dl.notset");
          return;
        }
        if (btn.getAttribute("aria-disabled") === "true") return;
        btn.setAttribute("aria-disabled", "true");
        btn.classList.add("is-busy");
        if (msg) msg.textContent = T("dl.starting");

        // Log first, but never make the visitor wait more than 1.5 seconds for analytics.
        var timeout = new Promise(function (r) { setTimeout(r, 1500); });
        Promise.race([DB.logEvent("download_" + which, "download"), timeout]).then(function () {
          window.location.href = url;
          setTimeout(function () {
            btn.removeAttribute("aria-disabled");
            btn.classList.remove("is-busy");
            if (msg) msg.textContent = "";
          }, 2500);
        });
      });
    });

    // USB / Wi-Fi tabs
    var tabs = $$("[role=tab]");
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (document.documentElement.dir === "rtl") dir = -dir;
        if (!dir) return;
        var next = tabs[(i + dir + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
    if (location.hash === "#wifi" && tabs[1]) select(tabs[1]);
  }

  /* ---------- Feedback ---------- */
  var ISSUES = ["usb", "wifi", "mouse", "keyboard", "clipboard", "launcher", "other"];

  function initFeedback() {
    var form = $("#fbForm");
    var typeSel = $("#fbType");
    var success = $("#fbSuccess");
    var msgLabel = $("#fbMsgLabel");
    var msgArea = $("#fbMessage");
    var sendBtn = $("#fbSend");
    var formMsg = $("#fbFormMsg");

    function syncType() {
      var type = typeSel.value;
      $$("[data-only]", form).forEach(function (el) { el.hidden = el.getAttribute("data-only") !== type; });
      msgLabel.setAttribute("data-i18n", "fb.msg." + type);
      msgArea.setAttribute("data-i18n-placeholder", "fb.msg." + type + ".ph");
      sendBtn.setAttribute("data-i18n", "fb.send." + type);
      window.I18N.apply(form);
      $$(".field-error", form).forEach(function (e) { e.textContent = ""; });
    }
    typeSel.addEventListener("change", syncType);
    syncType();

    function setErr(id, key) { var el = $("#err-" + id); if (el) el.textContent = key ? T(key) : ""; }

    function validate(type) {
      var ok = true;
      var name = $("#fbName").value.trim();
      var email = $("#fbEmail").value.trim();
      var msg = msgArea.value.trim();
      setErr("name", name ? "" : "fb.err.required"); if (!name) ok = false;
      if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setErr("email", "fb.err.email"); ok = false; } else setErr("email");
      if (!msg) { setErr("message", "fb.err.required"); ok = false; }
      else if (msg.length < 5) { setErr("message", "fb.err.short"); ok = false; }
      else setErr("message");
      return ok;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var type = typeSel.value;
      formMsg.textContent = "";
      formMsg.classList.remove("err");
      if (!validate(type)) return;

      sendBtn.disabled = true;
      setText(sendBtn, "fb.sending");

      DB.submitFeedback({
        type: type,
        name: $("#fbName").value.trim(),
        discord: $("#fbDiscord").value.trim(),
        email: $("#fbEmail").value.trim(),
        platform: type === "complaint" ? $("#fbPlatform").value : null,
        issue: type === "complaint" ? $("#fbIssue").value : null,
        message: msgArea.value.trim(),
      }).then(function (res) {
        sendBtn.disabled = false;
        setText(sendBtn, "fb.send." + type);
        if (res.error) {
          formMsg.classList.add("err");
          formMsg.textContent = T(res.error === "not_configured" ? "fb.err.config" : "fb.err.send");
          return;
        }
        showSuccess(type, res.ticket);
      });
    });

    function setText(el, key) { el.setAttribute("data-i18n", key); el.textContent = T(key); }

    var lastTicket = null;
    function showSuccess(type, ticket) {
      form.hidden = true;
      success.hidden = false;
      lastTicket = ticket;
      $("#okTitle").setAttribute("data-i18n", "fb.ok." + type + ".t");
      $("#okDesc").setAttribute("data-i18n", "fb.ok." + type + ".d");
      $("#ticketRow").hidden = !ticket;
      $("#okTicketId").textContent = ticket || "";
      window.I18N.apply(success);
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      var trackInput = $("#trackInput");
      if (ticket && trackInput) trackInput.value = ticket;
    }

    $("#okCopy").addEventListener("click", function () { if (lastTicket) copyWithToast(lastTicket); });
    $("#okAgain").addEventListener("click", function () {
      form.reset();
      syncType();
      form.hidden = false;
      success.hidden = true;
      $("#fbName").focus();
    });

    initTracking();
  }

  /* ---------- Tracking ---------- */
  function initTracking() {
    var form = $("#trackForm");
    var input = $("#trackInput");
    var err = $("#trackErr");
    var out = $("#trackResult");
    var lastRow = null;
    var lastLoading = false;

    function normalize(v) {
      v = (v || "").trim().toUpperCase().replace(/\s+/g, "");
      if (/^D\d+$/.test(v)) v = "D-" + v.slice(1);
      return v;
    }

    function fmtDate(iso) {
      try {
        return new Date(iso).toLocaleDateString(window.I18N.lang() === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "short", day: "numeric" });
      } catch (e) { return iso; }
    }

    function row(label, valueNode) {
      var dt = document.createElement("dt"); dt.textContent = label;
      var dd = document.createElement("dd");
      if (typeof valueNode === "string") dd.textContent = valueNode; else dd.appendChild(valueNode);
      return [dt, dd];
    }

    function render() {
      if (!lastRow) { out.hidden = true; return; }
      var r = lastRow;
      out.hidden = false;
      out.innerHTML = "";
      var card = document.createElement("div");
      card.className = "card";

      var head = document.createElement("div");
      head.className = "track-head";
      var id = document.createElement("span");
      id.className = "ticket-id";
      id.textContent = r.ticket_id;
      var badge = document.createElement("span");
      badge.className = "badge status-badge status-" + r.status;
      badge.textContent = T("st." + r.status);
      head.appendChild(id);
      head.appendChild(badge);
      card.appendChild(head);

      var kv = document.createElement("dl");
      kv.className = "kv";
      var replyText = T("rc." + (r.reply_channel || "none"));
      var items = [
        row(T("tr.reply"), replyText),
        row(T("tr.platform"), r.platform ? T("fb.platform." + r.platform) : "-"),
        row(T("tr.issue"), ISSUES.indexOf(r.issue_category) !== -1 ? T("fb.issue." + r.issue_category) : (r.issue_category || "-")),
        row(T("tr.date"), fmtDate(r.created_at)),
      ];
      items.forEach(function (pair) { kv.appendChild(pair[0]); kv.appendChild(pair[1]); });
      card.appendChild(kv);

      if (r.admin_note) {
        var note = document.createElement("div");
        note.className = "admin-note";
        var small = document.createElement("small");
        small.textContent = T("tr.note");
        var p = document.createElement("p");
        p.textContent = r.admin_note; // textContent: the note is plain text, never HTML
        note.appendChild(small);
        note.appendChild(p);
        card.appendChild(note);
      }
      out.appendChild(card);
    }

    function lookup(raw) {
      var id = normalize(raw);
      err.textContent = "";
      lastRow = null;
      out.hidden = true;
      if (!id) { err.textContent = T("tr.err.empty"); return; }
      if (!/^D-\d{3,9}$/.test(id)) { err.textContent = T("tr.err.format"); return; }
      input.value = id;

      var btn = $("#trackBtn");
      btn.disabled = true;
      err.textContent = T("tr.loading");
      lastLoading = true;
      DB.trackComplaint(id).then(function (res) {
        lastLoading = false;
        btn.disabled = false;
        err.textContent = "";
        if (res.error) { err.textContent = T(res.error === "not_configured" ? "fb.err.config" : "tr.err.fail"); return; }
        if (!res.ticket) { err.textContent = T("tr.err.notfound"); return; }
        lastRow = res.ticket;
        render();
      });
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); lookup(input.value); });
    window.I18N.onChange(function () { if (lastRow) render(); });

    var q = new URLSearchParams(location.search).get("ticket");
    if (q) { input.value = q; lookup(q); }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    window.I18N.init();
    var page = document.body.getAttribute("data-page");
    DB.logVisitOnce(page);
    if (page === "home") initHome();
    if (page === "download") initDownload();
    if (page === "feedback") initFeedback();
  });
})();
