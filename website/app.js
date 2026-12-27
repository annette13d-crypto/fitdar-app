(() => {
  const { MODES: a, BRAND: s, CATS: n, CITIES: e, LANGS: i, AMEN: l, seed: c } = window.YM,
    o = document.getElementById("app"),
    d = {
      edit: "M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4",
      image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9.5a1.5 1.5 0 1 0 0 .01",
      send: "M21 3 3 11l7 3 3 7 8-18zM10 14 21 3",
      dumbbell: "M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12",
      kettle: "M9 7a3 3 0 0 1 6 0M8 9h8l2 9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2l2-9z",
      whistle: "M4 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M13 10h8v4h-7M9 8V4",
      lotus: "M12 20c-4 0-8-2-9-6 3 0 6 1 9 6zm0 0c4 0 8-2 9-6-3 0-6 1-9 6zm0 0c-2-3-2-8 0-12 2 4 2 9 0 12z",
      ring: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16zM2 12h3M19 12h3",
      glove: "M7 10V7a4 4 0 0 1 8 0h1a3 3 0 0 1 3 3v3a6 6 0 0 1-6 6h-3a3 3 0 0 1-3-3v-6zM7 13h7",
      swim: "M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M7 14l3-6 4 3M17 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
      wave: "M2 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 20c3 0 3-3 6-3s3 3 6 3 3-3 6-3M15 4c-4 1-6 4-6 8",
      run: "M15 5a1.5 1.5 0 1 0 0-.01M7 21l3-6 3 2 1 4M10 15l1-5 4 2 3-1M11 10l-3 1-2 3",
      music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
      racket: "M14 3a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM9.8 13.2L3 20M18 20a1.5 1.5 0 1 0 0-.01",
      search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
      pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
      user: "M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM4 21a8 8 0 0 1 16 0",
      mail: "M3 5h18v14H3zM3 6l9 7 9-7",
      users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM1 21a8 8 0 0 1 16 0M17 3a4 4 0 0 1 0 8M23 21a8 8 0 0 0-5-7.4",
      check: "M5 12l5 5L20 7",
      x: "M6 6l12 12M18 6L6 18",
      chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
      wallet: "M3 7h16v13H3zM3 7l12-4v4M15 13h4",
      qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",
      globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
      bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
      eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
      map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
      grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
      next: "M19 12H5M11 6l-6 6 6 6",
      back: "M5 12h14M13 6l6 6-6 6",
      gift: "M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S9 3 7 5s5 3 5 3zm0 0s3-5 5-3-5 3-5 3z",
      shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
      menu: "M4 7h16M4 12h16M4 17h16",
      down: "M6 9l6 6 6-6",
      star: "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z",
      store: "M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M9 20v-6h6v6",
      mobile: "M7 2h10v20H7zM11 18h2",
      sort: "M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4",
      handshake: "M2 12l5-5 4 2 3-2 5 5-7 7-3-3M7 13l3 3M10 10l4 4",
      apple:
        "M16 3c0 2-1.5 3.5-3 3.5C13 4.5 14.5 3 16 3zM12 8c-1-1-2.5-1-3.5-1C6 7 4 9 4 12.5S6.5 21 8.5 21c1.5 0 2-1 3.5-1s2 1 3.5 1c1.5 0 3-2 4-4.5-2-1-2.5-3-2.5-4.5 0-2 1-3 2-3.5C18 8 16.5 7 15 7c-1 0-2 .5-3 1z",
      play: "M5 3l15 9-15 9z",
    },
    p = (a, s = "") => `<svg class="ico ${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d[a] || ""}"/></svg>`,
    r = `<svg class="ico f" viewBox="0 0 24 24" aria-hidden="true"><path d="${d.star}"/></svg>`,
    v = (a) => String(a ?? "").replace(/[&<>"']/g, (a) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[a]),
    m = (a) => "₪" + Math.round(a).toLocaleString("he-IL"),
    h = (a) =>
      String(a || "?")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((a) => a[0])
        .join(""),
    $ = (a) => n.find((s) => s.id === a) || n[0],
    b = (a) => e.find((s) => s.id === a) || e[0],
    u = (a) => {
      let s = 0;
      for (const t of String(a)) s = (31 * s + t.charCodeAt(0)) >>> 0;
      return s;
    },
    f = c(),
    g = (a) => f.reviews.filter((s) => s.bizId === a).sort((a, s) => s.createdAt - a.createdAt),
    y = (a) => {
      const s = g(a.id);
      return s.length ? { avg: s.reduce((a, s) => a + s.rating, 0) / s.length, n: s.length } : null;
    },
    M = (a) => {
      const s = (a.services || []).map((a) => +a.p).filter((a) => a > 0);
      return s.length ? Math.min(...s) : null;
    },
    w = (a) => {
      const s = b(a.city),
        t = u(a.id);
      return [s.lat + ((t % 100) - 50) / 1700, s.lng + ((t >> 7) % 100) / 2200];
    },
    x = (a, s) => {
      const t = b(s),
        [n, e] = w(a),
        i = 94 * (e - t.lng),
        l = 111 * (n - t.lat);
      return Math.sqrt(i * i + l * l);
    };
  function k(a, s = 0) {
    const t = $(a.cat),
      n = u(a.id) + 97 * s,
      e = 250 + (n % 90),
      i = 50 + (n % 70),
      l = 6 + (n % 3);
    return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"> <rect width="400" height="250" fill="${t.color}"/> <circle cx="${70 + (n % 60)}" cy="${200 - (n % 40)}" r="${90 + (n % 30)}" fill="#fff" opacity=".1"/> <g transform="translate(${e - 12 * l} ${i}) scale(${l})" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${d[t.icon]}"/></g></svg>`;
  }
  const z = (a) => "string" == typeof a && (a.startsWith("/_blob/") || /^[\w-]+\.(jpg|png|svg)$/.test(a)),
    j = (a, s = 0) => (a.photos && z(a.photos[s]) ? `<img src="${v(a.photos[s])}" alt="${v(a.name)}">` : k(a, s)),
    S = {
      cat: "",
      city: "",
      mode: "",
      langs: [],
      women: !1,
      kids: !1,
      sort: "rec",
      view: "grid",
      mapOn: "",
      sent: !1,
      ptype: "",
      pcity: "",
      tab: "me",
      xt: "all",
      zoom: 0,
      mobMap: !1,
      showF: !1,
    };
  function E(a, s, t, n, e, i, l = "") {
    const c = t.find((a) => a.v === n);
    return `<div class="dd ${l}" data-dd="${a}"> <button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="${v(s)}"> ${i ? `<span class="dd-ic">${p(i)}</span>` : ""}<span class="dd-l"><small>${v(s)}</small><b>${v(c ? c.t : e)}</b></span>${p("down", "dd-ch")}</button> <ul class="dd-list" role="listbox" tabindex="-1">${t.map((a) => `<li role="option" tabindex="-1" data-v="${v(a.v)}" aria-selected="${a.v === n}" ${a.off ? 'aria-disabled="true"' : ""}>${a.icon ? `<span class="oi" style="background:${a.color || "var(--soft)"}">${p(a.icon)}</span>` : ""}<span class="ot">${v(a.t)}${a.note && !/^\d+$/.test(a.note) ? `<small class="sub">${v(a.note)}</small>` : ""}</span>${a.note && /^\d+$/.test(a.note) ? `<em>${v(a.note)}</em>` : ""}${a.v === n ? p("check", "ok") : ""}</li>`).join("")}</ul></div>`;
  }
  const LANG = window.FitdarLang;
  const L = [
      { v: "he", t: "עברית" },
      { v: "ar", t: "العربية" },
      { v: "en", t: "English" },
      { v: "ru", t: "Русский" },
      ],
    q = {
      lang: (a) => {
        (LANG.set(a), na());
      },
      hcat: (a) => {
        S.cat = a;
      },
      hcity: (a) => {
        S.city = a;
      },
      ecat: (a) => {
        ((S.cat = a), location.hash.startsWith("#cat-") ? (location.hash = "explore") : na());
      },
      ecity: (a) => {
        ((S.city = a),
          (S.zoom = 0),
          (S.mapOn = ""),
          a && "rec" === S.sort && (S.sort = "dist"),
          a || "dist" !== S.sort || (S.sort = "rec"),
          na());
      },
      sort: (a) => {
        ((S.sort = a), na());
      },
      ptype: (a) => {
        S.ptype = a;
      },
      pcity: (a) => {
        S.pcity = a;
      },
    },
    A = (a) => `<a class="logo" href="#home" aria-label="${s.latin}"><img src="logo.svg" alt="${s.latin}" width="130" height="34"></a>`,
    H = (a) =>
      `<div class="badges-w"><div class="badges" aria-hidden="true"><span class="badge ${a ? "dark" : ""}">${p("apple", "f")}<span><small>להורדה מה-</small>App Store</span></span><span class="badge ${a ? "dark" : ""}">${p("play", "f")}<span><small>להורדה מ-</small>Google Play</span></span></div><span class="soon-tag">בקרוב ב-App Store וב-Google Play</span></div>`,
    C = (a) =>
      `<div class="ps-tab">${["search", "map", "qr", "users"].map((s, t) => `<span class="${t === a ? "on" : ""}">${p(s)}</span>`).join("")}</div>`,
    /* the phone mock-ups: names and places come from lang.js, so that they fit the language */
    O = {
      search: () => {
        const t = LANG.mock,
          a = [f.biz[0], f.biz[2], f.biz[8]];
        return `<div class="ps-top"><small>${t.hi}</small><b>${t.where}</b></div> <div class="ps-search">${p("search")}<span>${t.hint}</span></div> <div class="ps-cats">${["gym", "yoga", "surf", "crossfit"]
          .map((a) => {
            const s = $(a);
            return `<span><i style="background:${s.color}">${p(s.icon)}</i>${s.one}</span>`;
          })
          .join("")}</div> <div class="ps-h">${t.near}</div> ${a
          .map((a, i) => {
            const s = y(a),
              n = M(a);
            return `<div class="ps-row"><span class="th">${k(a)}</span><div><b>${t.places[i]}</b><small><span>${b(a.city).he}</span>${s ? ` · ${s.avg.toFixed(1)}★` : ""}</small></div>${n ? `<em>${m(n)}</em>` : ""}</div>`;
          })
          .join("")} ${C(0)}`;
      },
      book: () => {
        const t = LANG.mock,
          a = f.biz[2];
        return `<div class="ps-cover">${k(a)}</div><div class="ps-pad"><b class="ps-name">${t.places[1]}</b><small><span>${$(a.cat).one}</span> · <span>${b(a.city).he}</span></small> <div class="ps-card"><small>${t.pick}</small><div class="ps-slots">${["08:00", "18:30", "19:00"].map((h, i) => `<span${i === 1 ? ' class="on"' : ""}><i>${t.slots[i]}</i>${h}</span>`).join("")}</div></div> <div class="ps-btn">${t.book} · ${m(60)}</div><div class="ps-code">${p("qr")}<span><small>${t.code}</small><b>FD-4821</b></span></div></div>`;
      },
      biz: () => {
        const t = LANG.mock;
        return `<div class="ps-top"><small>${t.am}</small><b>${t.studio}</b></div> <div class="ps-kpi"><div><b>14</b><small>${t.asks}</small></div><div><b>6</b><small>${t.joined}</small></div></div> <div class="ps-h">${t.last}</div> ${t.leads
          .map(([a, s, n]) => `<div class="ps-row"><span class="av">${a[0]}</span><div><b>${a}</b><small>${t.via}</small></div><em class="st-${n}">${s}</em></div>`)
          .join("")} ${C(3)}`;
      },
      wallet: () => {
        const t = LANG.mock;
        return `<div class="ps-top"><small>${t.hi}</small><b>${t.wallet}</b></div> <div class="ps-wallet"><small>${t.credit}</small><b>${m(80)}</b><em>${t.any}</em></div> <div class="ps-card row"><small>${t.next}</small><b>${t.class}</b></div> <div class="ps-streak">${p("check")}<span>${t.streak}</span></div> <div class="ps-card row"><small>${t.again}</small><span class="ps-chipbtn">${t.at}</span></div> <div class="ps-ref">${p("users")}<span>${t.ref}</span></div> ${C(3)}`;
      },
      pt: () => {
        const t = LANG.mock;
        return `<div class="ps-prof"><span class="av">${t.coach[0]}</span><b>${t.coach}</b><small>${t.job}</small></div> <div class="ps-kpi three"><div><b>8</b><small>${t.years}</small></div><div><b>4.9</b><small>${t.stars}</small></div><div><b>3</b><small>${t.certs}</small></div></div> <div class="ps-chips">${t.modes.map((a) => `<span>${a}</span>`).join("")}</div> <div class="ps-card row"><small>${t.intro}</small><b>${m(30)}</b></div> <div class="ps-card row"><small>${t.solo}</small><b>${m(180)}</b></div> <div class="ps-btn">${t.ask}</div>`;
      },
    },
    B = (a, s = "") => `<div class="phone ${s}" data-scr="${a}" aria-hidden="true"><span class="notch"></span><div class="scr">${O[a]()}</div></div>`,
    F = (a, s = ["hcat", "hcity"], t = !0) =>
      `<form class="searchbar ${a ? "light" : ""}" data-form="search"> ${E(
        s[0],
        "מה בא לך?",
        [
          { v: "", t: "כל סוגי האימון", icon: "grid", color: "#14161B" },
          ...n.map((a) => ({ v: a.id, t: a.he, icon: a.icon, color: a.color })),
        ],
        S.cat,
        "כל סוגי האימון",
        "dumbbell",
      )} ${E(
        s[1],
        "איפה?",
        [{ v: "", t: "בכל הארץ", icon: "globe", color: "#14161B" }, ...e.map((a) => ({ v: a.id, t: a.he }))],
        S.city,
        "בכל הארץ",
        "pin",
      )} ${t ? `<button class="btn" type="submit">${p("search")} חיפוש</button>` : ""}</form>`,
    D = () =>
      `<section class="sec slate"><div class="wrap"> <div class="sl-head"><div><span class="eyebrow">השותפים שלכם לשיווק</span><h2><span>אתם מרימים אנשים.</span> <span>אנחנו מרימים אתכם.</span></h2></div> <p>אנשים רוצים להתאמן, אבל לא תמיד יודעים מה יש ליד הבית. ${s.name} שמה את העסק שלך מול כל מי שמחפש, משווקת אותו בשבילך ועוזרת לך לגדול. אין לך מה להפסיד, רק מה להרוויח.</p></div> <div class="nums words"> <div><b>חשיפה</b><h4>מול מי שכבר מחפש</h4><p>העסק שלך מופיע לכל מי שמחפש אימון באזור, עם תמונות, מחירים וביקורות.</p></div> <div><b>צמיחה</b><h4>מתאמנים חדשים, עסק גדל</h4><p>אנחנו משווקים, את/ה מאמן/ת. כל מתאמן חדש הוא עוד צעד בהרחבת העסק.</p></div> <div><b>אפס סיכון</b><h4>משלמים רק על הצלחה</h4><p>בלי מנוי ובלי תקציב פרסום. 3 החודשים הראשונים בלי עמלה, וגם אחריהם משלמים רק על מתאמן שהגיע דרכנו.</p></div> </div>\n</div></section>`,
    I = [
      {
        v: "me",
        t: "למתאמנים",
        h: ["כל האימונים.", "בכיס אחד."],
        li: [
          "מוצאים חדר כושר, סטודיו או מאמן ליד הבית",
          "רואים מחיר ברור לפני שמזמינים",
          "צוברים קרדיט על כל אימון ומממשים אצל כל שותף",
          "משלמים באפליקציה, כל ההזמנות במקום אחד",
          "חבר מביא חבר: קרדיט לשניכם",
          "ביקורות מאומתות, ביטול חינם עד 8 שעות לפני",
        ],
        screen: "wallet",
        cta: () => H(!0),
      },
      {
        v: "biz",
        t: "לחדרי כושר וסטודיו",
        h: ["מתאמנים חדשים.", "בלי תקציב פרסום."],
        li: [
          "פרופיל עסק עם תמונות, מחירים ומאמנים",
          "רואים כל פנייה: מי קבע, מי הגיע ומי נרשם",
          "3 החודשים הראשונים בלי עמלה: כל התשלום אצלכם",
          "שותפים מאומתים מופיעים ראשונים בחיפוש",
          "מוגנים מביטולים ברגע האחרון",
        ],
        screen: "biz",
        cta: () => '<a class="btn" href="#apply">הגישו את העסק שלכם</a>',
      },
      {
        v: "pt",
        t: "למאמנים אישיים",
        h: ["הפרופיל שלך.", "המתאמנים החדשים שלך."],
        li: ["תעודות, ניסיון ומחירים במקום אחד", "מאמנים בסטודיו, בחוץ או אונליין", "מתאמנים חדשים מוצאים אותך לבד"],
        screen: "pt",
        cta: () => '<a class="btn" href="#apply">הגישו את העסק שלכם</a>',
      },
    ],
    P = () =>
      `<section class="sec"><div class="wrap"><div class="cta-card"> <div><h2>מתחילים עם ${s.name}</h2><p>מתאמנים, חדרי כושר, סטודיו או מאמנים: בחרו את הדרך שלכם.</p> <div class="hero-cta"><button class="btn white" data-act="app">הרשמה מוקדמת למתאמנים</button><a class="btn outline-w" href="#partners">יש לי עסק</a></div></div> <div class="cta-art">${B("book", "sm")}</div>\n</div></div></section>`,
    T = [
      { v: "all", t: "הכול", icon: "grid", f: () => !0 },
      { v: "pt", t: "מאמנים אישיים", icon: "whistle", f: (a) => "pt" === a.cat },
      { v: "place", t: "חדרי כושר וסטודיו", icon: "store", f: (a) => "pt" !== a.cat },
      { v: "online", t: "אונליין", icon: "mobile", f: (a) => (a.modes || []).includes("online") },
    ];
  /* The search is a preview until there are businesses in it: `inert` keeps it out of reach of taps and the keyboard. */
  const PREVIEW = ["gym", "yoga", "racket", "pt", "swim", "combat"];
  function N() {
    return `<section class="xhead soon-head"><div class="wrap"><span class="soon-tag big">בקרוב</span> <h1>חיפוש מקום להתאמן מגיע בקרוב</h1> <p>אנחנו מצרפים עכשיו חדרי כושר, סטודיו ומאמנים בכל הארץ. כאן תוכלו לחפש, להשוות ולבחור. בינתיים, זו הצצה איך זה ייראה.</p> <div class="hero-cta"><button class="btn" data-act="app">עדכנו אותי כשזה עולה</button><a class="btn outline" href="#partners">יש לי עסק</a></div></div></section> <div class="preview" inert aria-hidden="true"> <div class="wrap">${F(!0, ["ecat", "ecity"], !1)}</div> <div class="xsplit"> <div class="xlist"><div class="grid">${PREVIEW.map(
      (a) => {
        const s = $(a);
        return `<div class="bcard ghost"><div class="cv" style="background:${s.color}">${p(s.icon)}<span class="soon-tag">בקרוב</span></div><div class="bd"><b style="color:${s.color}">${s.one}</b><i></i><i class="short"></i></div></div>`;
      },
    ).join(
      "",
    )}</div></div> <div class="xmap"><div class="mapc" id="mapc">${X()} ${e.map((a) => `<span class="mlab" data-x="${R(a.lng)}" data-y="${K(a.lat)}">${a.he}</span>`).join("")} ${PREVIEW.map(
      (a, s) => {
        const t = e[s % e.length];
        return `<span class="mpin" data-x="${R(t.lng)}" data-y="${K(t.lat)}"><span class="pa" style="background:${$(a).color}">${p($(a).icon)}</span></span>`;
      },
    ).join("")}</div></div> </div> </div> <div class="wrap soon-stores">${H(!0)}</div>`;
  }
  const G = { L0: 33, L1: 36, A0: 29, A1: 33.6, W: 1e3 };
  ((G.kx = G.W / (G.L1 - G.L0)), (G.ky = G.kx / 0.85), (G.H = (G.A1 - G.A0) * G.ky));
  const R = (a) => (a - G.L0) * G.kx,
    K = (a) => (G.A1 - a) * G.ky,
    _ = (a) => a.map(([a, s]) => R(s).toFixed(1) + "," + K(a).toFixed(1)).join(" "),
    U = [
      [33.09, 35.1],
      [33.08, 35.5],
      [33.28, 35.57],
      [33.33, 35.82],
      [32.7, 35.9],
      [32.7, 35.57],
      [32.4, 35.55],
      [31.8, 35.55],
      [31.5, 35.45],
      [31.1, 35.4],
      [30.5, 35.15],
      [29.55, 34.97],
      [29.5, 34.9],
      [30.4, 34.5],
      [31.22, 34.27],
      [31.32, 34.22],
      [31.6, 34.5],
      [32.08, 34.76],
      [32.5, 34.88],
      [32.8, 34.96],
      [32.83, 35.02],
      [32.92, 35.07],
      [33.09, 35.1],
    ],
    Y = [
      [34.6, 35.3],
      [33.7, 35.17],
      [33.09, 35.1],
      [32.92, 35.07],
      [32.83, 35.02],
      [32.8, 34.96],
      [32.5, 34.88],
      [32.08, 34.76],
      [31.6, 34.5],
      [31.32, 34.22],
      [31.15, 33.9],
      [31.05, 33.4],
      [31.15, 32.9],
      [31.2, 31.5],
      [34.6, 31.5],
    ],
    J = [
      [29.56, 34.96],
      [29.52, 34.93],
      [29.2, 34.82],
      [28.9, 34.72],
      [28.9, 34.95],
      [29.3, 35],
      [29.53, 35],
    ],
    Q = [
      [
        [32.89, 35.6],
        [32.85, 35.65],
        [32.77, 35.64],
        [32.71, 35.59],
        [32.76, 35.53],
        [32.84, 35.54],
      ],
      [
        [31.77, 35.5],
        [31.7, 35.58],
        [31.4, 35.56],
        [31.2, 35.5],
        [31.05, 35.42],
        [31.2, 35.38],
        [31.5, 35.42],
      ],
    ],
    X = () =>
      `<svg class="mbase" viewBox="0 0 ${G.W} ${G.H.toFixed(0)}" preserveAspectRatio="none" aria-hidden="true"> <rect x="-2000" y="-2000" width="${G.W + 4e3}" height="${G.H + 4e3}" class="nb"/> <polygon class="sea" points="${_(Y)}"/><polygon class="sea" points="${_(J)}"/> <polygon class="land" points="${_(U)}"/>${Q.map((a) => `<polygon class="sea" points="${_(a)}"/>`).join("")}</svg>`,
    Z = (a) =>
      S.city || (S.zoom || 0) > 0
        ? []
        : Object.values(
            a.reduce(
              (a, s) => (
                (a[s.city] = a[s.city] || {
                  city: s.city,
                  items: [],
                }).items.push(s),
                a
              ),
              {},
            ),
          ).filter((a) => a.items.length >= 3);
  function aa() {
    const a = document.getElementById("mapc");
    if (!a) return;
    const s = a.clientWidth,
      t = a.clientHeight;
    if (!s || !t) return;
    const n = [...a.querySelectorAll(".mpin")],
      e = n.map((a) => [+a.dataset.x, +a.dataset.y]),
      i = G.kx / 94;
    let l, c, o, d;
    if (S.city) {
      const a = b(S.city),
        s = R(a.lng),
        t = K(a.lat),
        n = 18 * i;
      ((l = s - n), (c = s + n), (o = t - n), (d = t + n));
    } else
      e.length
        ? ((l = Math.min(...e.map((a) => a[0]))),
          (c = Math.max(...e.map((a) => a[0]))),
          (o = Math.min(...e.map((a) => a[1]))),
          (d = Math.max(...e.map((a) => a[1]))))
        : ((l = R(34.2)), (c = R(35.9)), (o = K(33.3)), (d = K(29.5)));
    let p = (l + c) / 2,
      r = (o + d) / 2,
      v = 1.25 * Math.max(c - l, 20 * i),
      m = 1.35 * Math.max(d - o, 20 * i);
    v / m > s / t ? (m = (v * t) / s) : (v = (m * s) / t);
    const h = Math.pow(2, S.zoom || 0);
    if (((v /= h), (m /= h), S.mapOn && h > 1)) {
      const a = n.find((a) => a.dataset.id === S.mapOn);
      a && ((p = +a.dataset.x), (r = +a.dataset.y));
    }
    const $ = p - v / 2,
      u = r - m / 2,
      f = s / v,
      g = a.querySelector(".mbase");
    (g.setAttribute("viewBox", `${$} ${u} ${v} ${m}`), (g.style.width = s + "px"), (g.style.height = t + "px"));
    const y = (a) => {
      const n = (+a.dataset.x - $) * f,
        e = (+a.dataset.y - u) * f;
      ((a.style.left = n + "px"), (a.style.top = e + "px"));
      const i = n > -20 && n < s + 20 && e > -20 && e < t + 20;
      return ((a.hidden = !i), i);
    };
    let M = 0;
    n.forEach((a) => {
      y(a) && (M += +(a.dataset.n || 1));
    });
    const w = [];
    (n
      .filter((a) => !a.hidden)
      .sort((a, s) => parseFloat(a.style.top) - parseFloat(s.style.top))
      .forEach((a) => {
        const s = parseFloat(a.style.left),
          t = parseFloat(a.style.top),
          n = a.offsetWidth + 4,
          e = a.offsetHeight + 4,
          i = [
            [0, 0],
            [0, e],
            [0, -e],
            [0.7 * n, 0],
            [0.7 * -n, 0],
            [0.7 * n, e],
            [0.7 * -n, e],
            [0.7 * n, -e],
            [0.7 * -n, -e],
            [0, 2 * e],
            [0, -2 * e],
            [1.4 * n, 0],
            [1.4 * -n, 0],
          ].find(
            ([a, i]) => !((a, s) => w.some((t) => Math.abs(t.x - a) < (t.w + n) / 2 && Math.abs(t.y - s) < (t.h + e) / 2))(s + a, t + i),
          ) || [0, 0];
        ((a.style.left = s + i[0] + "px"), (a.style.top = t + i[1] + "px"), w.push({ x: s + i[0], y: t + i[1], w: n, h: e }));
      }),
      a.querySelectorAll(".mlab").forEach(y));
    const x = document.getElementById("mcount");
    x && (x.textContent = M);
    const k = a.querySelector(".mpop");
    if (k) {
      const a = n.find((a) => a.dataset.id === k.dataset.for);
      if (a && !a.hidden) {
        const n = Math.min(Math.max(parseFloat(a.style.left), 150), s - 150),
          e = parseFloat(a.style.top);
        ((k.style.left = n + "px"), (k.style.top = (e > t / 2 ? e - 12 : e + 30) + "px"), k.classList.toggle("up", e > t / 2));
      }
    }
  }
  /* The terms and the privacy policy: the same text as in the app, prototype/legal.js, in the language of the site. */
  const LAW = {
    terms: [["למתאמנים", "للمتدربين", "Для клиентов", "For trainees"], ["תנאי השימוש", "شروط الاستخدام", "Условия использования", "Terms of use"]],
    "partner-terms": [["לשותפים", "للشركاء", "Партнёрам", "For partners"], ["תנאי השותפים", "شروط الشركاء", "Условия для партнёров", "Partner terms"]],
    privacy: [["פרטיות", "الخصوصية", "Данные", "Privacy"], ["מדיניות הפרטיות", "سياسة الخصوصية", "Политика конфиденциальности", "Privacy policy"]],
  };
  const DRAFT = ["טיוטה לבדיקת עורך דין.", "مسودة لمراجعة محامٍ.", "Черновик, будет проверен юристом.", "A draft, to be reviewed by a lawyer."];
  const CANCEL = [
    ["מה קרה|כמה משלמים", "ماذا حدث|كم تدفعون", "Что произошло|Сколько платить", "What happened|What you pay"],
    ["ביטול 8 שעות או יותר לפני האימון|כלום, החזר מלא", "إلغاء قبل 8 ساعات أو أكثر من التدريب|لا شيء، استرداد كامل", "Отмена за 8 часов до тренировки или раньше|Ничего, полный возврат", "Cancelled 8 hours or more before|Nothing, full refund"],
    ["הזמנה פחות מ-8 שעות לפני האימון, וביטול תוך 30 דקות ממנה|כלום, החזר מלא", "حجز قبل أقل من 8 ساعات من التدريب، وإلغاء خلال 30 دقيقة منه|لا شيء، استرداد كامل", "Запись меньше чем за 8 часов и отмена в течение 30 минут после неё|Ничего, полный возврат", "Booked less than 8 hours before, and cancelled within 30 minutes|Nothing, full refund"],
    ["ביטול פחות מ-8 שעות לפני האימון|50% מהמחיר", "إلغاء قبل أقل من 8 ساعات من التدريب|50% من السعر", "Отмена меньше чем за 8 часов|50% цены", "Cancelled less than 8 hours before|50% of the price"],
    ["לא הגעתם ולא ביטלתם|100% מהמחיר", "لم تحضروا ولم تلغوا|100% من السعر", "Не пришли и не отменили|100% цены", "Didn't come and didn't cancel|100% of the price"],
    ["העסק ביטל|כלום, החזר מלא", "ألغت المصلحة|لا شيء، استرداد كامل", "Отменил партнёр|Ничего, полный возврат", "The business cancelled|Nothing, full refund"],
  ];
  const cancelTable = () => {
    const [h, ...rows] = CANCEL.map((a) => LANG.pick(a).split("|"));
    return `<div class="tbl-w"><table class="tbl tm-tbl"><thead><tr><th>${h[0]}</th><th>${h[1]}</th></tr></thead><tbody>${rows.map((a) => `<tr><td>${a[0]}</td><td><b>${a[1]}</b></td></tr>`).join("")}</tbody></table></div>`;
  };
  const DEL = [
    ["שם מלא", "الاسم الكامل", "Имя и фамилия", "Full name"],
    ["טלפון או מייל של החשבון", "هاتف أو بريد الحساب", "Телефон или email аккаунта", "The account's phone or email"],
    ["מתאמן/ת", "متدرب/ة", "Клиент", "Trainee"],
    ["שותף/עסק", "شريك/مصلحة", "Партнёр/бизнес", "Partner/business"],
    ["שליחת בקשת מחיקה", "إرسال طلب حذف", "Отправить запрос на удаление", "Send a deletion request"],
    ["הכפתור פותח מייל עם הבקשה מוכנה לשליחה. אפשר גם לכתוב ישירות ל-", "يفتح الزر بريدًا فيه الطلب جاهز للإرسال. يمكن أيضًا الكتابة مباشرة إلى ", "Кнопка откроет письмо с готовым запросом. Можно написать и напрямую: ", "The button opens an email with your request ready to send. You can also write straight to "],
  ];
  const deleteForm = () => {
    const t = DEL.map(LANG.pick),
      n = S.pdKind || "me";
    return `<form class="form pd" data-form="privDel" id="privacy-delete" novalidate><div class="chips">${[["me", t[2]], ["biz", t[3]]].map(([a, s]) => `<button type="button" class="chip ${n === a ? "on" : ""}" aria-pressed="${n === a}" data-act="pdKind" data-v="${a}">${s}</button>`).join("")}</div><label>${t[0]}<input name="pd_name" autocomplete="name" maxlength="80"></label><label>${t[1]}<input name="pd_contact" maxlength="120"></label> <p class="err" id="pd-err" role="alert"></p> <button class="btn" type="submit">${t[4]}</button> <p class="note">${t[5]}<a class="link" href="mailto:${Ma}"><span dir="ltr">${Ma}</span></a></p></form>`;
  };
  function law(kind) {
    const [tag, title] = LAW[kind].map(LANG.pick);
    let n = 0;
    /* a blank line of the text starts a section with "# ", bullets start with "- " */
    const [lead, ...parts] = LEGAL[kind][LANG.ui].split(/^# /m);
    const lines = (a) =>
      a
        .trim()
        .split("\n")
        .map((a) => (a === "@cancel" ? cancelTable() : a === "@who" ? `<p class="note">${LEGAL_WHO[LANG.ui]}</p>` : a.startsWith("- ") ? `<li>${a.slice(2)}</li>` : `<p>${a}</p>`))
        .join("")
        .replace(/(<li>.*?<\/li>)(?!<li>)/g, "$1</ul>")
        .replace(/(^|<\/p>|<\/div>|<\/ul>)(<li>)/g, "$1<ul>$2")
        .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    return `<section class="sec" data-own><div class="wrap terms"> <span class="eyebrow">${tag}</span><h1>${title}</h1> <p class="draft">${p("shield")} ${LANG.pick(DRAFT)}</p> ${lines(lead)} ${parts
      .map((a) => {
        const [h, ...rest] = a.split("\n");
        return `<section class="tm-sec"><h2><span>${++n}</span>${h}</h2>${lines(rest.join("\n"))}</section>`;
      })
      .join("")} ${"privacy" === kind ? deleteForm() : ""} </div></section>`;
  }
  function ta() {
    const c = (location.hash || "#home").slice(1) || "home";
    let d,
      u = null;
    ("explore" === c
      ? (d = N())
      : c.startsWith("cat-")
        ? ((S.cat = c.slice(4)), (d = N()))
        : c.startsWith("biz-")
          ? (d = N())
          : "about" === c
            ? (d = `<section class="hero about-hero"><div class="wrap"> <div class="h-txt"><span class="eyebrow">אודות</span><h1><span>נולדנו מחיפוש</span> <span>של שישה חודשים.</span></h1> <p class="lead">${s.name} נולדה כי מצאתי את המאמן שלי במקרה, באינסטגרם, אחרי חצי שנה של חיפושים. אף אחד לא צריך לחפש כל כך הרבה זמן.</p></div> <div class="ab-photos"><img src="founder-run.avif" alt="אנט בריצת שטח" loading="lazy"><img src="founder-bike.avif" alt="אנט רוכבת בתחרות טריאתלון" loading="lazy"></div> </div></section> <section class="sec white"><div class="wrap split"> <div><span class="eyebrow">המייסדת</span><h2><span>נעים להכיר,</span> <span>אני אנט.</span></h2></div> <div class="items story"> <p>אני המייסדת של ${s.name}. ביום-יום אני אסטרטגית שיווק, ובונה לעסקים פתרונות דיגיטליים כמו חנויות אונליין ומערכות לניהול מלאי. אני יודעת כמה קשה לעסק קטן להגיע ללקוחות הנכונים.</p> <p>מחוץ לעבודה אני על האופניים, בריצה או במים. אני מתחרה בטריאתלון ובריצות, כמו Galil 100 ו-Banana Run בחוף הכרמל.</p> <p>כשרציתי מאמן טוב, לקח לי שישה חודשים למצוא אותו, ובסוף זה קרה דרך אינסטגרם. זה הפריע לי מאוד: יש בארץ מאמנים מעולים, חדרי כושר וסטודיו, ואנשים פשוט לא יודעים שהם שם. אז החלטתי לבנות את הפתרון.</p> </div></div></section> <section class="sec motto-sec"><div class="wrap"> <span class="eyebrow">המוטו שלנו</span> <p class="motto-big">Rise &amp; Raise</p> <h2><span>אתם מרימים אנשים.</span> <span>אנחנו מרימים אתכם.</span></h2> <p class="motto-txt">זו האמונה שלנו: כשמאמנים, חדרי כושר וסטודיו גדלים, יותר אנשים זזים. אנחנו לא עוד פלטפורמה. אנחנו השותפים שלכם לשיווק, ועולים ביחד.</p> </div></section> ${P()}`)
            : LAW[c] || "privacy-delete" === c
              ? ((d = law("privacy-delete" === c ? "privacy" : c)), "privacy-delete" === c && (u = c))
              : "faq" === c || c.startsWith("faq-")
                ? ((d = window.FitdarFaq.page(Ma)), "faq" !== c && (u = c))
                  : "signup" === c
                    ? (d = window.FitdarSignup.section(Ma))
                    : "apply" === c
                      ? (d = window.FitdarJoin.page())
                      : "partners" === c || c.startsWith("partners-")
                        ? ((d = `<section class="hero"><div class="wrap"> <div class="h-txt"><span class="eyebrow">לחדרי כושר, סטודיו ומאמנים</span><h1><span>יותר מתאמנים חדשים.</span> <span>בלי לשלם על פרסום.</span></h1> <p class="lead">${s.name} מביאה אליך אנשים שכבר מחפשים בדיוק את מה שאת/ה מציע/ה, ליד הבית שלהם. ההצטרפות בחינם, ו-3 החודשים הראשונים בלי עמלה: כל התשלום מגיע אליך.</p> <div class="hero-cta"><a class="btn" href="#apply">מתחילים: הגישו את העסק שלכם</a><a class="btn outline" href="#partners-how">איך זה עובד</a></div><p class="p-in">כבר שותפים? <a href="/partners/?lang=${LANG.ui}">כניסה ללוח הבקרה</a></p></div> <div class="h-art">${B("pt", "back")}${B("biz", "front")}</div> </div></section> <section class="sec"><div class="wrap split"> <div><span class="eyebrow">למה להצטרף</span><h2><span>להיות במקום</span> <span>שבו מחפשים אותך.</span></h2></div> <div class="items"> <div class="it"><h3>חשיפה במקום אחד</h3><p>כל מי שמחפש אימון באזור שלך רואה אותך, עם תמונות, מחירים, מאמנים וביקורות.</p></div> <div class="it"><h3>בלי סיכון</h3><p>בלי דמי מנוי ובלי תקציב פרסום. 3 חודשים ראשונים בלי עמלה, ואחריהם משלמים רק על רכישה שנעשתה בפועל.</p></div> <div class="it"><h3>רואים הכול</h3><p>באפליקציה לעסקים: מי פנה, מי הגיע, מי נרשם וכמה שילמת.</p></div> </div></div></section> ${D()} <section class="sec white" id="partners-how"><div class="wrap"> <div class="sec-h"><div><span class="eyebrow">איך זה עובד</span><h2>ארבעה צעדים פשוטים</h2></div></div> <div class="steps"> <div class="step"><span class="n">1</span><h3>מגישים את העסק</h3><p>עונים על שאלות קצרות לפי מה שאתם מאמנים. הבדיקה אורכת כ-48 שעות עסקים, ואם משהו חסר חוזרים אליכם.</p></div> <div class="step"><span class="n">2</span><h3>מתאמנים מוצאים אותך</h3><p>הם קובעים ומשלמים מראש באפליקציה, ומקבלים קוד אישי.</p></div> <div class="step"><span class="n">3</span><h3>צ׳ק-אין עם הקוד</h3><p>המתאמן מציג את הקוד בכניסה, את/ה מאשר/ת, והתשלום משתחרר אליך.</p></div> <div class="step"><span class="n">4</span><h3>3 חודשים ראשונים: הכול שלך</h3><p>כל התשלום מגיע אליך, בלי עמלה. גם אחר כך משלמים רק על מי שהגיע דרכנו.</p></div> </div></div></section> <section class="sec"><div class="wrap"> <div class="sec-h center"><span class="eyebrow">מחיר</span><h2>3 חודשים ראשונים בלי עמלה</h2><p>משתמשים בהכול, מקבלים מתאמנים, וכל התשלום מגיע אליכם.</p></div> <div class="price1"> <div class="p1big"><b>₪0</b><span>ל-3 החודשים הראשונים. הספירה מתחילה רק כשהאפליקציה זמינה ב-App Store והעמוד שלכם מאושר ובאוויר.</span></div> <ul><li>${p("check")}אין מנוי, אין דמי הקמה ואין התחייבות</li><li>${p("check")}פרופיל מלא, אפליקציה לעסקים, צ׳ק-אין ודוחות, הכול כלול</li><li>${p("check")}אחרי 3 חודשים: עמלה רק על מתאמן שהגיע דרכנו. התנאים לפי סוג העסק, ונסכם אותם אתכם בכתב מראש</li><li>${p("check")}עמותות ומלכ״רים: בלי עמלה</li></ul> </div> </div></section> <section class="sec white" id="partners-faq"><div class="wrap" style="max-width:820px"> <div class="sec-h center"><span class="eyebrow">שאלות נפוצות</span><h2>מה שואלים אותנו</h2></div> <div data-own>${window.FitdarFaq.six("partner")}</div> <p class="faq-more"><a class="btn outline" href="#faq">לכל השאלות והתשובות</a></p> </div></section> ${window.FitdarJoin.section(Ma)}`),
                          "partners" !== c && (u = c))
                        : (d = `<section class="hero"><div class="wrap"> <div class="h-txt"> <h1><span>כל מקומות האימון</span> <span>במקום אחד.</span></h1> <p class="lead">חדרי כושר, סטודיו, מאמנים אישיים, גלישה ועוד, ליד הבית. בקרוב מחפשים כאן, וקובעים באפליקציה.</p> <div class="hero-cta"><button class="btn" data-act="app">הרשמה מוקדמת למתאמנים</button><a class="btn outline" href="#partners">יש לי עסק</a></div> <div class="soon-search"><span class="soon-tag">החיפוש יעלה בקרוב</span><div inert aria-hidden="true">${F(!1)}</div></div> ${H(!1)} </div> <div class="h-art">${B("book", "back")}${B("search", "front")}</div> </div></section> <section class="strip"><div class="wrap"><div class="cat-row">${n.map((a) => `<span class="ct"><span style="color:${a.color}">${p(a.icon)}</span><small>${a.one}</small></span>`).join("")}</div></div></section> ${window.FitdarSignup.section(Ma)} <section class="sec"><div class="wrap split"> <div><span class="eyebrow">מה אנחנו עושים</span><h2><span>מחברים בין</span> <span>מי שרוצה להתאמן</span> <span>לבין מי שמאמן.</span></h2></div> <div class="items"> <div class="it"><h3>מוצאים</h3><p>כל סוגי האימון בכל הארץ, עם תמונות, מחירים, מאמנים, שפות וביקורות אמיתיות.</p></div> <div class="it"><h3>קובעים</h3><p>מזמינים ומשלמים באפליקציה, ומקבלים קוד אישי שמציגים בכניסה. בלי טלפונים.</p></div> <div class="it"><h3>מצמיחים</h3><p>חדרי כושר, סטודיו ומאמנים מקבלים מתאמנים חדשים, ו-3 החודשים הראשונים בלי עמלה.</p></div> </div></div></section> ${D()} ${(() => {
                            const a = I.find((a) => a.v === S.tab) || I[0];
                            return `<section class="sec white" id="app-tabs"><div class="wrap"> <div class="tabs" role="tablist">${I.map((s) => `<button role="tab" aria-selected="${s === a}" data-act="tab" data-v="${s.v}">${s.t}</button>`).join("")}</div> <div class="tabp" role="tabpanel"><div><h2>${a.h.map((a) => `<span>${a}</span>`).join(" ")}</h2><ul class="dots">${a.li.map((a) => `<li>${a}</li>`).join("")}</ul>${a.cta()}</div> <div class="tab-art">${B(a.screen)}</div></div>\n</div></section>`;
                          })()} <section class="sec" id="home-faq"><div class="wrap" style="max-width:820px"> <div class="sec-h center"><span class="eyebrow">שאלות נפוצות</span><h2>מה שואלים אותנו</h2></div> <div data-own>${window.FitdarFaq.six("home")}</div> <p class="faq-more"><a class="btn outline" href="#faq">לכל השאלות והתשובות</a></p> </div></section> ${P()}`),
      (o.innerHTML =
        (function (a) {
          const s = (s) => (a.startsWith(s) ? "on" : "");
          return `<header class="top"><div class="wrap"> ${A()} <nav class="nav" id="nav"><a class="${s("home")}" href="#home">ראשי</a><a class="${s("explore") || s("cat-") || s("biz-")}" href="#explore">חיפוש מקום <small class="soon-tag">בקרוב</small></a><a class="${s("partners") || s("apply")}" href="#partners">לשותפים</a><a class="${s("faq")}" href="#faq">שאלות ותשובות</a><a class="${s("about")}" href="#about">אודות</a><a class="nav-in" href="/partners/?lang=${LANG.ui}">כבר שותפים? כניסה ללוח הבקרה</a></nav> <span class="sp"></span> <div class="who">${E("lang", "שפה", L, LANG.ui, "עברית", "globe", "lang")} <a class="p-login" href="/partners/?lang=${LANG.ui}" title="כבר שותפים? כניסה ללוח הבקרה">כניסת שותפים</a> <a class="btn sm outline" href="#apply"><span>הצטרפו כשותפים</span></a> <button class="icon-btn menu-btn" data-act="menu" aria-label="תפריט">${p("menu")}</button></div> </div></header>`;
        })(c) +
        `<main id="main">${d}</main>` +
        `<footer class="foot"><div class="wrap"> <div class="f-top"> <div class="f-brand">${A()}<p>כל מקומות האימון בישראל במקום אחד. בקרוב מחפשים באתר, וקובעים באפליקציה.</p></div> <div><h4>מתאמנים</h4><a href="#explore">חיפוש מקום (בקרוב)</a><a href="#home" data-act="app">הרשמה מוקדמת לאפליקציה</a><a href="#faq">שאלות ותשובות</a></div> <div><h4>שותפים</h4><a href="#partners">למה להצטרף</a><a href="#apply">הגישו את העסק</a><a href="/partners/?lang=${LANG.ui}">כניסת שותפים</a><a href="#faq-join">שאלות ותשובות</a></div> <div><h4>${s.name}</h4><a href="#about">אודות</a><a href="mailto:${Ma}">צרו קשר</a></div> </div> <p class="disc">פיטדאר היא פלטפורמה לחיפוש ולחיבור בלבד, ואינה צד לאימון. ההשתתפות באימון היא באחריות המתאמן/ת בלבד, יחד עם נותן/ת השירות. פיטדאר אינה אחראית לכל נזק, פציעה או בעיה שקורים באימון או בעקבותיו. מומלץ להתייעץ עם רופא לפני שמתחילים פעילות גופנית.</p> <div class="f-bot"><span>© 2026 ${s.name}. כל הזכויות שמורות.</span><span><a href="#terms">תנאי שימוש</a><a href="#partner-terms">תנאי שותפים</a><a href="#privacy">מדיניות פרטיות</a><a href="#home" data-act="soon">נגישות</a></span></div>\n</div></footer>`));
    LANG.page(o);
    const w = u && document.getElementById(u);
    (w ? w.scrollIntoView() : scrollTo(0, 0), aa());
  }
  (addEventListener("resize", () => aa()),
    document.addEventListener("mouseover", (a) => {
      const s = a.target.closest && a.target.closest(".xlist .bcard");
      (document.querySelectorAll(".mpin.hot").forEach((a) => a.classList.remove("hot")),
        s && document.querySelector(`.mpin[data-id="${s.dataset.id}"]`)?.classList.add("hot"));
    }));
  const na = () => {
    const a = scrollY;
    (ta(), scrollTo(0, a));
  };
  let ea;
  function ia(a) {
    let s = document.querySelector(".toast");
    (s || ((s = document.createElement("div")), (s.className = "toast"), s.setAttribute("role", "status"), document.body.append(s)),
      (s.textContent = LANG.t(a)),
      clearTimeout(ea),
      (ea = setTimeout(() => s.remove(), 3200)));
  }
  function la() {
    document.querySelectorAll(".modal").forEach((a) => a.remove());
  }
  const ca = {
      close: la,
      menu: () => document.getElementById("nav").classList.toggle("open"),
      app: () => {
        location.hash = "signup";
      },
      soon: () => ia("העמוד הזה יעלה בקרוב"),
      tab: (a) => {
        ((S.tab = a.dataset.v), na());
      },
      again: () => {
        ((S.sent = !1), na());
      },
    },
    oa = (a, s) => {
      const t = `mailto:${Ma}?subject=${encodeURIComponent(a)}&body=${encodeURIComponent(s.join("\r\n"))}`;
      return ((location.href = t), t);
    },
    da = {};
  let pa = [];
  const ra = () => null,
    va = {
      north: "צפון וגליל",
      haifa: "חיפה והקריות",
      sharon: "שרון",
      center: "מרכז וגוש דן",
      jlm: "ירושלים והסביבה",
      shfela: "שפלה",
      south: "דרום",
      eilat: "אילת",
      all: "כל הארץ",
    },
    ma = (a) => a && "string" == typeof a.name && a.name.trim(),
    ha = () => pa.filter((a) => a.published && ma(a)),
    $a = {
      meOpen: !1,
      f: { kind: "", cat: "", city: "", st: "" },
      tab: "biz",
      meEdit: !1,
      tm: null,
      tmDraft: null,
      editing: null,
      draft: null,
      confirmDel: "",
      busy: !1,
      filter: "",
    };
  let ua = JSON.parse(
    JSON.stringify({
      earnPct: 3,
      refGive: 20,
      refGet: 20,
      verifyMin: 70,
      cancelH: 8,
      graceMin: 30,
      latePct: 50,
      noShowPct: 100,
      payoutH: 24,
      passes: [
        { n: "פיטדאר 4", entries: 4, price: 199, payout: 42 },
        { n: "פיטדאר 8", entries: 8, price: 349, payout: 38 },
        { n: "פיטדאר 12", entries: 12, price: 469, payout: 35 },
      ],
    }),
  );
  const fa = '<span class="vbadge">✓ שותף מאומת</span>';
  new Set();
  const ya = 30,
    Ma = "info@annettedemirjian.com",
    wa = `${s.name} מופעלת על ידי <span dir="ltr">Annette Demirjian</span>, עוסק מס׳ 314742552, אלנבי 90, חיפה 3566635, מייל: <span dir="ltr">${Ma}</span>`,
    xa = "Grow (משולם)";
  function ka(a) {
    document.querySelectorAll(".dd.open").forEach((s) => {
      s !== a && (s.classList.remove("open"), s.querySelector(".dd-btn").setAttribute("aria-expanded", "false"));
    });
  }
  function za(a) {
    (ka(a), a.classList.add("open"), a.querySelector(".dd-btn").setAttribute("aria-expanded", "true"));
    const s = a.querySelector('[aria-selected="true"]') || a.querySelector("li:not([aria-disabled])");
    s && s.focus({ preventScroll: !0 });
  }
  function ja(a) {
    const s = a.closest(".dd"),
      t = s.dataset.dd,
      n = a.dataset.v;
    (s.querySelectorAll("li").forEach((s) => {
      (s.setAttribute("aria-selected", s === a), s.querySelector(".ok")?.remove());
    }),
      a.insertAdjacentHTML("beforeend", p("check", "ok")),
      (s.querySelector(".dd-l b").textContent = a.querySelector(".ot").firstChild.textContent),
      ka(),
      s.querySelector(".dd-btn").focus({ preventScroll: !0 }),
      q[t] && q[t](n));
  }
  ((da.privDel = (a) => {
    const s = a.elements.pd_name.value.trim(),
      t = a.elements.pd_contact.value.trim();
    if (!s || !t) return void (document.getElementById("pd-err").textContent = LANG.pick(["נא למלא שם ופרטי קשר", "الرجاء كتابة الاسم وتفاصيل الاتصال", "Напишите имя и контакт", "Please fill in your name and contact details"]));
    const n = `בקשה למחיקת חשבון ${"biz" === (S.pdKind || "me") ? "שותף" : "מתאמן/ת"} בפיטדאר\nשם: ${s}\nפרטי החשבון: ${t}`;
    (oa("בקשה למחיקת חשבון", n.split("\n")), ia(LANG.pick(["פתחנו מייל מוכן. נשאר רק ללחוץ שליחה", "فتحنا بريدًا جاهزًا. بقي فقط الضغط على إرسال", "Письмо готово. Осталось нажать «Отправить»", "We opened a ready email. Just press send"])));
  }),
    Object.assign(ca, {
      pdKind: (a) => {
        ((S.pdKind = a.dataset.v), na());
      },
    }),
    document.addEventListener("click", (a) => {
      const s = a.target.closest(".dd-btn");
      if (s) {
        const a = s.closest(".dd");
        return void (a.classList.contains("open") ? ka() : za(a));
      }
      const t = a.target.closest(".dd-list li");
      if (t) return void ja(t);
      a.target.closest(".dd") || ka();
      const n = a.target.closest("[data-act]");
      if (!n) return;
      const e = ca[n.dataset.act];
      e && (a.preventDefault(), e(n, a));
    }),
    document.addEventListener("keydown", (a) => {
      "Escape" === a.key && (ka(), la());
      const s = a.target;
      if (!s.closest) return;
      const t = s.closest(".dd-list li");
      if (t) {
        const s = [...t.parentElement.children],
          n = s.indexOf(t);
        ("ArrowDown" === a.key && (a.preventDefault(), (s[n + 1] || s[0]).focus()),
          "ArrowUp" === a.key && (a.preventDefault(), (s[n - 1] || s[s.length - 1]).focus()),
          ("Enter" !== a.key && " " !== a.key) || (a.preventDefault(), ja(t)),
          "Tab" === a.key && ka());
      }
      const n = s.closest(".dd-btn");
      n && "ArrowDown" === a.key && (a.preventDefault(), za(n.closest(".dd")));
      const e = s.closest(".pin");
      !e || ("Enter" !== a.key && " " !== a.key) || (a.preventDefault(), ca.pin(e));
    }),
    document.addEventListener("submit", (a) => {
      const s = a.target.closest("[data-form]");
      s && (a.preventDefault(), da[s.dataset.form] && da[s.dataset.form](s));
    }),
    addEventListener("hashchange", ta),
    ta(),
    (function () {
      const a = location.hash.slice(1);
      /^(explore|cat-|biz-)/.test(a) && na();
    })());
})();
