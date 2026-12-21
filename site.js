(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");
  var tabs = document.querySelectorAll("[data-tab]");
  var panels = document.querySelectorAll("[data-panel]");

  function apply(lang) {
    var zh = lang === "zh";
    root.classList.toggle("lang-zh", zh);
    root.classList.toggle("lang-en", !zh);
    root.lang = zh ? "zh-Hant" : "en";
    document.title = zh
      ? "Jennifer 與 Ryan · 2027年3月27日"
      : "Jennifer & Ryan · 27 March 2027";
    buttons.forEach(function (btn) {
      var on = btn.getAttribute("data-set-lang") === (zh ? "zh" : "en");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-alt-en]").forEach(function (img) {
      img.alt = zh ? img.getAttribute("data-alt-zh") : img.getAttribute("data-alt-en");
    });
    document.querySelectorAll("[data-table-label]").forEach(function (el) {
      var n = el.getAttribute("data-table-label");
      el.textContent = zh ? "第" + n + "桌" : "Table " + n;
    });
    try {
      localStorage.setItem("rj-lang", zh ? "zh" : "en");
    } catch (e) {}
  }

  function show(name) {
    var known = ["home", "schedule", "photos", "seating", "attire"];
    if (known.indexOf(name) === -1) name = "home";
    panels.forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== name;
    });
    tabs.forEach(function (tab) {
      if (tab.getAttribute("data-tab") === name) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"));
    });
  });

  window.addEventListener("hashchange", function () {
    show((location.hash || "#home").slice(1));
  });

  var grid = document.getElementById("seat-grid");
  var seats = [
    [35, 13], [50, 13], [65, 13],
    [87, 38], [87, 62],
    [65, 87], [50, 87], [35, 87],
    [13, 62], [13, 38],
  ];
  for (var t = 1; t <= 12; t++) {
    var wrap = document.createElement("div");
    wrap.className = "seat-table";
    var plot = document.createElement("div");
    plot.className = "plot";
    var sq = document.createElement("div");
    sq.className = "sq";
    sq.textContent = String(t);
    plot.appendChild(sq);
    seats.forEach(function (pt) {
      var seat = document.createElement("span");
      seat.className = "seat";
      seat.style.left = pt[0] + "px";
      seat.style.top = pt[1] + "px";
      plot.appendChild(seat);
    });
    var label = document.createElement("p");
    label.className = "tlabel";
    label.setAttribute("data-table-label", String(t));
    label.textContent = "Table " + t;
    wrap.appendChild(plot);
    wrap.appendChild(label);
    grid.appendChild(wrap);
  }


  var gateForm = document.getElementById("gate-form");
  var gateInput = document.getElementById("gate-password");
  var gateError = document.getElementById("gate-error");
  function unlock() {
    root.classList.remove("locked");
    try { sessionStorage.setItem("rj-open", "1"); } catch (e) {}
  }
  try {
    if (sessionStorage.getItem("rj-open") === "1") root.classList.remove("locked");
  } catch (e) {}
  if (gateForm) {
    gateForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = (gateInput.value || "").trim().toLowerCase();
      if (value === "jennifer") {
        gateError.hidden = true;
        unlock();
      } else {
        gateError.hidden = false;
        gateInput.select();
      }
    });
  }

  apply(root.classList.contains("lang-zh") ? "zh" : "en");
  show((location.hash || "#home").slice(1));
})();
