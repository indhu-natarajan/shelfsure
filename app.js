(function () {
  "use strict";

  var CARDS = window.CARDS || [];
  var SEEN = window.SEEN || {};
  var CHAINS = {
    K: { short: "K Group", stores: "K-Market · K-Supermarket · K-Citymarket", own: "Pirkka, K-Menu", color: "#e5531a", checked: "K-Citymarket, Nov 2026" },
    S: { short: "S Group", stores: "Prisma · S-market · Alepa", own: "Coop, Xtra, Kotimaista", color: "#00843d", checked: "Prisma, Nov 2026" }
  };
  var ROLE_LABEL = { pick: "Everyday pick", budget: "Budget pick", option: "Also good" };
  var CONTACT = "schedules.fin@gmail.com";
  // Real stories from user interviews (Nov 2026), shared without names
  var STORIES = [
    { icon: "🥛", text: "Took the light-blue carton. It was fat-free milk, and it burnt every time she boiled it. It took her a month to find out why.", who: "1.5 years in Finland" },
    { icon: "🚰", text: "A friend sent a photo of the drain unblocker. It turned out to be for the bathroom basin, not the kitchen sink.", who: "1 year in Finland" },
    { icon: "🧄", text: "Google Translate said valkosipuli means \u201cwhite onion\u201d. It\u2019s garlic.", who: "3 years in Finland" },
    { icon: "🧴", text: "Big bottles: hand wash or floor wash? Four years in, she still skips them, even on offer.", who: "4 years in Finland" },
    { icon: "🧂", text: "When her usual salt is sold out, any other brand makes the food too salty or too bland.", who: "1.5 years in Finland" },
    { icon: "🌽", text: "Bought potato starch instead of corn starch.", who: "4 years in Finland" }
  ];
  var SWAPS = [["For curry", "whipping cream", "cooking cream"], ["For chai", "fat-free milk", "whole milk"], ["For the wash", "fabric softener", "laundry detergent"], ["For the kitchen sink", "bathroom drain cleaner", "kitchen drain cleaner"], ["For the dishwasher", "dishwashing liquid", "rinse aid"]];

  // ---------- storage (safe) ----------
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  var state = {
    chain: load("ss_chain", null),       // "K" | "S" | "B" (both)
    list: load("ss_list", []),
    session: load("ss_session", null),
    onboarded: load("ss_onboarded", false)
  };
  if (!state.session) { state.session = Math.random().toString(36).slice(2, 10); save("ss_session", state.session); }
  if (state.chain) state.onboarded = true;   // returning users from the old version
  if (!state.chain) state.chain = "B";        // default: show both chains, the user can filter later

  function chainsShown() { return state.chain === "K" ? ["K"] : state.chain === "S" ? ["S"] : ["S", "K"]; }

  // ---------- logging (anonymous usage) ----------
  function log(type, data) {
    try {
      var body = JSON.stringify({ type: type, session: state.session, chain: state.chain === "B" ? null : state.chain, data: data || {} });
      if (navigator.sendBeacon) navigator.sendBeacon("/api/log", new Blob([body], { type: "application/json" }));
      else fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: body }).catch(function () {});
    } catch (e) {}
  }

  // ---------- helpers ----------
  var $app = document.getElementById("app");
  var $view = document.getElementById("view");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function img(id) { return "img/" + id + ".jpg"; }
  function card(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2000);
  }
  function go(hash) { location.hash = hash; }
  var HOUSE = { S: /\b(coop|xtra|kotimaista|rainbow)\b/i, K: /\b(pirkka|k-menu)\b/i };
  function splitPicks(c) {
    var out = { S: [], K: [], other: [] }, seen = {};
    ["S", "K"].forEach(function (ch) {
      (c.picks[ch] || []).forEach(function (p, i) {
        if (HOUSE[ch].test(p.name)) { out[ch].push({ p: p, ch: ch, i: i }); return; }
        var key = (p.photo || p.name.toLowerCase());
        if (seen[key]) { seen[key].prices[ch] = p.price; seen[key].chains.push(ch); return; }
        var o = { p: p, ch: ch, i: i, prices: {}, chains: [ch] }; o.prices[ch] = p.price; seen[key] = o; out.other.push(o);
      });
    });
    ["S", "K"].forEach(function (ch) {   // make sure each house section starts with a labelled pick
      var a = out[ch]; if (a.length && !a.some(function (x) { return x.p.role === "pick"; }) && a[0].p.role !== "budget") a[0].role = "pick";
    });
    return out;
  }
  function housePick(c, ch) {
    var a = splitPicks(c)[ch].filter(function (x) { return x.p.photo; });
    if (a.length) return a[0].p;
    return (c.picks[ch] || []).filter(function (x) { return x.photo; })[0];
  }
  function rich(t) {   // escape, then turn [[id|Label]] into in-app links
    return esc(t).replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, function (_, id, label) { return '<a class="cardlink" href="#/card/' + id + '">' + label + ' ›</a>'; }).replace(/\n/g, '<br>');
  }
  function coverPhotos(c) {
    if (c.cover) return c.cover;
    var out = [c.hero];
    ["S", "K"].forEach(function (ch) { (c.picks[ch] || []).forEach(function (p) { if (p.photo && out.indexOf(p.photo) < 0) out.push(p.photo); }); });
    return out.slice(0, 3);
  }
  function clearOverlays() { document.querySelectorAll(".instore,.scrim").forEach(function (n) { n.remove(); }); }
  function updateChrome(tab) {
    var n = state.list.length;
    document.getElementById("listCount").textContent = n ? n : "";
    var chip = document.getElementById("chainChip");
    if (state.chain === "K" || state.chain === "S") chip.innerHTML = '<i style="background:' + CHAINS[state.chain].color + '"></i>' + CHAINS[state.chain].short + ' ▾';
    else chip.innerHTML = 'Both stores ▾';
    document.querySelectorAll(".tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-tab") === tab); });
  }

  // ---------- bottom sheet ----------
  function sheet(html, bind) {
    clearSheet();
    var s = document.createElement("div"); s.className = "scrim";
    s.innerHTML = '<div class="sheet" role="dialog"><div class="grab"></div>' + html + '</div>';
    s.addEventListener("click", function (e) { if (e.target === s) clearSheet(); });
    document.body.appendChild(s);
    if (bind) bind(s);
  }
  function clearSheet() { document.querySelectorAll(".scrim").forEach(function (n) { n.remove(); }); }

  function familyButtons(sel) {
    return '<div class="fam">' +
      '<button class="s' + (sel === "S" ? " on" : "") + '" data-c="S"><span class="dot">S</span><span><strong>S Group</strong><small>' + CHAINS.S.stores + '<br>Own brands: ' + CHAINS.S.own + '</small></span></button>' +
      '<button class="k' + (sel === "K" ? " on" : "") + '" data-c="K"><span class="dot">K</span><span><strong>K Group</strong><small>' + CHAINS.K.stores + '<br>Own brands: ' + CHAINS.K.own + '</small></span></button>' +
      '<button class="both' + (sel === "B" ? " on" : "") + '" data-c="B"><span class="dot">S+K</span><span><strong>Both</strong><small>Show picks for S Group and K Group</small></span></button>' +
      '</div>';
  }
  function setChain(c) {
    state.chain = c; save("ss_chain", c);
    log("choose_chain", { chain: c });
  }
  function openStoreSheet() {
    sheet('<h2>Show picks for</h2><p class="small">Do you mostly shop at Prisma, S-market or Alepa? Choose S Group. Mostly at K-Market or K-Citymarket? Choose K Group. You\'ll then see only that store\'s picks. You can switch back any time.</p>' + familyButtons(state.chain),
      function (s) {
        s.querySelectorAll("[data-c]").forEach(function (b) {
          b.onclick = function () { setChain(b.getAttribute("data-c")); clearSheet(); route(); };
        });
      });
  }

  // ---------- search ----------
  var QNOTES = [
    [/\b(butter chicken|chicken tikka|tikka masala|butter masala|paneer butter masala|dal makhani|biryani|palak paneer|korma|kheer|gulab jamun|rasmalai|payasam)\b/i, "That's a dish, not a product. Search for its ingredients instead, e.g. cooking cream, yogurt or butter."],
    [/\b(curd|dahi|thayir|thayiru)\b/i, "In Finland, curd is sold as yogurt (jogurtti). Look for plain = maustamaton."],
    [/\b(atta|chapati|chapathi|roti|phulka)\b/i, "Atta is whole-wheat flour: look for täysjyvävehnäjauho or grahamjauho."],
    [/\bmaida\b/i, "Maida is plain white wheat flour: vehnäjauho."],
    [/\b(paneer)\b/i, "Prisma sells Arla Apetina Paneer (not photographed yet). It's lighter and firmer than Indian malai paneer. For that, try an Indian grocery store. Cottage cheese (raejuusto) is a different product."]
  ];
  var DISH = /\b(butter chicken|chicken tikka|tikka masala|butter masala|paneer butter masala|dal makhani|biryani|palak paneer|korma|kheer|gulab jamun|rasmalai|payasam)\b/gi;
  function dishSearch(q) {   // "cream for butter chicken" -> search "cream"; "butter chicken" alone -> no product
    if (!q.match(DISH)) return localSearch(q);
    var rest = q.replace(DISH, " ").replace(/\b(for|to|make|making|of|the|a|an|my|in)\b/gi, " ").trim();
    return rest.length > 2 ? localSearch(rest) : [];
  }
  function qnote(q) { for (var i = 0; i < QNOTES.length; i++) if (QNOTES[i][0].test(q)) return QNOTES[i][1]; return ""; }
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 %]/g, " ").replace(/\s+/g, " ").trim(); }
  function localSearch(q) {
    var nq = norm(q); if (!nq) return [];
    var STOP = ["for","the","and","with","what","which","need","want","buy","good","best","some","one","to","a","of","in","my","i"];
    var qWords = nq.split(" ").filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; });
    var out = [];
    CARDS.forEach(function (c) {
      var score = 0;
      var names = c.aliases.concat([c.name, c.fi]).map(norm);
      names.forEach(function (a) {
        if (a === nq) score += 20;
        else if (a.length > 2 && (" " + nq + " ").indexOf(" " + a + " ") >= 0) score += 8 + a.length / 4;
        else if (nq.length > 2 && a.indexOf(nq) === 0) score += 7;
        else if (nq.length > 2 && a.indexOf(nq) >= 0) score += 5;
      });
      var hay = (" " + norm(names.join(" ") + " " + c.words.map(function (w) { return w.join(" "); }).join(" ")) + " ");
      qWords.forEach(function (w) {
        if (hay.indexOf(" " + w + " ") >= 0) score += 1.5;
        else if (w.length > 3 && hay.indexOf(" " + w) >= 0) score += 1;   // typing in progress: "laun" -> laundry
      });
      if (score > 0) out.push({ card: c, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    if (!out.length) return [];
    var top = out[0].score;
    return out.filter(function (o) { return o.score >= top * 0.3; }).slice(0, 6).map(function (o) { return o.card; });
  }
  function askAI(q) {
    var catalogue = CARDS.map(function (c) { return { id: c.id, name: c.name, fi: c.fi, aliases: c.aliases.slice(0, 8), summary: (c.summary || '').replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1').slice(0, 300) }; });
    var ctl = window.AbortController ? new AbortController() : null;
    if (ctl) setTimeout(function () { ctl.abort(); }, 8000);   // never leave "Checking our cards…" hanging
    return fetch("/api/ask", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({ query: q, chain: state.chain === "B" ? null : state.chain, catalogue: catalogue })
    }).then(function (r) { if (!r.ok) throw new Error("no ai"); return r.json(); });
  }

  // ---------- onboarding ----------
  var pendingRoute = null;
  function viewOnboarding(startAt) {
    $app.classList.add("bare"); clearOverlays();
    $view.innerHTML =
      '<div class="ob">' +
      '<button class="ob-skip" id="obSkip">Skip</button>' +
      '<div class="ob-track" id="obTrack">' +
        '<section class="ob-slide">' +
          '<div class="ob-logo"><img src="/icon.svg?v=2" alt=""><span>PickRight<small>Supermarket guide for newcomers</small></span></div>' +
          '<div class="collage"><img src="' + img("625") + '" alt="Milk shelf in a Finnish supermarket"><img src="' + img("675") + '" alt="Yogurt on a Finnish shelf"><span class="stamp">📷 Real photos from Prisma &amp; K-Citymarket</span></div>' +
          '<p class="eyebrow2">Free guide to Finnish supermarket shelves</p>' +
          '<h1>New here? Never shop <em>in the dark.</em></h1>' +
          '<p class="swapline"><span class="need" id="swapNeed">For curry</span>, pick the<span class="swap" id="swap"><s class="old">whipping cream</s><b class="new">cooking cream</b></span></p>' +
          '<p>Not a shopping app. Your pocket guide at the shelf, so you pick the right product every time you shop.</p>' +
        '</section>' +
        '<section class="ob-slide">' +
          '<h1 style="margin-top:44px">It happens to <em>all of us.</em></h1>' +
          '<p>Real stories from newcomers:</p>' +
          '<div class="stories">' + STORIES.slice(0, 4).map(function (st) { return '<div class="story"><span>' + st.icon + '</span><div><p>' + st.text + '</p><small>' + st.who + '</small></div></div>'; }).join("") + '</div>' +
          '<p class="punch">Google Translate and AI were right there. <b>It still happened.</b></p>' +
          '<p class="punch2">PickRight is here so it doesn\'t happen to you.</p>' +
        '</section>' +
        '<section class="ob-slide">' +
          '<h1 style="margin-top:44px">Two supermarket <em>families.</em></h1>' +
          '<p>Most supermarkets you walk into belong to one of these. Each has its own cheaper house brand.</p>' +
          '<div class="fam info">' +
            '<div class="s"><span class="dot">S</span><span><strong>S Group</strong><small>' + CHAINS.S.stores + '<br>House brands: ' + CHAINS.S.own + '</small></span></div>' +
            '<div class="k"><span class="dot">K</span><span><strong>K Group</strong><small>' + CHAINS.K.stores + '<br>House brands: ' + CHAINS.K.own + '</small></span></div>' +
          '</div>' +
          '<div class="lidl"><b>Shopping at Lidl?</b> Lidl has its own house brands, which we haven\'t covered yet. But you\'ll find many of the same well-known brands, like Valio and Arla. Look for them under <b>Well-known brands</b> on each product card.</div>' +
          '<button class="btn wide big" id="obStart">Start</button>' +
        '</section>' +
      '</div>' +
      '<div class="ob-foot"><div class="ob-dots" id="obDots"><i data-go="0" role="button" aria-label="Screen 1"></i><i data-go="1" role="button" aria-label="Screen 2"></i><i data-go="2" role="button" aria-label="Screen 3"></i></div><button class="btn" id="obNext">Next</button></div>' +
      '</div>';
    var track = document.getElementById("obTrack");
    var dots = document.querySelectorAll("#obDots i");
    var next = document.getElementById("obNext");
    function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
    function paint() {
      var i = idx();
      dots.forEach(function (d, j) { d.classList.toggle("on", j === i); });
      next.style.visibility = i === 2 ? "hidden" : "visible";
      document.getElementById("obSkip").style.visibility = i === 2 ? "hidden" : "visible";
    }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(paint); });
    dots.forEach(function (d) { d.onclick = function () { track.scrollTo({ left: +d.getAttribute("data-go") * track.clientWidth, behavior: "smooth" }); }; });
    function prev() { track.scrollTo({ left: Math.max(0, idx() - 1) * track.clientWidth, behavior: "smooth" }); }
    document.onkeydown = function (e) { if (!document.getElementById("obTrack")) { document.onkeydown = null; return; } if (e.key === "ArrowRight") next.onclick(); if (e.key === "ArrowLeft") prev(); };
    next.onclick = function () { track.scrollTo({ left: (idx() + 1) * track.clientWidth, behavior: "smooth" }); };
    document.getElementById("obSkip").onclick = function () { track.scrollTo({ left: 2 * track.clientWidth, behavior: "smooth" }); log("onboarding_skip", {}); };
    document.getElementById("obStart").onclick = function () {
        if (!state.chain) state.chain = "B";
        state.onboarded = true; save("ss_onboarded", true); save("ss_chain", state.chain);
        $app.classList.remove("bare");
        var target = pendingRoute || "#/"; pendingRoute = null;
        log("onboarding_done", { chain: state.chain });
        location.replace(location.pathname + target);   // replace: Back never returns to the intro
        route();
    };
    var sw = document.getElementById("swap"), si = 0;
    var swapTimer = setInterval(function () {
      if (!document.body.contains(sw)) return clearInterval(swapTimer);
      si = (si + 1) % SWAPS.length;
      sw.classList.remove("go"); void sw.offsetWidth;
      document.getElementById("swapNeed").textContent = SWAPS[si][0];
      sw.querySelector(".old").textContent = SWAPS[si][1];
      sw.querySelector(".new").textContent = SWAPS[si][2];
      sw.classList.add("go");
    }, 3200);
    setTimeout(function () { sw.classList.add("go"); }, 300);
    if (startAt) setTimeout(function () { track.scrollLeft = startAt * track.clientWidth; paint(); }, 0);
    paint();
    log("view_onboarding", { start: startAt || 0 });
  }

  // ---------- home / search ----------
  var currentCat = "All";
  var aiTimer = null, lastAI = "", typeTimer = null;
  function tiles(list) {
    return list.map(function (c) {
      var cp = coverPhotos(c);
      var ph = cp.length >= 3 ? '<div class="ph mosaic">' + cp.map(function (p) { return '<img loading="lazy" src="' + img(p) + '" alt="">'; }).join("") + '</div>'
        : '<div class="ph"><img loading="lazy" src="' + img(c.hero) + '" alt="' + esc(c.name) + '"></div>';
      return '<button class="tile" data-card="' + c.id + '">' + ph + '<div class="txt"><strong>' + esc(c.name) + '</strong><small>' + esc(c.fi) + '</small></div></button>';
    }).join("");
  }
  function bindTiles(root) {
    (root || $view).querySelectorAll("[data-card]").forEach(function (b) { b.onclick = function () { go("#/card/" + b.getAttribute("data-card")); }; });
  }
  function viewHome(q) {
    $app.classList.remove("bare"); updateChrome("search");
    var cats = ["All"]; CARDS.forEach(function (c) { if (cats.indexOf(c.category) < 0) cats.push(c.category); });
    $view.innerHTML =
      '<h1>What do you <em>need?</em></h1>' +
      '<p class="lead">Type it in English. We show the real package and which one to take.</p>' +
      '<div class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
      '<input id="q" type="text" enterkeyhint="search" autocomplete="off" autocorrect="off" placeholder="milk, cooking cream, dish soap…" value="' + esc(q || "") + '">' +
      '<button class="clear" id="qClear" aria-label="Clear" style="display:' + (q ? "block" : "none") + '">×</button></div>' +
      '<button class="plan-cta" id="planBtn"><span>📝</span><span><b>Have a shopping list?</b><small>Paste it and see every package at once</small></span><span>›</span></button>' +
      '<div id="answer"></div>' +
      '<div id="results"></div>';
    document.getElementById("planBtn").onclick = function () { go("#/plan"); };
    var input = document.getElementById("q");
    input.addEventListener("input", function () {
      var v = input.value;
      document.getElementById("qClear").style.display = v ? "block" : "none";
      clearTimeout(typeTimer);
      typeTimer = setTimeout(function () {
        history.replaceState(null, "", v.trim() ? "#/search/" + encodeURIComponent(v.trim()) : "#/");
        renderResults(v.trim(), false);
      }, 120);
    });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); input.blur(); renderResults(input.value.trim(), true); } });
    document.getElementById("qClear").onclick = function () { input.value = ""; input.dispatchEvent(new Event("input")); input.focus(); };
    renderResults(q || "", !!q);
    if (!q && window.matchMedia("(min-width: 700px)").matches) input.focus();

    function renderResults(v, aiNow) {
      var box = document.getElementById("results"); if (!box) return;
      var ans = document.getElementById("answer");
      if (!v) {
        ans.innerHTML = ""; lastAI = ""; clearTimeout(aiTimer);
        var list = CARDS.filter(function (c) { return currentCat === "All" || c.category === currentCat; });
        box.innerHTML =
          '<div class="sec-label">Try</div><div class="chips try">' +
          ["cooking cream", "milk for chai", "laundry", "washing powder", "rinse aid"].map(function (t) { return '<button data-try="' + t + '">' + t + '</button>'; }).join("") + '</div>' +
          '<div class="sec-label">Browse</div><div class="chips">' + cats.map(function (c) { return '<button data-cat="' + esc(c) + '" class="' + (c === currentCat ? "on" : "") + '">' + esc(c) + '</button>'; }).join("") + '</div>' +
          '<div class="grid">' + tiles(list) + '</div>';
        box.querySelectorAll("[data-cat]").forEach(function (b) { b.onclick = function () { currentCat = b.getAttribute("data-cat"); renderResults("", false); }; });
        box.querySelectorAll("[data-try]").forEach(function (b) {
          b.onclick = function () { input.value = b.getAttribute("data-try"); history.replaceState(null, "", "#/search/" + encodeURIComponent(input.value)); document.getElementById("qClear").style.display = "block"; renderResults(input.value, true); };
        });
        bindTiles(box);
        return;
      }
      if (/[,;\n]/.test(v)) {   // a list typed into search: match each item on its own
        var items = splitItems(v), found = [], missing = [];
        items.forEach(function (it) { var r = dishSearch(it); if (r.length) found.push({ q: it, c: r[0] }); else missing.push(it); });
        ans.innerHTML = ""; lastAI = ""; clearTimeout(aiTimer);
        box.innerHTML = '<div class="sec-label">' + found.length + ' of ' + items.length + ' items in PickRight</div>' +
          (found.length ? '<div class="grid">' + tiles(found.map(function (f) { return f.c; }).filter(function (c, i, a) { return a.indexOf(c) === i; })) + '</div>' : '') +
          (missing.length ? '<div class="empty" style="text-align:left;margin-top:12px"><b>Not covered yet:</b> ' + missing.map(esc).join(", ") + '</div>' : '') +
          '<button class="btn wide" id="asList" style="margin-top:14px">Open as my shopping list ›</button>';
        bindTiles(box);
        document.getElementById("asList").onclick = function () { save("ss_plan", items.join("\n")); go("#/plan"); };
        log("search_list", { items: items.length, found: found.map(function (f) { return f.c.id; }), missing: missing.slice(0, 20) });
        return;
      }
      var qn = qnote(v);
      var res = dishSearch(v);
      if (res.length && /dish/.test(qn)) qn = "";
      box.innerHTML = (qn ? '<div class="qnote">💡 ' + esc(qn) + '</div>' : '') + (res.length
        ? '<div class="sec-label">' + res.length + (res.length === 1 ? ' match' : ' matches') + '</div><div class="grid" id="grid">' + tiles(res) + '</div>'
        : '<div class="empty" id="none">Not in PickRight yet. We\'ve noted it, thanks!<br><br>We cover everyday basics: dairy, eggs, oats, flour, bread, oil, laundry and dishwashing.</div>');
      bindTiles(box);
      clearTimeout(aiTimer);
      var needQ = v.trim().split(/\s+/).length >= 2 || !res.length;
      if (needQ && v.length >= 3 && v !== lastAI) aiTimer = setTimeout(function () { runAI(v, res); }, aiNow ? 0 : 900);
      else if (!needQ) { ans.innerHTML = ''; lastAI = ''; }
    }
    function runAI(v, res) {
      lastAI = v;
      var ans = document.getElementById("answer"); if (!ans) return;
      ans.innerHTML = '<div class="ai thinking"><div class="ai-head">✨ AI helper</div><div class="ai-body"><span class="dots"><i></i><i></i><i></i></span> Checking our cards…</div></div>';
      log("search", { q: v, local_hits: res.slice(0, 3).map(function (c) { return c.id; }) });
      askAI(v).then(function (r) {
        var a = document.getElementById("answer"); if (!a || v !== lastAI) return;
        if (!r || (!r.reply && !(r.ids || []).length)) { a.innerHTML = ""; return; }
        var ids = (r.ids || []).filter(card);
        a.innerHTML = r.reply ? '<div class="ai"><div class="ai-head">✨ Quick answer</div><div class="ai-body">' + esc(r.reply.replace(/\s[—–-]\s/g, ", ")) + '</div><div class="ai-foot">Based only on our checked product cards.</div></div>' : "";
        if (ids.length) {
          var merged = ids.map(card); res.forEach(function (c) { if (merged.indexOf(c) < 0) merged.push(c); });
          var box = document.getElementById("results");
          box.innerHTML = '<div class="sec-label">' + merged.length + (merged.length === 1 ? ' match' : ' matches') + '</div><div class="grid">' + tiles(merged) + '</div>';
          bindTiles(box);
        }
        log("ai_answer", { q: v, ids: ids });
      }).catch(function (e) { var a = document.getElementById("answer"); if (a) a.innerHTML = ""; log("ai_fail", { q: v, reason: String(e && (e.name || e.message) || "error").slice(0, 60) }); });
    }
  }

  // ---------- card ----------
  function inList(name, ch) { return state.list.some(function (l) { return l.name === name && l.chain === ch; }); }
  function viewCard(id) {
    var c = card(id); if (!c) return go("#/");
    $app.classList.remove("bare"); updateChrome("search");
    log("open_card", { id: id });
    save("ss_last_card", { id: id, t: Date.now(), answered: false });

    var cp = coverPhotos(c);
    var cover = cp.length >= 3 ? '<div class="cover mosaic">' + cp.map(function (p) { return '<img src="' + img(p) + '" alt="" data-zoom="' + p + '">'; }).join("")
      : '<div class="cover"><img src="' + img(c.hero) + '" alt="' + esc(c.name) + '" data-zoom="' + c.hero + '">';
    var h = '<div class="cardpage">' + cover +
      '<div class="ttl"><h1>' + esc(c.name) + '</h1><span class="fi">' + esc(c.fi) + '</span></div></div>' +
      '<div class="cbody">' +
      '<div class="sec-label">Which one to take</div>' +
      '<div class="summary">' + rich(c.summary) + '</div>' +
      (c.colors ? '<div class="ccode">' + c.colors.map(function (k) { return '<div class="cc"><i style="background:' + k[0] + '"></i><b>' + k[1] + '</b><span>' + esc(k[2]) + '</span></div>'; }).join("") + '</div>' : '') +
      '<div class="sec-label">Words on the pack</div>' +
      '<div class="wordchips">' + c.words.map(function (w) { return '<div class="wordchip"><b>' + esc(w[0]) + '</b><span>' + esc(w[1]) + '</span></div>'; }).join("") + '</div>' +
      (c.story ? '<details class="cstory"><summary>❓ Why it matters</summary>' + esc(c.story) + '</details>' : '') +
      (c.tips && c.tips.length ? '<ul class="tips top">' + c.tips.map(function (t) { return '<li>💡 ' + rich(t) + '</li>'; }).join("") + '</ul>' : '');

    var sp = splitPicks(c);
    function hint(name) {   // remind what the Finnish words on this pack mean
      var n = " " + name.toLowerCase() + " ", out = [];
      var base = (c.fi || '').toLowerCase().split('/')[0].trim();
      c.words.forEach(function (w) {
        w[0].toLowerCase().split("/").forEach(function (t) {
          t = t.trim().replace(/\s*\(.*\)$/, ""); if (t.length < 3 || out.length >= 2 || t === base) return;
          if (n.indexOf(t) >= 0 && !out.some(function (o) { return o[0] === t; })) out.push([t, w[1]]);
        });
      });
      return out.length ? '<div class="whint">' + out.map(function (o) { return '<b>' + esc(o[0]) + '</b> = ' + esc(o[1].replace(/\s*\(.*\)$/, "")); }).join(" · ") + '</div>' : "";
    }
    function pickHtml(x, label, priceHtml) {
      var p = x.p, ch = x.ch, role = x.role || p.role;
      return '<div class="pick">' + (p.photo ? '<img src="' + img(p.photo) + '" alt="' + esc(p.name) + '" data-zoom="' + p.photo + '">' : '<div class="noimg">No photo yet</div>') +
        '<div class="body">' + (label === false ? '' : '<span class="badge ' + role + '">' + (label || ROLE_LABEL[role]) + '</span>') +
        '<div class="name">' + esc(p.name) + '</div>' + hint(p.name) + priceHtml +
        (p.note ? '<div class="note">' + esc(p.note) + '</div>' : '') +
        '<button class="add ' + (inList(p.name, ch) ? "added" : "") + '" data-add="' + ch + ':' + x.i + '">' + (inList(p.name, ch) ? "✓ Saved" : "+ Save to my list") + '</button>' +
        '</div></div>';
    }
    chainsShown().forEach(function (ch) {
      if (!sp[ch].length) return;
      h += '<div class="chainhead"><i style="background:' + CHAINS[ch].color + '"></i><h2>At ' + CHAINS[ch].short + '</h2></div>' +
        '<div class="small">House brand · ' + CHAINS[ch].stores + ' · checked at ' + CHAINS[ch].checked + '</div>';
      sp[ch].forEach(function (x, k) { h += (k === 2 ? '<details class="more"><summary>More options (' + (sp[ch].length - 2) + ')</summary>' : '') + pickHtml(x, null, x.p.price ? '<div class="price"><span class="seen">Seen at ' + (ch === "S" ? "Prisma" : "K-Citymarket") + '</span> ' + esc(x.p.price) + '</div>' : ''); });
      if (sp[ch].length > 2) h += '</details>';
    });
    var others = sp.other.filter(function (x) { return x.chains.some(function (ch) { return chainsShown().indexOf(ch) >= 0; }); });
    if (others.length) {
      h += '<div class="chainhead"><i style="background:linear-gradient(90deg,#00843d 50%,#e5531a 50%)"></i><h2>Well-known brands</h2></div>' +
        '<div class="small">Sold in most supermarkets. Prices are where we checked them.</div>';
      others.forEach(function (x, k) {
        if (k === 2) h += '<details class="more"><summary>More options (' + (others.length - 2) + ')</summary>';
        var pr = x.chains.map(function (ch) { return '<span class="pr"><i style="background:' + CHAINS[ch].color + '"></i>' + (ch === "S" ? "Prisma" : "K-Citymarket") + (x.prices[ch] ? " " + esc(x.prices[ch]) : "") + '</span>'; }).join("");
        h += pickHtml(x, false, '<div class="prices">' + pr + '</div>');
      });
      if (others.length > 2) h += '</details>';
    }

    var OTHER = state.chain === "S" ? /\b(pirkka|k-menu)\b/i : state.chain === "K" ? /\b(coop|xtra|kotimaista)\b/i : /$^/;
    var looks = (c.lookalikes || []).filter(function (l) { return !OTHER.test(l.name); }).slice(0, 2);
    if (looks.length) {
      h += '<h2>⚠️ Don\'t confuse with</h2>' + looks.map(function (l) {
        return '<div class="look">' + (l.photo ? '<img src="' + img(l.photo) + '" alt="' + esc(l.name) + '" data-zoom="' + l.photo + '">' : '') +
          '<div><div class="name">' + esc(l.name) + '</div><div class="why">' + rich(l.why) + '</div></div></div>';
      }).join("");
    }
    h += '<div class="share"><p><b>Know someone who just moved to Finland?</b></p><button class="btn" id="shareBtn">Share this card</button></div>';
    h += '</div></div>';
    $view.innerHTML = h;
    window.scrollTo(0, 0);

    document.getElementById("shareBtn").onclick = function () {
      var url = location.origin + "/?s=share#/card/" + c.id;
      var text = c.name + " in Finnish stores = " + c.fi + ". See which one to pick, found with PickRight (for newcomers in Finland):";
      log("share_card", { id: c.id });
      if (navigator.share) navigator.share({ title: "PickRight: " + c.name, text: text, url: url }).catch(function () {});
      else window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank");
    };
    $view.querySelectorAll("[data-add]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-add").split(":"); var ch = parts[0]; var p = c.picks[ch][+parts[1]];
        if (inList(p.name, ch)) {
          state.list = state.list.filter(function (l) { return !(l.name === p.name && l.chain === ch); });
          b.classList.remove("added"); b.textContent = "+ Save to my list";
          log("remove_from_list", { id: c.id, name: p.name });
        } else {
          state.list.push({ cardId: c.id, cardName: c.name, name: p.name, photo: p.photo, price: p.price, chain: ch, status: null });
          b.classList.add("added"); b.textContent = "✓ Saved"; toast("Saved to My list");
          log("add_to_list", { id: c.id, name: p.name, role: p.role });
        }
        save("ss_list", state.list); updateChrome("search");
      };
    });
    $view.querySelectorAll("[data-zoom]").forEach(function (im) {
      im.onclick = function () {
        var z = document.createElement("div"); z.className = "zoom";
        z.innerHTML = '<button class="zclose" aria-label="Close">✕</button><img src="' + img(im.getAttribute("data-zoom")) + '" alt="">';
        z.onclick = function () { z.remove(); }; document.body.appendChild(z);
      };
    });
    inStoreBar(c); backTop(c.name);
  }

  // one-tap "Found it" bar on every card
  function inStoreBar(c) {
    var last = load("ss_last_card", {});
    var bar = document.createElement("div"); bar.className = "instore";
    function done(msg) { bar.className = "instore done"; bar.innerHTML = msg; }
    if (last.id === c.id && last.answered) { done("✓ Found it. One less guess!"); }
    else {
      bar.innerHTML = '<span>In the store?<br><small style="font-weight:500;color:#5d6763">Tell us if the photos helped</small></span>' +
        '<button class="yes" data-r="found">✓ Found it</button><button class="no" data-r="notfound">Can\'t find</button>';
      bar.querySelectorAll("[data-r]").forEach(function (b) {
        b.onclick = function () { answerShelf(c.id, b.getAttribute("data-r"), "card_bar"); done(b.getAttribute("data-r") === "found" ? "✓ Found it. One less guess!" : "Noted. We'll add more photos for this one."); };
      });
    }
    document.body.appendChild(bar);
  }
  function answerShelf(id, result, where) {
    save("ss_last_card", { id: id, t: Date.now(), answered: true });
    log("shelf_result", { id: id, result: result, where: where });
  }

  // nudge when the user comes back to the app after looking at a card
  var hiddenAt = 0;
  function maybeNudge(minAway) {
    var last = load("ss_last_card", null);
    if (!last || last.answered || !state.onboarded) return;
    var age = Date.now() - last.t;
    if (age > 3 * 3600 * 1000 || age < minAway) return;
    var c = card(last.id); if (!c) return;
    sheet('<div class="nudge"><img src="' + img(c.hero) + '" alt=""><div><h2>Did you find the ' + esc(c.name.toLowerCase()) + '?</h2><p class="small">One tap. It helps us fix the cards for the next newcomer.</p></div></div>' +
      '<div class="row"><button class="btn" data-r="found">✓ Found it</button><button class="btn ghost" data-r="notfound">Couldn\'t find</button></div>' +
      '<p style="text-align:center;margin:12px 0 0"><button style="border:0;background:none;color:#5d6763;font-weight:600" data-r="later">Not shopping now</button></p>',
      function (s) {
        s.querySelectorAll("[data-r]").forEach(function (b) {
          b.onclick = function () {
            var r = b.getAttribute("data-r");
            if (r === "later") { save("ss_last_card", { id: last.id, t: last.t, answered: true }); log("nudge_later", { id: last.id }); }
            else { answerShelf(last.id, r, "return_nudge"); toast(r === "found" ? "Thanks! 🙌" : "Thanks, we'll improve this card"); }
            clearSheet(); if ((location.hash || "").indexOf("#/card/") === 0) route();
          };
        });
      });
    log("nudge_shown", { id: last.id });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt > 20000) maybeNudge(20000);
  });

  // ---------- list ----------
  function viewList() {
    $app.classList.remove("bare"); updateChrome("list");
    var shown = chainsShown();
    var items = state.list.filter(function (l) { return shown.indexOf(l.chain) >= 0; });
    var h = '<h1>My shopping <em>list</em></h1><div class="guide">📝 A note to take to the store, not an order. Match the photos on the shelf, then buy as usual.</div>';
    if (!items.length) {
      h += '<div class="empty">Your list is empty.<br><br>Open a product and tap <b>+ Save to my list</b>.<br><br><a class="btn" href="#/">Find products</a></div>';
    } else {
      h += items.map(function (l) {
        var idx = state.list.indexOf(l);
        return '<div class="li">' + (l.photo ? '<img src="' + img(l.photo) + '" alt="" data-open="' + l.cardId + '">' : '') +
          '<div class="body"><div><strong>' + esc(l.name) + '</strong></div><div class="small">' + esc(l.cardName) + (l.price ? ' · ' + esc(l.price) : '') + (state.chain === "B" ? ' · ' + CHAINS[l.chain].short : '') + '</div>' +
          '<div class="status">' +
          '<button class="found ' + (l.status === "found" ? "on" : "") + '" data-st="found" data-i="' + idx + '">✓ Found it</button>' +
          '<button class="notfound ' + (l.status === "notfound" ? "on" : "") + '" data-st="notfound" data-i="' + idx + '">Couldn\'t find</button>' +
          '</div></div><button class="rm" data-rm="' + idx + '" aria-label="Remove">×</button></div>';
      }).join("");
      h += '<h2>Anything confusing?</h2><textarea id="fb" placeholder="Optional. E.g. the price was different, I couldn\'t find it…"></textarea>' +
        '<p style="display:flex;gap:10px"><button class="btn" id="sendFb">Send feedback</button><button class="btn ghost" id="clear">Clear list</button></p>' +
        '<p class="small">Or email <a href="mailto:' + CONTACT + '?subject=PickRight%20feedback">' + CONTACT + '</a></p>';
    }
    $view.innerHTML = h;
    $view.querySelectorAll("[data-open]").forEach(function (im) { im.onclick = function () { go("#/card/" + im.getAttribute("data-open")); }; });
    $view.querySelectorAll("[data-st]").forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute("data-i"); var st = b.getAttribute("data-st");
        state.list[i].status = state.list[i].status === st ? null : st; save("ss_list", state.list);
        log("shelf_result", { id: state.list[i].cardId, name: state.list[i].name, result: state.list[i].status, where: "list" });
        viewList();
      };
    });
    $view.querySelectorAll("[data-rm]").forEach(function (b) {
      b.onclick = function () { state.list.splice(+b.getAttribute("data-rm"), 1); save("ss_list", state.list); viewList(); };
    });
    var s = document.getElementById("sendFb");
    if (s) s.onclick = function () {
      var t = document.getElementById("fb").value.trim(); if (!t) return toast("Write a few words first");
      log("feedback", { text: t.slice(0, 1000) }); document.getElementById("fb").value = ""; toast("Thank you! 🙏");
    };
    var cl = document.getElementById("clear");
    if (cl) cl.onclick = function () { state.list = state.list.filter(function (l) { return shown.indexOf(l.chain) < 0; }); save("ss_list", state.list); viewList(); };
  }

  // ---------- shopping list planner ----------
  function splitItems(t) {
    return t.split(/\n|,|;|\band\b|\+/i).map(function (x) { return x.replace(/^[\s\-*•\d.)]+/, "").trim(); }).filter(function (x) { return x.length > 1; });
  }
  function viewPlan() {
    $app.classList.remove("bare"); updateChrome("search");
    var saved = load("ss_plan", "");
    $view.innerHTML =
      '<button class="backlink" id="pBack">← Search</button>' +
      '<h1>Your shopping <em>list</em></h1>' +
      '<p class="lead">Type or paste your list, one item per line or separated by commas. We show the package to look for, for every item we cover.</p>' +
      '<textarea id="plan" rows="5" placeholder="milk&#10;eggs&#10;cooking cream&#10;bread&#10;laundry detergent">' + esc(saved) + '</textarea>' +
      '<button class="btn wide" id="planGo" style="margin-top:10px">Show me the packages</button>' +
      '<div id="planOut"></div>';
    document.getElementById("pBack").onclick = function () { go("#/"); };
    document.getElementById("planGo").onclick = run;
    if (saved) run(true);
    function run(quiet) {
      var t = document.getElementById("plan").value; save("ss_plan", t);
      var items = splitItems(t); if (!items.length) { if (quiet !== true) toast("Add a few items first"); return; }
      var found = [], missing = [];
      items.forEach(function (it) { var r = dishSearch(it); if (r.length) found.push({ q: it, c: r[0] }); else missing.push(it); });
      var shown = chainsShown();
      var h = '<div class="sec-label">' + found.length + ' of ' + items.length + ' items in PickRight</div>';
      h += found.map(function (f) {
        var c = f.c;
        var qn = qnote(f.q); if (/dish/.test(qn)) qn = '';
        return '<div class="planrow"><div class="pq">' + esc(f.q) + ' → <b>' + esc(c.name) + '</b> · <span class="fiw">' + esc(c.fi) + '</span></div>' + (qn ? '<div class="qnote sm">💡 ' + esc(qn) + '</div>' : '') +
          '<div class="pphotos">' + shown.map(function (ch) {
            var p = housePick(c, ch);
            return p ? '<figure><img src="' + img(p.photo) + '" alt="" data-zoom="' + p.photo + '"><figcaption><i style="background:' + CHAINS[ch].color + '"></i>' + CHAINS[ch].short + '</figcaption></figure>' : '';
          }).join("") + '<button class="pmore" data-card="' + c.id + '">All options ›</button></div></div>';
      }).join("");
      if (missing.length) h += '<div class="empty" style="text-align:left;margin-top:12px"><b>Not covered yet:</b> ' + missing.map(esc).join(", ") + '<br><span class="small">PickRight covers everyday basics for now. We note what people ask for and add the most wanted next.</span></div>';
      if (found.length) h += '<button class="btn wide" id="planAdd" style="margin-top:14px">+ Save these to my list</button>';
      var out = document.getElementById("planOut"); out.innerHTML = h;
      bindTiles(out);
      out.querySelectorAll("[data-zoom]").forEach(function (im) { im.onclick = function () { var z = document.createElement("div"); z.className = "zoom"; z.innerHTML = '<button class="zclose" aria-label="Close">✕</button><img src="' + img(im.getAttribute("data-zoom")) + '" alt="">'; z.onclick = function () { z.remove(); }; document.body.appendChild(z); }; });
      var add = document.getElementById("planAdd");
      function addFor(chs) {
        var n = 0;
        found.forEach(function (f) { chs.forEach(function (ch) {
          var p = housePick(f.c, ch); if (!p || inList(p.name, ch)) return;
          var i = (f.c.picks[ch] || []).indexOf(p);
          state.list.push({ cardId: f.c.id, cardName: f.c.name, name: p.name, photo: p.photo, price: p.price, chain: ch, status: null }); n++;
        }); });
        save("ss_list", state.list); updateChrome("search"); toast(n ? "Added " + n + " to My list" : "Already in My list");
        log("plan_add_all", { n: n, chains: chs });
      }
      if (add) add.onclick = function () {
        if (state.chain === "S" || state.chain === "K") return addFor([state.chain]);
        sheet('<h2>Where are you shopping today?</h2><p class="small">We\'ll add one package per item, from that store.</p>' +
          '<div class="fam"><button class="s" data-c="S"><span class="dot">S</span><span><strong>S Group</strong><small>' + CHAINS.S.stores + '</small></span></button>' +
          '<button class="k" data-c="K"><span class="dot">K</span><span><strong>K Group</strong><small>' + CHAINS.K.stores + '</small></span></button></div>',
          function (sh) { sh.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { clearSheet(); addFor([b.getAttribute("data-c")]); }; }); });
      };
      if (quiet !== true) log("plan", { items: items.length, found: found.map(function (f) { return f.c.id; }), missing: missing.slice(0, 20) });
    }
  }

  // ---------- info ----------
  function viewInfo() {
    $app.classList.remove("bare"); updateChrome("info");
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    $view.innerHTML =
      '<h1>About <em>PickRight</em></h1>' +
      '<p class="lead">Finnish labels and dozens of lookalike packages make simple shopping hard when you are new here. In our interviews, every newcomer had bought the wrong product at least once.</p>' +
      '<div class="group">' +
        '<a class="item" href="#" id="installRow"><span>📲 Add PickRight to your home screen</span><span>›</span></a>' +
        '<button class="item" id="storeRow"><span>🏪 Show picks for</span><span class="small">' + (state.chain === "B" ? "S + K" : CHAINS[state.chain] ? CHAINS[state.chain].short : "") + ' ›</span></button>' +
        '<button class="item" id="introRow"><span>👋 See the intro again</span><span>›</span></button>' +
      '</div>' +
      '<div class="sec-label">It happened to them</div>' +
      '<div class="stories">' + STORIES.map(function (st) { return '<div class="story"><span>' + st.icon + '</span><div><p>' + st.text + '</p><small>' + st.who + '</small></div></div>'; }).join("") + '</div>' +
      '<p class="small" style="margin:4px 0 0">Real stories from newcomers in Finland. Google Translate and AI were right there. It still happened.</p>' +
      '<div class="sec-label">FAQs</div>' +
      '<div class="group">' +
        '<details><summary>Can I buy things in PickRight?</summary><p>No. PickRight doesn\'t sell anything. My list is just a note to take to the store, and you buy there as usual.</p></details>' +
        '<details><summary>Can I trust the picks?</summary><p>Yes. Every product, Finnish word and price comes from photos we took ourselves in Prisma and K-Citymarket. The ✨ quick answers (AI) use only these cards, so they never invent products.</p></details>' +
        '<details><summary>What if the price in my store is different?</summary><p>Prices change with offers and between stores. Each card shows where and when we checked (Nov 2026). Use prices as a rough guide. The package you are looking for stays the same.</p></details>' +
        '<details><summary>Why S Group and K Group?</summary><p>S Group (Prisma, S-market, Alepa) and K Group (K-Market, K-Supermarket, K-Citymarket). Shops in the same family sell the same own brands. Lidl is not covered yet.</p></details>' +
        '<details><summary>Which products are covered?</summary><p>Everyday basics: milk, yogurt, quark, creams, butter, eggs, oats, flour, bread, oil, laundry and dishwashing products. More every month.</p></details>' +
        '<details><summary>Do I need an account?</summary><p>No account, no name, no phone number. We only count anonymous taps (like "Found it") to improve the cards.</p></details>' +
      '</div>' +
      '<div class="sec-label">Feedback</div>' +
      '<div class="group"><a class="item" href="mailto:' + CONTACT + '?subject=PickRight%20feedback"><span>✉️ ' + CONTACT + '</span><span>›</span></a></div>' +
      '<p class="small" style="text-align:center;margin-top:24px">Made by a newcomer, for newcomers in Finland.</p>';
    document.getElementById("storeRow").onclick = openStoreSheet;
    document.getElementById("introRow").onclick = function () { go("#/welcome"); };
    document.getElementById("installRow").onclick = function (e) {
      e.preventDefault();
      if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; log("install_prompt", {}); return; }
      sheet('<h2>Add to your home screen</h2>' +
        (isIOS ? '<p>In Safari, tap the <b>Share</b> button (square with an arrow), then <b>Add to Home Screen</b>.</p>'
               : '<p>In Chrome, tap the <b>⋮</b> menu, then <b>Add to Home screen</b> or <b>Install app</b>.</p>') +
        '<p class="small">PickRight then opens full-screen like any other app.</p><button class="btn wide" id="okInstall">Got it</button>',
        function (s) { s.querySelector("#okInstall").onclick = clearSheet; });
      log("install_help", { ios: isIOS });
    };
  }

  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; });

  // ---------- router ----------
  var cameFromApp = false;
  function route() {
    clearOverlays(); if (typeof resetTop === "function") resetTop();
    var h = location.hash || "#/";
    if (h.indexOf("#/welcome") === 0 || h.indexOf("#/about") === 0) return viewOnboarding(0);
    if (!state.onboarded) {
      if (h.indexOf("#/card/") === 0 || h.indexOf("#/search/") === 0) { state.onboarded = true; save("ss_onboarded", true); }  // shared link: open it straight away
      else { pendingRoute = null; return viewOnboarding(0); }
    }
    var m;
    if (h.indexOf("#/store") === 0) { viewHome(); return openStoreSheet(); }
    if ((m = h.match(/^#\/card\/([\w-]+)/))) return viewCard(m[1]);
    if ((m = h.match(/^#\/search\/(.*)$/))) return viewHome(decodeURIComponent(m[1]));
    if (h.indexOf("#/list") === 0) return viewList();
    if (h.indexOf("#/plan") === 0) return viewPlan();
    if (h.indexOf("#/info") === 0) return viewInfo();
    return viewHome();
  }
  var $home = document.getElementById("homeBtn"), homeHTML = $home.innerHTML;
  function resetTop() { $home.innerHTML = homeHTML; $home.classList.remove("backmode"); $home.onclick = function () { currentCat = "All"; go("#/"); }; }
  function backTop(label) {
    $home.innerHTML = '<span class="barrow">←</span><span class="btitle">' + esc(label) + '</span>'; $home.classList.add("backmode");
    $home.onclick = function () { if (cameFromApp) history.back(); else go("#/"); };
  }
  resetTop();
  document.getElementById("chainChip").onclick = openStoreSheet;
  window.addEventListener("hashchange", function () { cameFromApp = true; route(); });
  route();
  setTimeout(function () { if (state.onboarded) maybeNudge(60000); }, 900);
  if (/[?&]me=1/.test(location.search)) { save("ss_internal", true); }
  if (load("ss_internal", false) && !load("ss_internal_logged", false)) { save("ss_internal_logged", true); log("internal", {}); }
  if (!load("ss_seen_before", false)) { save("ss_seen_before", true); log("first_visit", { ref: document.referrer || "", qs: location.search || "" }); }
})();
