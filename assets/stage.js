/* Mr.learning — public stage pages (ابتدائي / إعدادي / ثانوي / محاسبة)
   Routes: #/stage/<primary|prep|sec|acc> and #/stage/<stage>?g=<subjectId>
   Identity sheet (fixed): same font, same badge shape, same logo position.
   Per stage only the colour set and the motif change. */
(function () {
  var SB = "https://gpqbaosupufrmgngdpzp.supabase.co/rest/v1/";
  var KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwcWJhb3N1cHVmcm1nbmdkcHpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTU3NzUsImV4cCI6MjExMTg5MTc3NX0.XVvTzUcSYI1ZTFMdq_NEZl0HOzO-ZtSL8s2FWpCC1tc";

  var ICONS = {
    pencil: '<path d="M3 17.5 14.2 6.3l3.5 3.5L6.5 21H3v-3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13 7.5 16.5 11" stroke="currentColor" stroke-width="1.8"/>',
    bulb: '<path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 19h5M10 21.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    cap: '<path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 10.7V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.3" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    scales: '<path d="M12 3v18M7 21h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 7h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 7 1.5 13h5L4 7zM20 7l-2.5 6h5L20 7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
  };

  var STAGES = {
    primary: { label: "ابتدائي", rx: /ابتدائ/, bg: "#0A2E4A", p: "#FACC15", a: "#38BDF8", t: "#F4FAFF", ink: "#3A2B00", icon: "pencil" },
    prep: { label: "إعدادي", rx: /إعداد/, bg: "#0A444C", p: "#FF5A1F", a: "#2DD4BF", t: "#F2FFFD", ink: "#3A0F00", icon: "bulb" },
    sec: { label: "ثانوي", rx: /ثانو/, bg: "#241040", p: "#F2B33D", a: "#C4A6FF", t: "#F8F5FF", ink: "#2A1500", icon: "cap" },
    acc: { label: "البكالوريا", rx: /بكالوريا|محاسب/, bg: "#0B4E49", p: "#F59E0B", a: "#7FE3D3", t: "#F2FBF9", ink: "#123B36", icon: "scales" }
  };
  var ORDER = ["primary", "prep", "sec", "acc"];

  function icon(name, size, color) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" style="color:' + color + ';flex:0 0 auto" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  function stageOf(grade) {
    if (/بكالوريا|محاسب/.test(grade || "")) return "acc";
    if (/إعداد/.test(grade || "")) return "prep";
    if (/ثانو/.test(grade || "")) return "sec";
    if (/ابتدائ/.test(grade || "")) return "primary";
    return "";
  }

  var CSS = ""
    + ".stg{min-height:100vh;background:var(--st-bg,#0E3B39);color:var(--st-t,#F2FBF9);font-family:inherit;padding:0 0 28px}"
    + ".stg-top{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--st-bg,#0E3B39);border-bottom:1px solid var(--st-a,#2DD4BF);position:sticky;top:0;z-index:20}"
    + ".stg-mk{width:62px;height:62px;border-radius:14px;object-fit:cover;display:block}"
    + ".stg-sp{flex:1}"
    + ".stg-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 14px;border-radius:12px;border:1px solid var(--st-a,#2DD4BF);background:transparent;color:var(--st-t,#F2FBF9);font-weight:800;font-size:13.5px;text-decoration:none;white-space:nowrap}"
    + ".stg-btn.p{background:var(--st-p,#F59E0B);border-color:var(--st-p,#F59E0B);color:var(--st-ink,#123B36);box-shadow:0 10px 20px -14px rgba(0,0,0,.55)}"
    + ".stg-dd{position:relative}"
    + ".stg-dd>summary{list-style:none;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:12px;border:1px solid var(--st-a,#2DD4BF);color:var(--st-t,#F2FBF9);font-weight:800;font-size:13px;cursor:pointer;white-space:nowrap}"
    + ".stg-dd>summary::-webkit-details-marker{display:none}"
    + ".stg-dd>summary::marker{content:'';font-size:0}"
    + ".stg-dd[open]>summary{border-color:var(--st-p,#F59E0B);color:var(--st-t,#F2FBF9);box-shadow:0 0 0 2px rgba(255,255,255,.10)}"
    + ".stg-ddmenu{position:absolute;inset-inline-start:0;top:calc(100% + 8px);min-width:190px;background:var(--st-bg,#0E3B39);border:1px solid var(--st-a,#2DD4BF);border-radius:14px;box-shadow:0 18px 40px -22px rgba(0,0,0,.85);padding:6px;z-index:40;display:grid;gap:2px}"
    + ".stg-ddmenu a{display:block;padding:10px 12px;border-radius:10px;font-weight:800;font-size:13.5px;color:var(--st-t,#F2FBF9);text-decoration:none}"
    + ".stg-ddmenu a:hover{background:rgba(255,255,255,.08)}"
    + ".stg-ddmenu a.on{background:var(--st-p,#F59E0B);color:var(--st-ink,#123B36)}"
    + ".stg-wrap{max-width:980px;margin:0 auto;padding:0 16px}"
    + ".stg-hero{position:relative;overflow:hidden;background:var(--st-bg,#0E3B39);color:var(--st-t,#F2FBF9);border:1px solid var(--st-a,#2DD4BF);border-radius:18px;padding:24px 20px;margin:16px 0 16px;display:flex;gap:14px;align-items:center}"
    + ".stg-hero::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,0) 72%);pointer-events:none}"
    + ".stg-hero>*{position:relative;z-index:1}"
    + ".stg-hero .stg-motif{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:rgba(255,255,255,.10);border:1px solid var(--st-a,#2DD4BF);flex:0 0 auto}"
    + ".stg-chip{display:inline-block;background:var(--st-p,#F59E0B);border:1px solid var(--st-p,#F59E0B);color:var(--st-ink,#123B36);border-radius:999px;padding:4px 11px;font-size:12.5px;font-weight:900}"
    + ".stg-h1{margin:8px 0 4px;font-size:29px;font-weight:900;line-height:1.25;color:var(--st-t,#F2FBF9)}"
    + ".stg-sub{margin:0;font-size:14px;line-height:1.9;color:var(--st-t,#F2FBF9);opacity:.88}"
    + ".stg-grid{display:grid;gap:12px;grid-template-columns:1fr}"
    + "@media(min-width:760px){.stg-grid{grid-template-columns:1fr 1fr}.stg-h1{font-size:33px}}"
    + ".stg-card{background:#fff;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;border:1px solid #E6EFEC;box-shadow:0 10px 24px -20px rgba(0,0,0,.7)}"
    + ".stg-g{font-size:12px;font-weight:900;color:var(--st-ink,#3A0F00);background:var(--st-p,#FF5A1F);border-radius:999px;padding:4px 11px;display:inline-block;align-self:flex-start}"
    + ".stg-t{font-size:17px;font-weight:900;margin:0;color:#0F2E2C;line-height:1.45}"
    + ".stg-m{font-size:12.5px;color:#4A6866;margin:0;line-height:1.8;font-weight:700}"
    + ".stg-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}"
    + ".stg-unit{background:#fff;border-radius:16px;padding:14px 16px;margin-bottom:12px;border:1px solid #E6EFEC;box-shadow:0 10px 24px -20px rgba(0,0,0,.7)}"
    + ".stg-uh{display:flex;align-items:center;gap:10px;margin:0 0 10px;font-size:15px;font-weight:900;color:#0F2E2C}"
    + ".stg-uh b{background:var(--st-p,#FF5A1F);color:var(--st-ink,#3A0F00);width:30px;height:30px;border-radius:9px;display:grid;place-items:center;font-size:14px;flex:none}"
    + ".stg-l{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#F6FAF8;border:1px solid #E6EFEC;margin-bottom:8px;text-decoration:none}"
    + ".stg-c{font-size:12.5px;font-weight:900;color:var(--st-ink,#0b2a42);background:var(--st-a,#2DD4BF);border-radius:8px;padding:3px 8px;flex:none}"
    + ".stg-lt{flex:1;font-size:14px;font-weight:800;color:#0F2E2C}"
    + ".stg-b{font-size:11.5px;font-weight:900;border-radius:999px;padding:3px 9px;flex:none}"
    + ".stg-free{background:#EAF4F1;color:#0E3B39}"
    + ".stg-paid{background:#FFF1EA;color:#8A3A0F}"
    + ".stg-back{display:inline-block;margin:14px 0 0;color:var(--st-a,#2DD4BF);font-weight:900;text-decoration:none;font-size:13.5px}"
    + ".stg-cta{background:#fff;border:1px dashed var(--st-a,#2DD4BF);border-radius:16px;padding:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:12px}"
    + ".stg-cta p{margin:0;font-size:13px;color:#4A6866;flex:1;min-width:180px;font-weight:700}"
    + ".stg-empty{background:#fff;border:1px solid #E6EFEC;border-radius:16px;padding:24px;text-align:center;color:#4A6866;font-weight:800}"
    + ".stg-soon{background:#fff;border:1px solid #E6EFEC;border-radius:18px;padding:32px 22px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px}"
    + ".stg-soon .stg-ico{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:var(--st-p,#F2B33D);color:var(--st-ink,#2A1500)}"
    + ".stg-soon b{font-size:18px;font-weight:900;color:#0F2E2C}"
    + ".stg-soon p{margin:0;color:#4A6866;font-size:13.5px;line-height:1.8;max-width:420px;font-weight:700}";

  function api(q) {
    return fetch(SB + q, { headers: { apikey: KEY, Authorization: "Bearer " + KEY } }).then(function (r) { return r.json(); });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function arU(n){n=+n||0;if(n===1)return "\u0648\u062d\u062f\u0629 \u0648\u0627\u062d\u062f\u0629";if(n===2)return "\u0648\u062d\u062f\u062a\u0627\u0646";return (n>=3&&n<=10)? ar(n)+" \u0648\u062d\u062f\u0627\u062a" : ar(n)+" \u0648\u062d\u062f\u0629";}
function arL(n){n=+n||0;if(n===1)return "\u062f\u0631\u0633 \u0648\u0627\u062d\u062f";if(n===2)return "\u062f\u0631\u0633\u0627\u0646";return (n>=3&&n<=10)? ar(n)+" \u062f\u0631\u0648\u0633" : ar(n)+" \u062f\u0631\u0633\u064b\u0627";}
function ar(n) { return String(n == null ? "" : n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }

  function tabStyle(k, active) {
    var st = STAGES[k];
    return active
      ? "background:" + st.p + ";border-color:" + st.p + ";color:" + st.ink
      : "background:#fff;border-color:" + st.p + ";color:" + st.ink;
  }
  function header(authed, active) {
    var opts = ORDER.map(function (k) {
      var href = "#/stage/" + k;
      return '<a href="' + href + '"' + (k === active ? ' class="on"' : "") + ">" + STAGES[k].label + "</a>";
    }).join("");
    var cur = STAGES[active] || STAGES.prep;
    return '<header class="stg-top"><a href="#/welcome"><img class="stg-mk" src="./img/logo-ref.png" alt="Mr.learning"></a>'
      + '<span class="stg-sp"></span>'
      + '<details class="stg-dd"><summary>' + cur.label + ' \u25be</summary><div class="stg-ddmenu">' + opts + '</div></details>'
      + (authed
        ? '<a class="stg-btn p" href="#/home">افتح لوحتي</a>'
        : '<a class="stg-btn" href="#/login">دخول</a><a class="stg-btn p" href="#/login?mode=signup">حساب جديد</a>')
      + '</header>';
  }

  function wrap(stage, html) {
    var st = STAGES[stage] || STAGES.prep;
    try {
      var b = document.body.style;
      b.setProperty("--st-bg", st.bg);
      b.setProperty("--st-p", st.p);
      b.setProperty("--st-a", st.a);
      b.setProperty("--st-t", st.t);
      b.setProperty("--st-ink", st.ink);
      document.body.setAttribute("data-stage", stage);
    } catch (e) {}
    return html;
  }

  function hero(st, grade, title, sub) {
    return '<div class="stg-hero"><div class="stg-motif">' + icon(st.icon, 28, st.a) + "</div><div>"
      + (grade ? '<span class="stg-chip">' + esc(grade) + "</span>" : "")
      + '<h1 class="stg-h1">' + esc(title) + "</h1>"
      + '<p class="stg-sub">' + esc(sub) + "</p></div></div>";
  }

  function subjectCard(s, units, lessons) {
    var free = lessons.filter(function (l) { return l.access === "free"; }).length;
    return '<div class="stg-card"><span class="stg-g">' + esc(s.grade) + "</span>"
      + '<h3 class="stg-t">' + esc(s.title) + "</h3>"
      + '<p class="stg-m">' + esc(s.description || "") + "</p>"
      + '<div class="stg-row"><span class="stg-b stg-free">' + arU(units)
      + '<span class="stg-b stg-free">' + arL(lessons.length)
      + (free ? '<span class="stg-b stg-free">الوحدة الأولى مجانية</span>' : "") + "</div>"
      + '<div class="stg-row"><a class="stg-btn p" href="#/stage/' + s._stage + "?g=" + s.id + '">افتح الصف</a></div></div>';
  }

  async function stagePage(stage, authed, subjId) {
    var st = STAGES[stage] || STAGES.prep;
    var subs = (await api("subjects?select=id,slug,title,grade,term,description,status&status=eq.published&order=grade")) || [];
    subs = subs.filter(function (s) { return stageOf(s.grade) === stage; });

    if (!subs.length) {
      return wrap(stage, header(authed, stage))
        + '<div class="stg-wrap"><div class="stg-hero"><div class="stg-motif">' + icon(st.icon, 28, st.a) + "</div><div>"
        + '<h1 class="stg-h1">' + st.label + "</h1>"
        + '<p class="stg-sub">اختار صفك وابدأ من الوحدة الأولى مجانًا.</p></div></div>'
        + '<div class="stg-soon"><div class="stg-ico" style="background:' + st.p + ";color:" + st.ink + '">' + icon(st.icon, 28, st.ink) + "</div>"
        + "<b>دروس " + st.label + " جاية قريب</b>"
        + "<p>إحنا بنجهّز المحتوى دلوقتي. سجّل وهنبلّغك أول ما يفتح.</p>"
        + '<a class="stg-btn p" href="#/login?mode=signup">سجّل وهنبلّغك</a></div></div>';
    }

    if (subjId) {
      var s = subs.filter(function (x) { return x.id === subjId; })[0] || subs[0];
      var units = (await api("units?select=id,n,title,position&subject_id=eq." + s.id + "&order=position")) || [];
      var lessons = (await api("lesson_catalog?select=id,code,title,access,position,unit_id&subject_id=eq." + s.id + "&order=position")) || [];
      var body = units.map(function (u, i) {
        var ls = lessons.filter(function (l) { return l.unit_id === u.id; });
        if (!ls.length) return "";
        return '<div class="stg-unit"><h3 class="stg-uh"><b>' + ar(u.n || i + 1) + "</b>الوحدة " + ar(u.n || i + 1) + ": " + esc(u.title) + "</h3>"
          + ls.map(function (l) {
            /* الزائر ملهوش درس مباشر: اللينك بيوديه يسجّل بدل ما يرجع للرئيسية */
            var href = authed
              ? "#/lesson/" + s.id + "/" + encodeURIComponent(l.code)
              : "#/login?mode=signup";
            return '<a class="stg-l" href="' + href + '"><span class="stg-c">' + esc(l.code) + '</span><span class="stg-lt">' + esc(l.title) + "</span>"
              + '<span class="stg-b ' + (l.access === "free" ? "stg-free" : "stg-paid") + '">' + (l.access === "free" ? "مجاني" : "مدفوع") + "</span></a>";
          }).join("") + "</div>";
      }).join("");
      return wrap(stage, header(authed, stage))
        + '<div class="stg-wrap"><a class="stg-back" href="#/stage/' + stage + '">← كل صفوف ' + st.label + "</a>"
        + hero(st, s.grade, s.title, s.description || "")
        + (body || '<div class="stg-empty">الوحدات بتتجهّز.</div>')
        + '<div class="stg-cta"><p>الدرس الأول في كل مادة مجاني — سجّل وابدأ من غير ما تدفع.</p>'
        + '<a class="stg-btn p" href="#/login?mode=signup">سجّل وافتح الدرس الأول مجانًا</a></div></div>';
    }

    var cards = [];
    for (var i = 0; i < subs.length; i++) {
      var sub = subs[i]; sub._stage = stage;
      var u = (await api("units?select=id&subject_id=eq." + sub.id)) || [];
      var l = (await api("lesson_catalog?select=id,access&subject_id=eq." + sub.id)) || [];
      cards.push(subjectCard(sub, u.length, l));
    }
    return wrap(stage, header(authed, stage))
      + '<div class="stg-wrap">'
      + hero(st, "", st.label, "اختار صفك وابدأ من الوحدة الأولى مجانًا.")
      + '<div class="stg-grid">' + cards.join("") + "</div></div>";
  }

  var GRADES = {
    primary: ["أولى ابتدائي", "الثانية ابتدائي", "الثالثة ابتدائي", "الرابعة ابتدائي", "الخامسة ابتدائي", "السادسة ابتدائي"],
    prep: ["الأول الإعدادي", "الثاني الإعدادي", "الثالث الإعدادي"],
    sec: ["الأول الثانوي", "الثاني الثانوي", "الثالث الثانوي"],
    acc: ["الثانية الثانوية — البكالوريا المصرية"]
  };
  document.addEventListener("change", function (ev) {
    var t = ev.target;
    if (!t || t.name !== "stage" || !t.form) return;
    var g = t.form.querySelector('select[name="grade"]');
    if (!g) return;
    var list = GRADES[t.value] || [];
    g.innerHTML = list.map(function (x) { return '<option value="' + x + '">' + x + "</option>"; }).join("");
  });

  function install() {
    var L = window.__landing;
    if (!L || typeof L.html !== "function") { return setTimeout(install, 250); }
    if (L.__stageInstalled) return;
    L.__stageInstalled = true;
    L.names = L.names || {};
    L.names.stage = 1;
    var orig = L.html;
    L.html = async function (name, authed, id) {
      if (name !== "stage") return orig.apply(L, arguments);
      var q = new URLSearchParams(((location.hash || "").split("?")[1]) || "");
      var html = await stagePage(id || "prep", !!authed, q.get("g") || "");
      return "<style>" + CSS + "</style>" + '<div class="stg">' + html + "</div>";
    };
    if (/^#\/stage\//.test(location.hash || "") && typeof window.__render === "function") {
      setTimeout(function () { window.__render(); }, 60);
    }
  }
  function clearStageVars() {
    if (/^#\/(stage\/|primary)/.test(location.hash || "")) return;
    try {
      var b = document.body.style;
      ["--st-bg", "--st-p", "--st-a", "--st-t", "--st-ink"].forEach(function (k) { b.removeProperty(k); });
      document.body.removeAttribute("data-stage");
    } catch (e) {}
  }
  window.addEventListener("hashchange", clearStageVars);
  document.addEventListener("click", function (ev) {
    var d = document.querySelectorAll("details.stg-dd[open],details.ld-dd[open],details.pr-dd[open]");
    for (var i = 0; i < d.length; i++) if (!d[i].contains(ev.target)) d[i].removeAttribute("open");
  });

  install();
})();
