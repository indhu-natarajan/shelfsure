(function () {
  "use strict";

  var CARDS = window.CARDS || [];
  var SEEN = window.SEEN || {};
  var CHAINS = {
    K: { short: "K Group", stores: "K-Citymarket · K-Market · K-Supermarket", own: "Pirkka" },
    S: { short: "S Group", stores: "Prisma · S-market · Alepa", own: "Coop · Xtra · Kotimaista" }
  };
  var ROLE_LABEL = { pick: "Everyday pick", budget: "Budget pick", option: "Also good" };

  // ---------- storage (safe) ----------
  function load(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
  }
  function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  var state = {
    chain: load("ss_chain", null),
    list: load("ss_list", []),          // [{cardId, name, photo, price, chain, status}]
    session: load("ss_session", null)
  };
  if (!state.session) { state.session = Math.random().toString(36).slice(2, 10); save("ss_session", state.session); }

  // ---------- logging (real usage data; optional backend) ----------
  function log(type, data) {
    try {
      var body = JSON.stringify({ type: type, session: state.session, chain: state.chain, data: data || {} });
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/log", new Blob([body], { type: "application/json" }));
      } else {
        fetch("/api/log", { method: "POST", headers: { "Content-Type": "application/json" }, body: body }).catch(function () {});
      }
    } catch (e) {}
  }

  // ---------- helpers ----------
  var $view = document.getElementById("view");
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function img(id) { return "img/" + id + ".jpg"; }
  function card(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1800);
  }
  function go(hash) { location.hash = hash; }
  function updateTop() {
    document.getElementById("listCount").textContent = state.list.length;
    var chip = document.getElementById("chainChip");
    chip.textContent = state.chain ? CHAINS[state.chain].short + " ▾" : "Choose store";
  }

  // ---------- search ----------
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
        else if (nq.length > 2 && a.indexOf(nq) >= 0) score += 6;
      });
      var hay = (" " + norm(names.join(" ") + " " + c.words.map(function (w) { return w.join(" "); }).join(" ")) + " ");
      qWords.forEach(function (w) { if (hay.indexOf(" " + w + " ") >= 0) score += 1.5; });
      if (score > 0) out.push({ card: c, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    if (!out.length) return [];
    var top = out[0].score;
    return out.filter(function (o) { return o.score >= top * 0.3; }).slice(0, 6).map(function (o) { return o.card; });
  }

  function askAI(q) {
    var catalogue = CARDS.map(function (c) { return { id: c.id, name: c.name, fi: c.fi, aliases: c.aliases.slice(0, 8) }; });
    return fetch("/api/ask", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, chain: state.chain, catalogue: catalogue })
    }).then(function (r) { if (!r.ok) throw new Error("no ai"); return r.json(); });
  }

  // ---------- views ----------
  var CONTACT = "schedules.fin@gmail.com";
  function viewLanding() {
    $view.innerHTML =
      '<div class="hero">' +
      '<p class="eyebrow">For newcomers in Finland</p>' +
      '<h1>Know exactly which one to pick — before you reach the Finnish shelf.</h1>' +
      '<p class="lead">Real photos of the packages in Prisma and K-Citymarket, the Finnish words printed on them, and which one to take.</p>' +
      '<button class="btn big" id="openApp">Open the app →</button>' +
      '<p class="seen">Free · no sign-up · works on your phone</p>' +
      '</div>' +
      '<h2>Why this exists</h2>' +
      '<p>Labels are in Finnish and every shelf has many similar-looking versions. In our interviews, <b>6 out of 6</b> newcomers had bought the wrong one — fat-free milk that burns when boiled, potato starch instead of corn starch, the wrong drain cleaner. Translators give words, not the right package.</p>' +
      '<h2>How it works</h2>' +
      '<div class="steps">' +
      '<div class="step"><b>1</b><div><strong>Pick your store</strong><br>S Group (Prisma, S-market, Alepa) or K Group (K-Citymarket, K-Market).</div></div>' +
      '<div class="step"><b>2</b><div><strong>Type what you need</strong><br>In English — “cooking cream”, “milk for chai”.</div></div>' +
      '<div class="step"><b>3</b><div><strong>See the real package</strong><br>Finnish words to look for, an everyday and a budget pick, and what not to confuse it with.</div></div>' +
      '<div class="step"><b>4</b><div><strong>Shop with your list</strong><br>Match the photos in the store and tap “Found it”.</div></div>' +
      '</div>' +
      '<h2>Questions</h2>' +
      '<details><summary>Is the AI making things up?</summary><p>No. The AI only helps match what you type to our product cards. Every product, word and price on a card comes from a photo we took in the store.</p></details>' +
      '<details><summary>Are prices up to date?</summary><p>Each price shows the store and date we saw it. Prices change, so treat them as a guide.</p></details>' +
      '<details><summary>Do you collect my data?</summary><p>No account, no name, no phone number. We only count anonymous taps (like “Found it”) to improve the cards.</p></details>' +
      '<details><summary>Which products are covered?</summary><p>Everyday basics: milk, yogurt, quark, creams, butter, eggs, oats, flour, bread, oil, laundry and dishwashing products. More coming.</p></details>' +
      '<p class="seen" style="margin-top:24px">Made by a newcomer, for newcomers. Feedback: <a href="mailto:' + CONTACT + '?subject=ShelfSure%20feedback">' + CONTACT + '</a></p>';
    document.getElementById("openApp").onclick = function () {
      save("ss_seen_landing", true); log("open_app_from_landing", {});
      go(state.chain ? "#/" : "#/store");
    };
    log("view_landing", {});
  }

  function viewStore() {
    $view.innerHTML =
      '<h1>Where do you shop?</h1>' +
      '<p class="lead">Store brands and prices differ between the two big chains. You can change this any time.</p>' +
      '<div class="chains">' +
      '<button class="chain s" data-c="S"><strong>S Group</strong><small>' + CHAINS.S.stores + '<br>Own brands: ' + CHAINS.S.own + '</small></button>' +
      '<button class="chain k" data-c="K"><strong>K Group</strong><small>' + CHAINS.K.stores + '<br>Own brand: ' + CHAINS.K.own + '</small></button>' +
      '</div>';
    $view.querySelectorAll(".chain").forEach(function (b) {
      b.onclick = function () {
        state.chain = b.getAttribute("data-c"); save("ss_chain", state.chain); updateTop();
        log("choose_chain", { chain: state.chain });
        var next = pendingRoute; pendingRoute = null;
        go(next || "#/");
      };
    });
  }

  var currentCat = "All";
  function viewHome(q) {
    var cats = ["All"]; CARDS.forEach(function (c) { if (cats.indexOf(c.category) < 0) cats.push(c.category); });
    var results = q ? localSearch(q) : CARDS.filter(function (c) { return currentCat === "All" || c.category === currentCat; });
    $view.innerHTML =
      '<h1>What do you need?</h1>' +
      '<p class="lead">Type it in English — see the real package, the Finnish words on it, and which one to pick.</p>' +
      '<form class="search" id="sform"><input id="q" type="search" autocomplete="off" placeholder="e.g. milk, cream for curry, dish soap" value="' + esc(q || "") + '"><button>Find</button></form>' +
      '<p class="hint">Try: <a href="#/search/cooking%20cream">cooking cream</a> · <a href="#/search/milk%20for%20chai">milk for chai</a> · <a href="#/search/overnight%20oats">overnight oats</a> · <a href="#/search/rinse%20aid">rinse aid</a></p>' +
      '<div id="answer"></div>' +
      (q ? '' : '<div class="cats">' + cats.map(function (c) { return '<button data-cat="' + esc(c) + '" class="' + (c === currentCat ? "on" : "") + '">' + esc(c) + '</button>'; }).join("") + '</div>') +
      '<div class="grid" id="grid">' + tiles(results) + '</div>' +
      (q && !results.length ? '<div class="empty" id="none">Not in our cards yet. We\'ve noted it — thanks!<br><br><a href="#/">See all products</a></div>' : '');
    document.getElementById("sform").onsubmit = function (e) {
      e.preventDefault(); var v = document.getElementById("q").value.trim();
      go(v ? "#/search/" + encodeURIComponent(v) : "#/");
    };
    $view.querySelectorAll("[data-cat]").forEach(function (b) { b.onclick = function () { currentCat = b.getAttribute("data-cat"); viewHome(); }; });
    bindTiles();
    if (q) {
      document.getElementById("answer").innerHTML = '<div class="ai thinking"><div class="ai-head">✨ AI helper</div><div class="ai-body"><span class="dots"><i></i><i></i><i></i></span> Checking our cards…</div></div>';
      log("search", { q: q, local_hits: results.slice(0, 3).map(function (c) { return c.id; }) });
      askAI(q).then(function (res) {
        if (!res || !res.reply) { document.getElementById("answer").innerHTML = ""; return; }
        var ids = (res.ids || []).filter(card);
        document.getElementById("answer").innerHTML = '<div class="ai"><div class="ai-head">✨ AI helper</div><div class="ai-body">' + esc(res.reply) + '</div><div class="ai-foot">Answered only from our checked product cards — no guessing.</div></div>';
        if (ids.length) {
          var merged = ids.map(card);
          results.forEach(function (c) { if (merged.indexOf(c) < 0) merged.push(c); });
          document.getElementById("grid").innerHTML = tiles(merged);
          var none = document.getElementById("none"); if (none) none.remove();
          bindTiles();
        }
        log("ai_answer", { q: q, ids: ids });
      }).catch(function () { var a = document.getElementById("answer"); if (a) a.innerHTML = ""; });
    }
  }
  function tiles(list) {
    return list.map(function (c) {
      return '<button class="tile" data-card="' + c.id + '"><img loading="lazy" src="' + img(c.hero) + '" alt="' + esc(c.name) + '"><div><strong>' + esc(c.name) + '</strong><small>' + esc(c.fi) + '</small></div></button>';
    }).join("");
  }
  function bindTiles() {
    $view.querySelectorAll("[data-card]").forEach(function (b) { b.onclick = function () { go("#/card/" + b.getAttribute("data-card")); }; });
  }

  function inList(name) { return state.list.some(function (l) { return l.name === name && l.chain === state.chain; }); }

  function viewCard(id) {
    var c = card(id); if (!c) return go("#/");
    var chain = state.chain || "S";
    var picks = c.picks[chain] || [];
    log("open_card", { id: id });
    var h = '<button class="back" onclick="history.back()">← Back</button>' +
      '<div class="card-head"><div><h1>' + esc(c.name) + '</h1><div class="fi">In Finnish: <strong>' + esc(c.fi) + '</strong></div></div></div>' +
      '<div class="summary">' + esc(c.summary) + '</div>';
    h += '<h2>Look for these words</h2><table class="words">' + c.words.map(function (w) { return '<tr><td>' + esc(w[0]) + '</td><td>' + esc(w[1]) + '</td></tr>'; }).join("") + '</table>';
    h += '<h2>Which one to pick · ' + esc(CHAINS[chain].short) + '</h2>';
    h += picks.map(function (p, i) {
      return '<div class="pick">' + (p.photo ? '<img src="' + img(p.photo) + '" alt="' + esc(p.name) + '" data-zoom="' + p.photo + '">' : '<div class="noimg">No photo yet</div>') +
        '<div class="body"><span class="badge ' + p.role + '">' + ROLE_LABEL[p.role] + '</span>' +
        '<div class="name">' + esc(p.name) + '</div>' +
        '<div class="price">' + esc(p.price || "") + '</div>' +
        (p.note ? '<div class="note">' + esc(p.note) + '</div>' : '') +
        '<button class="add ' + (inList(p.name) ? "added" : "") + '" data-add="' + i + '">' + (inList(p.name) ? "✓ In my list" : "+ Add to my list") + '</button>' +
        '</div></div>';
    }).join("");
    h += '<p class="seen">Prices seen at ' + esc(SEEN[chain] || "") + '. Brands like Valio, Arla, Elovena, LV are sold in both chains.</p>';
    var OTHER = chain === "S" ? /\b(pirkka|k-menu)\b/i : /\b(coop|xtra|kotimaista)\b/i;
    var looks = (c.lookalikes || []).filter(function (l) { return !OTHER.test(l.name); });
    if (looks.length) {
      h += '<h2>⚠️ Don\'t confuse with</h2>' + looks.map(function (l) {
        return '<div class="look">' + (l.photo ? '<img src="' + img(l.photo) + '" alt="' + esc(l.name) + '" data-zoom="' + l.photo + '">' : '') +
          '<div><div class="name">' + esc(l.name) + '</div><div class="why">' + esc(l.why) + '</div></div></div>';
      }).join("");
    }
    if (c.tips && c.tips.length) h += '<h2>Good to know</h2><ul class="tips">' + c.tips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ul>';
    h += '<div class="share"><p><b>Know someone who just moved to Finland?</b></p><button class="btn" id="shareBtn">Share this card</button></div>';
    $view.innerHTML = h;
    document.getElementById("shareBtn").onclick = function () {
      var url = location.origin + "/#/card/" + c.id;
      var text = c.name + " in Finnish stores = " + c.fi + ". See which one to pick — found with ShelfSure, for newcomers in Finland:";
      log("share_card", { id: c.id });
      if (navigator.share) { navigator.share({ title: "ShelfSure — " + c.name, text: text, url: url }).catch(function () {}); }
      else { window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank"); }
    };
    window.scrollTo(0, 0);
    $view.querySelectorAll("[data-add]").forEach(function (b) {
      b.onclick = function () {
        var p = picks[+b.getAttribute("data-add")];
        if (inList(p.name)) {
          state.list = state.list.filter(function (l) { return !(l.name === p.name && l.chain === state.chain); });
          b.classList.remove("added"); b.textContent = "+ Add to my list";
          log("remove_from_list", { id: c.id, name: p.name });
        } else {
          state.list.push({ cardId: c.id, cardName: c.name, name: p.name, photo: p.photo, price: p.price, chain: state.chain, status: null });
          b.classList.add("added"); b.textContent = "✓ In my list"; toast("Added to My list");
          log("add_to_list", { id: c.id, name: p.name, role: p.role });
        }
        save("ss_list", state.list); updateTop();
      };
    });
    $view.querySelectorAll("[data-zoom]").forEach(function (im) {
      im.onclick = function () {
        var z = document.createElement("div"); z.className = "zoom";
        z.innerHTML = '<img src="' + img(im.getAttribute("data-zoom")) + '" alt="">';
        z.onclick = function () { z.remove(); }; document.body.appendChild(z);
      };
    });
  }

  function viewList() {
    var items = state.list.filter(function (l) { return l.chain === state.chain; });
    var h = '<h1>My list</h1><p class="lead">Show this in the store and match the photos. After shopping, tell us how it went — it helps the next newcomer.</p>';
    if (!items.length) {
      h += '<div class="empty">Your list is empty.<br><br><a class="btn" href="#/">Find products</a></div>';
    } else {
      h += items.map(function (l) {
        var idx = state.list.indexOf(l);
        return '<div class="li">' + (l.photo ? '<img src="' + img(l.photo) + '" alt="">' : '') +
          '<div class="body"><div><strong>' + esc(l.name) + '</strong></div><div class="seen">' + esc(l.cardName) + ' · ' + esc(l.price || "") + '</div>' +
          '<div class="status">' +
          '<button class="found ' + (l.status === "found" ? "on" : "") + '" data-st="found" data-i="' + idx + '">✓ Found it</button>' +
          '<button class="notfound ' + (l.status === "notfound" ? "on" : "") + '" data-st="notfound" data-i="' + idx + '">Couldn\'t find</button>' +
          '<button class="wrong ' + (l.status === "wrong" ? "on" : "") + '" data-st="wrong" data-i="' + idx + '">Bought wrong one</button>' +
          '</div></div><button class="rm" data-rm="' + idx + '" aria-label="Remove">×</button></div>';
      }).join("");
      h += '<h2>Anything confusing?</h2><p class="seen">Your feedback goes straight to the maker. Or email <a href="mailto:' + CONTACT + '?subject=ShelfSure%20feedback">' + CONTACT + '</a></p><textarea id="fb" placeholder="Optional — e.g. the price was different, I couldn\'t find it…"></textarea>' +
        '<p><button class="btn" id="sendFb">Send feedback</button> <button class="btn ghost" id="clear">Clear list</button></p>';
    }
    $view.innerHTML = h;
    $view.querySelectorAll("[data-st]").forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute("data-i"); var st = b.getAttribute("data-st");
        state.list[i].status = state.list[i].status === st ? null : st; save("ss_list", state.list);
        log("shelf_result", { id: state.list[i].cardId, name: state.list[i].name, result: state.list[i].status });
        viewList();
      };
    });
    $view.querySelectorAll("[data-rm]").forEach(function (b) {
      b.onclick = function () { state.list.splice(+b.getAttribute("data-rm"), 1); save("ss_list", state.list); updateTop(); viewList(); };
    });
    var s = document.getElementById("sendFb");
    if (s) s.onclick = function () {
      var t = document.getElementById("fb").value.trim(); if (!t) return toast("Write a few words first");
      log("feedback", { text: t.slice(0, 1000) }); document.getElementById("fb").value = ""; toast("Thank you! 🙏");
    };
    var cl = document.getElementById("clear");
    if (cl) cl.onclick = function () { state.list = state.list.filter(function (l) { return l.chain !== state.chain; }); save("ss_list", state.list); updateTop(); viewList(); };
  }

  // ---------- router ----------
  var pendingRoute = null;
  function route() {
    updateTop();
    var h = location.hash || "#/";
    if (h.indexOf("#/about") === 0) return viewLanding();
    if (!state.chain && h.indexOf("#/store") !== 0) {
      if (h.indexOf("#/card/") === 0 || h.indexOf("#/search/") === 0) { pendingRoute = h; return viewStore(); }
      return viewLanding();
    }
    var m;
    if (h.indexOf("#/store") === 0) return viewStore();
    if ((m = h.match(/^#\/card\/([\w-]+)/))) return viewCard(m[1]);
    if ((m = h.match(/^#\/search\/(.*)$/))) return viewHome(decodeURIComponent(m[1]));
    if (h.indexOf("#/list") === 0) return viewList();
    return viewHome();
  }
  document.getElementById("homeBtn").onclick = function () { currentCat = "All"; go("#/"); };
  document.getElementById("chainChip").onclick = function () { go("#/store"); };
  document.getElementById("listBtn").onclick = function () { go("#/list"); };
  window.addEventListener("hashchange", route);
  route();
  if (!load("ss_seen_before", false)) { save("ss_seen_before", true); log("first_visit", { ref: document.referrer || "" }); }
})();
