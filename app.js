(() => {
  const CARDS = window.CARDS || [];
  const SECTIONS = { 1: "Platform", 2: "Ingestion", 3: "Transformation", 4: "Lakeflow Jobs", 5: "CI/CD", 6: "Troubleshooting", 7: "Governance" };
  const EXAM_SIZE = 55;
  const KEY = "de-cards-v1";
  const $ = id => document.getElementById(id);
  const app = $("app");

  // known[id]: true = learned, false = missed, absent = not seen yet
  let state = { known: {}, hide: false };
  try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* corrupt or blocked storage */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const answerText = c => c.answer.map(i => c.options[i]).join(" + ");
  const highlight = c => {
    const words = c.trigger.slice().sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    // Split keeps the matches at odd positions, so each part can be escaped separately.
    return c.q.split(new RegExp(`(${words.join("|")})`, "gi")).map((s, i) => i % 2 ? `<mark>${esc(s)}</mark>` : esc(s)).join("");
  };
  const meta = c => `<div class="meta">${c.priority === 3 ? '<span class="star">★</span> ' : ""}${SECTIONS[c.section]} · ${esc(c.topic)}${c.repeat > 1 ? ` · ${c.repeat}× çıktı` : ""}</div>`;
  const detail = c => `<p>✓ ${esc(c.why)}</p><p>✗ <b>Tuzak:</b> ${esc(c.trap)}</p>${c.code ? `<pre>${esc(c.code)}</pre>` : ""}${c.check ? `<p class="warn">⚠ ${esc(c.check)}</p>` : ""}`;

  // "İşaretli cevap ... yanlış" notes record what the user got wrong; the other notes question the card itself.
  const wasWrong = c => /[İi]şaretli cevap/.test(c.check || "");
  const doubtful = c => !!c.check && (!wasWrong(c) || /unreadable|emin değil/i.test(c.check));

  function filtered() {
    const s = $("section").value, scope = $("scope").value;
    return CARDS.filter(c => (s === "all" || c.section === +s) &&
      (scope === "all" || (scope === "top" && c.priority === 3) || (scope === "todo" && state.known[c.id] !== true) || (scope === "wrong" && wasWrong(c)) || (scope === "check" && doubtful(c))));
  }
  function progress() {
    const n = CARDS.filter(c => state.known[c.id] === true).length;
    $("bar").style.width = `${CARDS.length ? n / CARDS.length * 100 : 0}%`;
    $("count").textContent = `${n}/${CARDS.length} biliyorum`;
  }
  function mark(c, ok) { state.known[c.id] = ok; save(); progress(); }
  const empty = () => { app.innerHTML = '<p class="empty">Bu filtrede kart yok.</p>'; };

  let onKey = null;

  function viewKeys() {
    const list = filtered();
    if (!list.length) return empty();
    app.innerHTML = `<div class="tools"><input id="search" type="search" placeholder="Ara" aria-label="Ara"><button class="btn" id="hide"></button></div><div id="list"></div>`;
    const draw = () => {
      const term = $("search").value.trim().toLowerCase();
      const hits = list.filter(c => [c.topic, c.q, c.key, ...c.trigger, ...c.options].join(" ").toLowerCase().includes(term));
      $("list").className = state.hide ? "hide" : "";
      $("hide").textContent = state.hide ? "Cevapları göster" : "Cevapları gizle";
      $("list").innerHTML = Object.keys(SECTIONS).map(s => {
        const cs = hits.filter(c => c.section === +s).sort((a, b) => b.priority - a.priority || b.repeat - a.repeat);
        return cs.length ? `<h2>${SECTIONS[s]} (${cs.length})</h2>` + cs.map(c =>
          `<details><summary>${c.priority === 3 ? '<span class="star">★</span> ' : ""}${doubtful(c) ? '<span class="warn">⚠</span> ' : ""}<b>${esc(c.topic)}:</b> ${esc(c.trigger.join(" + "))} → <span class="ans">${esc(answerText(c))}</span></summary><div class="body"><p>${highlight(c)}</p>${detail(c)}</div></details>`).join("") : "";
      }).join("") || '<p class="empty">Sonuç yok.</p>';
    };
    $("search").oninput = draw;
    $("hide").onclick = () => { state.hide = !state.hide; save(); draw(); };
    draw();
  }

  function viewCards() {
    // Missed cards first, then unseen, then known; important ones first within each group.
    const rank = c => state.known[c.id] === false ? 0 : state.known[c.id] === undefined ? 1 : 2;
    const queue = shuffle(filtered()).sort((a, b) => rank(a) - rank(b) || b.priority - a.priority);
    if (!queue.length) return empty();
    let open = false;
    const answer = ok => {
      const c = queue.shift();
      mark(c, ok);
      if (!ok) queue.splice(Math.min(4, queue.length), 0, c); // comes back a few cards later
      open = false; draw();
    };
    const draw = () => {
      const c = queue[0];
      if (!c) {
        onKey = null;
        app.innerHTML = '<div class="empty"><p>Bitti, hepsini bildin.</p><button class="btn main" id="again">Tekrar başla</button></div>';
        $("again").onclick = viewCards;
        return;
      }
      app.innerHTML = `<div class="box">${meta(c)}<p class="q">${highlight(c)}</p>${open
        ? `<p class="key">${esc(answerText(c))}</p><p><b>${esc(c.key)}</b></p>${detail(c)}<div class="actions"><button class="btn bad" id="no">Bilemedim (1)</button><button class="btn ok" id="yes">Bildim (2)</button></div>`
        : '<div class="actions"><button class="btn main" id="show">Cevabı göster (boşluk)</button></div>'}</div><p class="meta">${queue.length} kart kaldı</p>`;
      if (open) { $("no").onclick = () => answer(false); $("yes").onclick = () => answer(true); }
      else $("show").onclick = () => { open = true; draw(); };
    };
    onKey = k => {
      if (!open && k === " ") { open = true; draw(); return true; }
      if (open && (k === "1" || k === "2")) { answer(k === "2"); return true; }
    };
    draw();
  }

  function viewTest() {
    const qs = shuffle(filtered()).slice(0, EXAM_SIZE).map(c => ({ c, order: shuffle(c.options.map((_, i) => i)) }));
    if (!qs.length) return empty();
    let i = 0, right = 0, picked = [], done = false;
    const missed = [];
    const check = () => {
      const c = qs[i].c, ok = picked.length === c.answer.length && picked.every(p => c.answer.includes(p));
      done = true;
      if (ok) right++; else missed.push(c);
      mark(c, ok); draw();
    };
    const pick = o => {
      if (done || o === undefined) return;
      const multi = qs[i].c.answer.length > 1;
      picked = !multi ? [o] : picked.includes(o) ? picked.filter(p => p !== o) : [...picked, o];
      if (multi) draw(); else check();
    };
    const next = () => { i++; picked = []; done = false; draw(); scrollTo(0, 0); };
    const finish = () => {
      onKey = null;
      app.innerHTML = `<div class="box"><p class="q">${right}/${qs.length} doğru (%${Math.round(right / qs.length * 100)})</p><button class="btn main" id="again">Yeni test</button></div>${missed.length ? "<h2>Yanlışların</h2>" : ""}${missed.map(c => `<div class="box">${meta(c)}<p>${highlight(c)}</p><p class="key">${esc(answerText(c))}</p>${detail(c)}</div>`).join("")}`;
      $("again").onclick = viewTest;
    };
    const draw = () => {
      if (i >= qs.length) return finish();
      const { c, order } = qs[i], multi = c.answer.length > 1;
      app.innerHTML = `<div class="box">${meta(c)}<p class="q">${done ? highlight(c) : esc(c.q)}</p>${multi ? `<p class="meta">${c.answer.length} şık seç</p>` : ""}${order.map((o, n) =>
        `<button class="btn opt ${picked.includes(o) ? "sel" : ""} ${done ? c.answer.includes(o) ? "right" : picked.includes(o) ? "wrong" : "" : ""}" data-o="${o}" ${done ? "disabled" : ""}>${n + 1}. ${esc(c.options[o])}</button>`).join("")}${done
        ? `<p><b>${esc(c.key)}</b></p>${detail(c)}<div class="actions"><button class="btn main" id="next">Devam (Enter)</button></div>`
        : multi ? `<div class="actions"><button class="btn main" id="check" ${picked.length === c.answer.length ? "" : "disabled"}>Kontrol et (Enter)</button></div>` : ""}</div><p class="meta">Soru ${i + 1}/${qs.length} · ${right} doğru</p>`;
      app.querySelectorAll("[data-o]").forEach(b => { b.onclick = () => pick(+b.dataset.o); });
      if (done) $("next").onclick = next;
      else if (multi) $("check").onclick = check;
    };
    onKey = k => {
      if (k === "Enter" && done) { next(); return true; }
      if (k === "Enter" && qs[i].c.answer.length > 1 && picked.length === qs[i].c.answer.length) { check(); return true; }
      if (/^[1-9]$/.test(k)) { pick(qs[i].order[k - 1]); return true; }
    };
    draw();
  }

  const views = { "#keys": viewKeys, "#cards": viewCards, "#test": viewTest };
  function route() {
    const hash = views[location.hash] ? location.hash : "#keys";
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === hash));
    onKey = null;
    document.activeElement.blur(); // a focused link or select would swallow the shortcuts
    progress();
    views[hash]();
    scrollTo(0, 0);
  }

  $("section").innerHTML = '<option value="all">Tüm bölümler</option>' + Object.entries(SECTIONS).map(([n, s]) => `<option value="${n}">${s}</option>`).join("");
  $("section").onchange = $("scope").onchange = route;
  window.onhashchange = route;
  document.onkeydown = e => {
    // A focused control handles its own keys; otherwise Enter would fire twice.
    if (!onKey || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT)$/.test(e.target.tagName)) return;
    if (/^(BUTTON|A)$/.test(e.target.tagName) && (e.key === "Enter" || e.key === " ")) return;
    if (onKey(e.key)) e.preventDefault();
  };
  route();
})();
