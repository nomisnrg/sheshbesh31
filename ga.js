// Visits to sheshbesh31.com, with Google Analytics (GA4). Built by tools/build_site.py from site/ga.js; the ID is in site/analytics.json.
// ?me=1 marks this browser as the owner's (?me=0 clears it), ?f=1 as a friend's; the mark stays in this browser (ts31who).
// The app sends usage events through ts31ev (results, turns, time, buttons, errors; web/app.src.html): no moves, no dice, no user ID. Ads off everywhere; no analytics cookies in the EEA, the UK and Switzerland, unless
// accepted in the consent window (shown there only, by the time zone; the choice is in ts31ga and can be changed from the line about Analytics).
(() => {
  const ID = "G-7Z2V7WBFWG", K = "ts31who", get = (s, k) => { try { return s.getItem(k) || ""; } catch (e) { return ""; } };
  let who = ""; try { who = get(localStorage, K); } catch (e) {}
  const u = new URL(location.href), q = u.searchParams, me = q.get("me"), f = q.get("f");
  if (me !== null || f !== null) {
    if (me !== null) who = me === "0" ? "" : "owner"; else if (who !== "owner") who = "friend";
    try { who ? localStorage.setItem(K, who) : localStorage.removeItem(K); } catch (e) {}
    q.delete("me"); q.delete("f"); history.replaceState(history.state, "", u); // so that a copied address carries no mark
    if (me !== null) { const d = document.createElement("div"); d.setAttribute("role", "status"); d.id = "whoNote"; d.dir = "rtl";
      d.textContent = who ? "הדפדפן הזה מסומן כשלך" : "הסימון הוסר מהדפדפן הזה";
      d.style.cssText = "position:fixed;inset-inline:16px;bottom:24px;margin:auto;width:fit-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:12px 18px;border-radius:12px;background:#2D6A4C;color:#fff;font:600 16px/1.4 Assistant,Arial,sans-serif;text-align:center;z-index:9999";
      document.body.append(d); setTimeout(() => d.remove(), 4000); }
  }
  let ref = ""; try { ref = get(sessionStorage, "ts31ref"); sessionStorage.removeItem("ts31ref"); } catch (e) {} // kept by the root page, which moves on to a language
  if (!ID || !/(^|\.)sheshbesh31\.com$/.test(location.hostname)) return;
  window.dataLayer = window.dataLayer || []; const gtag = window.gtag = function () { dataLayer.push(arguments); };
  const ads = {ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"};
  gtag("consent", "default", {...ads, analytics_storage: "denied", region: "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ")});
  const TX = {"he": ["לאשר עוגיות מדידה של Google Analytics? כך נדע כמה משחקים כאן ומה לשפר. בלי פרסומות, ומהלכי המשחק לא נשלחים.", "אישור", "סירוב", "שינוי הבחירה בעוגיות", "רגע לפני שמתחילים", "בחר אחת מהאפשרויות כדי להמשיך. אפשר לשחק בשתיהן."], "en": ["Allow Google Analytics cookies? They help us see how many people play and what to improve. No ads, and your moves are not sent.", "Accept", "Decline", "Change cookie choice", "Before you start", "Choose one to continue. You can play either way."], "ar": ["هل تسمح بملفات تعريف الارتباط من Google Analytics؟ تساعدنا على معرفة عدد اللاعبين وما يجب تحسينه. بلا إعلانات، ولا تُرسَل نقلاتك.", "قبول", "رفض", "تغيير اختيار ملفات تعريف الارتباط", "قبل أن تبدأ", "اختر أحد الخيارين للمتابعة. يمكنك اللعب في الحالتين."], "ru": ["Разрешить файлы cookie Google Analytics? Они помогают понять, сколько людей играет и что улучшить. Без рекламы; ходы не отправляются.", "Принять", "Отклонить", "Изменить выбор cookie", "Прежде чем начать", "Выберите один вариант, чтобы продолжить. Играть можно в любом случае."], "fr": ["Autoriser les cookies de Google Analytics ? Ils montrent combien de personnes jouent et quoi améliorer. Sans publicité ; vos coups ne sont pas envoyés.", "Accepter", "Refuser", "Modifier le choix des cookies", "Avant de commencer", "Choisissez une option pour continuer. Vous pourrez jouer dans les deux cas."], "es": ["¿Permitir las cookies de Google Analytics? Nos ayudan a saber cuántas personas juegan y qué mejorar. Sin anuncios, y tus jugadas no se envían.", "Aceptar", "Rechazar", "Cambiar la elección de cookies", "Antes de empezar", "Elige una opción para continuar. Podrás jugar con cualquiera de las dos."]}, zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } })();
  const eu = /^(Europe\/(Amsterdam|Andorra|Athens|Belfast|Berlin|Bratislava|Brussels|Bucharest|Budapest|Busingen|Copenhagen|Dublin|Gibraltar|Guernsey|Helsinki|Isle_of_Man|Jersey|Lisbon|Ljubljana|London|Luxembourg|Madrid|Malta|Mariehamn|Monaco|Oslo|Paris|Prague|Riga|Rome|San_Marino|Sofia|Stockholm|Tallinn|Vaduz|Vatican|Vienna|Vilnius|Warsaw|Zagreb|Zurich)|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|Arctic\/Longyearbyen|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|America\/(Guadeloupe|Martinique|Cayenne|Marigot)|Indian\/(Reunion|Mayotte))$/.test(zone);
  let choice = ""; try { choice = get(localStorage, "ts31ga"); } catch (e) {}
  const ask = !!TX && eu;
  gtag("consent", "default", {...ads, analytics_storage: ask ? "denied" : "granted"});
  if (ask && choice) gtag("consent", "update", {analytics_storage: choice === "granted" ? "granted" : "denied"});
  gtag("js", new Date());
  const c = {allow_google_signals: false, allow_ad_personalization_signals: false, content_group: location.pathname === "/app.html" ? "app" : "pages", user_properties: {audience: who || "public"}};
  if (ref) c.page_referrer = ref;
  if (who) { c.campaign_source = who; c.campaign_medium = "personal"; c.campaign_name = who; }
  if (who === "owner") c.traffic_type = "internal";
  gtag("config", ID, c);
  window.ts31ev = (n, p) => gtag("event", n, p);
  if (ask) { // a choice is needed before going on (26.12.2026): both answers look the same and both open the game; it comes at the opening, never during play
    const L = TX[document.documentElement.lang] || TX.en, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
    const css = el("style"); css.textContent = "#gaWrap{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(12,18,15,.62)}#gaBar{width:100%;max-width:420px;max-height:100%;overflow-y:auto;box-sizing:border-box;padding:22px 20px 20px;background:var(--surface);color:var(--ink);border-radius:18px;border-top:6px solid var(--accent);box-shadow:0 12px 40px rgba(0,0,0,.4);font:16px/1.5 Assistant,Rubik,Arial,sans-serif;text-align:center}#gaBar:focus{outline:none}#gaBar .ic{width:52px;height:52px;margin:0 auto 10px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:flex;align-items:center;justify-content:center}#gaBar .ic svg{width:28px;height:28px;display:block}#gaBar h2{margin:0 0 8px;font:700 22px/1.25 Assistant,Rubik,Arial,sans-serif}#gaBar p{margin:0 0 10px;text-wrap:balance}#gaBar .pick{font-weight:700;margin-bottom:14px}#gaBar .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}#gaBar button{font:700 17px/1.2 Assistant,Rubik,Arial,sans-serif;min-height:50px;padding:8px;border-radius:12px;border:0;background:var(--accent);color:var(--accent-ink);cursor:pointer}#gaBar button:focus-visible{outline:3px solid var(--hl);outline-offset:2px}.gaChange{font:inherit;color:inherit;background:none;border:0;padding:4px 0;min-height:0;text-decoration:underline;cursor:pointer}";
    document.head.append(css); let back = null;
    const close = () => { const b = document.getElementById("gaWrap"); if (b) b.remove(); document.documentElement.style.overflow = ""; if (back && back.focus) back.focus(); back = null; };
    const set = v => { choice = v; try { localStorage.setItem("ts31ga", v); } catch (e) {} gtag("consent", "update", {analytics_storage: v}); close();
      if (v === "denied") for (const x of document.cookie.split(";")) { const n = x.split("=")[0].trim(); if (/^_ga/.test(n)) for (const h of ["", ";domain=.sheshbesh31.com"]) document.cookie = n + "=;path=/;max-age=0" + h; } };
    const open = () => { close(); back = document.activeElement; const w = el("div"), b = el("section"), ic = el("div", "ic"), two = el("div", "two"); w.id = "gaWrap"; b.id = "gaBar"; b.tabIndex = -1;
      b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); b.setAttribute("aria-label", L[4]);
      ic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>'; // cookie: Lucide 0.544.0 (ISC)
      for (const [v, t] of [["granted", L[1]], ["denied", L[2]]]) { const k = el("button", "", t); k.type = "button"; k.dataset.v = v; k.addEventListener("click", () => set(v)); two.append(k); }
      b.append(ic, el("h2", "", L[4]), el("p", "", L[0]), el("p", "pick", L[5]), two); w.append(b); document.body.append(w); document.documentElement.style.overflow = "hidden"; b.focus();
      const ks = [...two.children]; w.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Escape" && choice) return close(); // Tab stays inside
        if (e.key === "Tab") { e.preventDefault(); const i = ks.indexOf(document.activeElement); ks[i < 0 ? (e.shiftKey ? 1 : 0) : 1 - i].focus(); } }); };
    for (const x of document.querySelectorAll(".stat")) if (/Google Analytics/.test(x.textContent)) { const k = el("button", "gaChange", L[3]); k.type = "button";
      k.addEventListener("click", () => { const c = document.getElementById("dClose"); if (c && !document.getElementById("drawer").hidden) c.click(); open(); }); x.append(" ", k); }
    if (!choice) open();
  }
  const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.append(s);
})();
