/* ===== bridge.js (المحلة): الصفحات السريعة (على GitHub) بتكلم سيرفر واصل (Apps Script) =====
   بيخلي الصفحات تستخدم google.script.run زي ما هي بالظبط، بس الطلب بيروح لـ Api.gs على السيرفر.
   ومرة واحدة بس: بينقل البيانات المحفوظة على الجهاز من الصفحات القديمة (الاسم والرقم ورمز المندوب...). */
(function () {
  var API = "https://script.google.com/macros/s/AKfycbw6vRRRa_9l9K1OvtWcfQXyXBtrCY5wGXSsuSgx0eiUku0smp-Q6TLedPxq1_9blW1T/exec";
  try { window.WASEL_API = API; } catch (e) {}   // لتطبيق أندرويد: يبعت موقع المندوب لنفس السيرفر

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* اللغة لو جاية في الرابط (?lang=ar أو en) تتثبت قبل ما الصفحة تقراها */
  try { var lg = new URLSearchParams(location.search).get("lang"); if (lg === "ar" || lg === "en") ls("wl", lg); } catch (e) {}

  /* أمان: لو السيرفر الجديد مش متركّب (بيرد «not allowed»)، الصفحة تتحول للصفحة القديمة على Apps Script.
     قطع النت لحظة مش بيحوّل خلاص (30-11-2026) */
  var FB = { "customer.html": "", "courier.html": "page=courier", "track.html": "page=track", "register.html": "page=register",
    "restaurant.html": "page=restaurant", "restaurant-register.html": "page=restaurant-register", "legal.html": "page=terms", "admin-panel.html": "page=admin", "ops.html": "page=live" };
  function fallback() {
    if (window.__waselFb) return; window.__waselFb = 1;
    var f = (location.pathname.split("/").pop() || "customer.html"), q = FB[f] !== undefined ? FB[f] : "";
    var rest = (location.search || "").replace(/^\?/, "").split("&").filter(function (x) { return x && !/^(page|p)=/.test(x); }).join("&");
    if (f === "legal.html") { try { var pp = new URLSearchParams(location.search).get("p") || "terms-customer"; q = "page=" + ({ "terms-customer": "terms", "privacy-customer": "privacy" }[pp] || pp); } catch (e) {} }
    var qs = [q, rest].filter(Boolean).join("&");
    location.replace(API + (qs ? "?" + qs : ""));
  }

  /* نداء دالة على السيرفر */
/* ⚡ SUPA */
  /* ⚡ الدوال السريعة (المتاجر والمنيو والعروض) من سيرفر Supabase، ولو وقع نرجع لـ Apps Script على طول */
  var SUPA = API.indexOf("AKfycbwmS0DX") >= 0 ? "https://ozrxprkzkezpybxivjfc.supabase.co/functions/v1/api-" : "";
  var SUPA_FN = {"storeList":1,"offersList":1,"getMenu":1,"legalLinks":1};   // 05-12-2026: getOffer بقى من Apps Script (نسخة Supabase كانت مثبّت فيها رسوم المكان التاني 9 ريال)
  var SUPA_T = {"submitOrder":1,"trackOrder":1,"trackCancel":1,"trackRate":1,"trackChatSend":1,"trackChatPhoto":1,"trackChatLoc":1,"courierList":1,"courierAccept":1,"courierReject":1,"courierArrived":1,"courierInvoice":1,"courierInvoiceFix":1,"courierPicked":1,"courierSetStatus":1,"courierAtDest":1,"courierDeliver":1,"courierDeliverUnpaid":1,"courierRateCustomer":1,"courierMedia":1,"courierOrderDetail":1,"courierReport":1,"courierChatSend":1,"courierChatPhoto":1,"courierTakenNotice":1,"adminData":1,"liveBoard":1,"adminOrderMore":1,"adminOrder":1,"adminChatSend":1,"adminAssign":1,"adminRelease":1,"adminCancel":1,"adminInvoiceSet":1,"adminFeeSet":1,"adminImage":1,"courierPing":1}, TEST = false;
  try { var tq = new URLSearchParams(location.search).get("supa"); if (tq === "1") localStorage.setItem("wsupa", "1"); if (tq === "0") { localStorage.removeItem("wsupa"); try { var w0 = JSON.parse(localStorage.getItem("wt") || "null"); if (w0 && /^orderwasel-9\d{4,}$/i.test(String(w0.no || ""))) localStorage.removeItem("wt"); } catch (e) {} } TEST = !!SUPA && localStorage.getItem("wsupa") === "1"; } catch (e) {}
  if (TEST) document.addEventListener("DOMContentLoaded", function () { var d = document.createElement("div"); d.textContent = "🧪 وضع التجربة (Supabase) · للخروج افتح الرابط وآخره ?supa=0"; d.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#f2b544;color:#0b3f3d;font:700 13px system-ui;text-align:center;padding:5px"; document.body.appendChild(d); });
  /* ⚡ STATIC (MhFast.gs): المتاجر والمنيو من ملفات جاهزة على GitHub، ولو مش موجودة نسأل السيرفر */
  var ST_B = "https://wasel1123.github.io/wasel/mh/data/";
  function stKey(s){s=String(s);var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return ("0000000"+h.toString(16)).slice(-8)}
  function stFile(fn,args){args=args||[];if(fn==="storeList"&&!args.length)return "stores";if(fn==="getMenu"&&args.length===1){var a=String(args[0]||"");return a?"m/"+stKey(a):"rests"}return ""}
  function stOff(){try{return localStorage.getItem("wnost")==="1"}catch(e){return false}}
  /* 🖼 27-12-2026: صور درايف (العروض واللوجوهات) من نسختها على GitHub (mh/data/d/)، ولو لسه مترفعتش ترجع لدرايف لوحدها */
  var DRV_RE = /https:\/\/drive\.google\.com\/thumbnail\?id=([\w-]{20,})(?:&|\\u0026)sz=w\d+/g;
  function ghImg(r){try{if(!r||typeof r!=="object")return r;var s=JSON.stringify(r);if(s.indexOf("drive.google.com/thumbnail")<0)return r;return JSON.parse(s.replace(DRV_RE,function(m,id){return ST_B+"d/"+id+".jpg"}))}catch(e){return r}}
  try{document.addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="IMG")return;var m=/\/mh\/data\/d\/([\w-]+)\.jpg/.exec(t.src||"");if(m&&!t.getAttribute("data-gf")){t.setAttribute("data-gf","1");t.src="https://drive.google.com/thumbnail?id="+m[1]+"&sz=w640"}},true)}catch(e){}
  function call(fn, args, ok, bad, uo) {
    if (ok) { var okG = ok; ok = function (r, u) { okG(ghImg(r), u); }; }
    if (fn === "offersList" && ok) { var ok0 = ok; ok = function (r, u) { try { (r && r.list || []).forEach(function (o) { if (o && o.img) o.img = String(o.img).replace("sz=w1000", "sz=w640"); }); } catch (e) {} ok0(r, u); }; }
    var sf = stOff() ? "" : stFile(fn, args);
    if (sf && window.fetch) {
      fetch(ST_B + sf + ".json", { cache: "no-cache" })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { if (!d || !d.ok) throw 0; return d; })
        .then(function (d) { if (ok) ok(d, uo); }, function () { call1(fn, args, ok, bad, uo); });
      return;
    }
    call1(fn, args, ok, bad, uo);
  }
  function call1(fn, args, ok, bad, uo) {
    if (SUPA && (SUPA_FN[fn] || (TEST && SUPA_T[fn]))) {
      fetch(SUPA, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: fn, args: args }), cache: "no-store" })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) { if (!d || d.r === undefined) throw 0; if (ok) ok(d.r, uo); })
        .catch(function () { call0(fn, args, ok, bad, uo); });
      return;
    }
    call0(fn, args, ok, bad, uo);
  }
  function call0(fn, args, ok, bad, uo) {
    var tries = 0;/* ⚡ /SUPA */
    function go() {
      tries++;
      var ac = null, tm = null;
      try { ac = new AbortController(); tm = setTimeout(function () { try { ac.abort(); } catch (e) {} }, 30000); } catch (e) {}   // طلب معلّق أكتر من 30 ثانية يتلغي بدل ما الصفحة تقف
      fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: fn, args: args }), redirect: "follow", cache: "no-store", signal: ac ? ac.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          clearTimeout(tm);
          if (d && d.e === "not allowed") { fallback(); return; }   // السيرفر لسه من غير Api.gs: ده بس اللي بيرجّع للصفحة القديمة
          if (d && d.e !== undefined) { if (bad) bad(new Error(d.e), uo); }
          else if (ok) ok(d ? d.r : null, uo);
        })
        .catch(function (err) {
          clearTimeout(tm);
          /* 30-11-2026: النت قطع لحظة أو التطبيق في الخلفية (الشاشة مقفولة / المندوب على الخرايط).
             قبل كده كانت الصفحة بتتنقل للرابط القديم على جوجل، وده اللي كان بيهنّج المناديب ويقلب صفحة الإدارة.
             دلوقتي: نحاول تاني بهدوء، ولو فشل نبلّغ الصفحة بس (التحديث الجاي بيجيب البيانات عادي). */
          if (tries < 3 && !document.hidden && navigator.onLine !== false) { setTimeout(go, tries === 1 ? 1500 : 4000); return; }
          if (bad) bad(err, uo);
        });
    }
    go();
  }

  /* نفس شكل google.script.run: withSuccessHandler / withFailureHandler / withUserObject ثم اسم الدالة */
  function runner(ok, bad, uo) {
    return new Proxy({}, {
      get: function (t, k) {
        if (k === "withSuccessHandler") return function (h) { return runner(h, bad, uo); };
        if (k === "withFailureHandler") return function (h) { return runner(ok, h, uo); };
        if (k === "withUserObject") return function (u) { return runner(ok, bad, u); };
        if (typeof k !== "string") return undefined;
        return function () { call(k, Array.prototype.slice.call(arguments), ok, bad, uo); };
      }
    });
  }

  function loc() {
    var p = {}, ps = {};
    try { new URLSearchParams(location.search).forEach(function (v, k) { if (!(k in p)) p[k] = v; (ps[k] = ps[k] || []).push(v); }); } catch (e) {}
    return { parameter: p, parameters: ps, hash: (location.hash || "").replace(/^#/, ""), queryString: (location.search || "").replace(/^\?/, "") };
  }

  window.google = window.google || {};
  window.google.script = {
    run: runner(null, null, undefined),
    url: { getLocation: function (cb) { setTimeout(function () { try { cb(loc()); } catch (e) {} }, 0); } },
    host: { close: function () {}, setHeight: function () {}, setWidth: function () {}, origin: location.origin, editor: { focus: function () {} } }
  };

  /* ===== نقل البيانات مرة واحدة من الصفحات القديمة ===== */
  if (ls("wmig") === "1") return;
  var n = parseInt(ls("wmign") || "0", 10) || 0;
  if (n >= 3) { ls("wmig", "1"); return; }      // 3 محاولات بس، وبعدها نكمل عادي
  ls("wmign", String(n + 1));
  function start() {
    var fr = document.createElement("iframe"), done = false;
    fr.style.cssText = "position:absolute;width:1px;height:1px;border:0;left:-9999px;top:-9999px";
    fr.setAttribute("aria-hidden", "true"); fr.tabIndex = -1;
    function finish(copied) {
      if (done) return; done = true;
      window.removeEventListener("message", onMsg);
      try { fr.parentNode && fr.parentNode.removeChild(fr); } catch (e) {}
      if (copied) { ls("wmig", "1"); location.reload(); }
    }
    function onMsg(e) {
      var host = ""; try { host = new URL(e.origin).hostname; } catch (x) { return; }
      if (!/\.googleusercontent\.com$/.test(host)) return;
      var d = e.data; if (!d || d.wasel !== "mig" || typeof d.data !== "object") return;
      var copied = 0;
      Object.keys(d.data).forEach(function (k) {
        if (k === "wmig" || k === "wmign" || k.length > 40) return;
        if (ls(k) === null) { ls(k, String(d.data[k])); copied++; }
      });
      ls("wmig", "1");
      finish(copied > 0);
    }
    window.addEventListener("message", onMsg);
    fr.src = API + "?page=migrate";
    setTimeout(function () { finish(false); }, 15000);
    (document.body || document.documentElement).appendChild(fr);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
