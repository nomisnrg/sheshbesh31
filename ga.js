// Visits to sheshbesh31.com, with Google Analytics (GA4). Built by tools/build_site.py from site/ga.js; the ID is in site/analytics.json.
// ?me=1 marks this browser as the owner's (?me=0 clears it), ?f=1 as a friend's; the mark stays in this browser (ts31who).
// The app sends usage events through ts31ev (results, turns, time, buttons, errors; web/app.src.html): no moves, no dice, no user ID. Ads off everywhere; no analytics cookies in the EEA, the UK and Switzerland, unless
// accepted on the consent bar (shown there only, by the time zone; the choice is in ts31ga and can be changed from the line about Analytics).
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
  const TX = null, zone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } })();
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
  if (ask) { // small, at the bottom; in the app it belongs to the opening screen, so it is never over the board
    const L = TX[document.documentElement.lang] || TX.en, home = document.getElementById("home"), host = home || document.body;
    const css = document.createElement("style"); css.textContent = "#gaBar{position:fixed;inset-inline:0;bottom:0;z-index:15;margin:auto;max-width:560px;box-sizing:border-box;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));background:var(--surface);color:var(--ink);border:1px solid var(--line);border-bottom:0;border-radius:14px 14px 0 0;box-shadow:0 -4px 18px rgba(0,0,0,.18);font:14px/1.45 Assistant,Rubik,Arial,sans-serif;text-align:start}#gaBar p{margin:0 0 10px}#gaBar div{display:grid;grid-template-columns:1fr 1fr;gap:10px}#gaBar button{font:600 15px/1.2 Assistant,Rubik,Arial,sans-serif;min-height:42px;padding:8px;border-radius:10px;border:1.5px solid var(--accent);background:var(--surface);color:var(--accent);cursor:pointer}#gaBar button:focus-visible{outline:3px solid var(--hl);outline-offset:2px}.gaChange{font:inherit;color:inherit;background:none;border:0;padding:4px 0;min-height:0;text-decoration:underline;cursor:pointer}";
    document.head.append(css);
    const close = () => { const b = document.getElementById("gaBar"); if (b) b.remove(); host.style.paddingBottom = ""; };
    const set = v => { try { localStorage.setItem("ts31ga", v); } catch (e) {} gtag("consent", "update", {analytics_storage: v}); close();
      if (v === "denied") for (const x of document.cookie.split(";")) { const n = x.split("=")[0].trim(); if (/^_ga/.test(n)) for (const h of ["", ";domain=.sheshbesh31.com"]) document.cookie = n + "=;path=/;max-age=0" + h; } };
    const open = () => { close(); const b = document.createElement("section"); b.id = "gaBar"; b.setAttribute("aria-label", "Google Analytics"); const p = document.createElement("p"); p.textContent = L[0]; const d = document.createElement("div");
      for (const [v, t] of [["granted", L[1]], ["denied", L[2]]]) { const k = document.createElement("button"); k.type = "button"; k.dataset.v = v; k.textContent = t; k.addEventListener("click", () => set(v)); d.append(k); }
      b.append(p, d); (home && home.hidden ? document.body : host).append(b); if (!home || !home.hidden) host.style.paddingBottom = b.offsetHeight + 12 + "px"; };
    for (const x of document.querySelectorAll(".stat:not(#game *)")) if (/Google Analytics/.test(x.textContent)) { const k = document.createElement("button"); k.type = "button"; k.className = "gaChange"; k.textContent = L[3];
      k.addEventListener("click", () => { const c = document.getElementById("dClose"); if (c && !document.getElementById("drawer").hidden) c.click(); open(); }); x.append(" ", k); }
    if (!choice) open();
  }
  const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID; document.head.append(s);
})();
