(() => {
  const EXAMS = window.EXAMS || [];
  const CURRENT = "exam-current";
  // The first exam keeps its old key, so earlier progress is not lost.
  const storageKey = id => id === "databricks-de-associate" ? "de-cards-v1" : `cards-${id}`;
  const $ = id => document.getElementById(id);
  const app = $("app");
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };

  // known[id]: true = learned, false = missed, absent = not seen yet. first[id]: result of the first try, never changed.
  function loadState(id) {
    const s = { known: {}, hide: false };
    try { Object.assign(s, JSON.parse(read(storageKey(id)))); } catch (e) { /* corrupt storage */ }
    s.first = s.first || { ...s.known }; // progress saved before first tries were recorded
    return s;
  }
  let exam = null, CARDS = [], SECTIONS = {}, state;
  const save = () => write(storageKey(exam.id), JSON.stringify(state));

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

  const row = c => `<details><summary>${c.priority === 3 ? '<span class="star">★</span> ' : ""}${doubtful(c) ? '<span class="warn">⚠</span> ' : ""}<b>${esc(c.topic)}:</b> ${esc(c.trigger.join(" + "))} → <span class="ans">${esc(answerText(c))}</span></summary><div class="body"><p>${highlight(c)}</p>${detail(c)}</div></details>`;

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
  function mark(c, ok) { state.known[c.id] = ok; if (!(c.id in state.first)) state.first[c.id] = ok; save(); progress(); }
  const empty = () => { app.innerHTML = '<p class="empty">Bu filtrede kart yok.</p>'; };

  let onKey = null;

  let timer = null;

  function twoOptions(c) {
    const any = a => a[Math.floor(Math.random() * a.length)];
    const wrong = c.options.filter((o, i) => !c.answer.includes(i) && !o.includes("[unreadable]")).sort((a, b) => a.length - b.length);
    const short = wrong.filter(o => o.length <= 60);
    return shuffle([{ text: c.options[any(c.answer)], ok: true }, { text: short.length ? any(short) : wrong[0], ok: false }]);
  }

  function viewGame() {
    const ROUND = 10;
    const all = filtered();
    if (!all.length) return empty();
    const left = all.filter(c => state.known[c.id] !== true);
    const rank = c => (state.known[c.id] === false || wasWrong(c) ? 2 : 0) + (c.priority === 3 ? 1 : 0);
    const queue = shuffle(left.length ? left : all).sort((a, b) => rank(b) - rank(a));
    let n = 0, right = 0, combo = 0, opts, chosen, missed = [];

    const deal = () => { chosen = null; opts = twoOptions(queue[0]); draw(); };
    const pick = o => {
      if (chosen || !o) return;
      const c = queue.shift();
      chosen = o; n++;
      mark(c, o.ok);
      if (o.ok) { right++; combo++; }
      else { combo = 0; missed.push(c); queue.splice(Math.min(4, queue.length), 0, c); }
      draw(c);
      if (o.ok && !doubtful(c)) timer = setTimeout(next, 900);
    };
    const next = () => { clearTimeout(timer); if (n >= ROUND || !queue.length) summary(); else deal(); };
    const start = () => { n = right = 0; missed = []; deal(); };
    const summary = () => {
      const more = queue.length;
      app.innerHTML = `<div class="box game"><p class="hint">${right}/${n}</p><p class="meta">${more ? `${more} kart kaldı` : "Hepsi bitti"}</p>${[...new Set(missed)].map(c => `<p class="miss">${esc(c.key)}</p>`).join("")}<div class="actions"><button class="btn main" id="go">${more ? "Sonraki tur" : "Baştan oyna"}</button></div></div>`;
      const go = more ? start : viewGame;
      $("go").onclick = go;
      onKey = k => { if (k === " " || k === "Enter") { go(); return true; } };
    };
    const draw = (c = queue[0]) => {
      app.innerHTML = `<div class="dots">${Array.from({ length: ROUND }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>
        <div class="box game"><p class="meta">${esc(c.topic)}${combo > 1 ? ` · <b class="star">🔥 ${combo}</b>` : ""}</p><p class="hint">${esc(c.short || c.q).replace(/\b(NOT|INCORRECT)\b/g, '<b class="neg">$1</b>')}</p>${opts.map((o, i) =>
          `<button class="btn pick ${chosen ? o.ok ? "right" : o === chosen ? "wrong" : "" : ""}" data-i="${i}" ${chosen ? "disabled" : ""}>${esc(o.text)}</button>`).join("")}${chosen
          ? `<div class="after">${chosen.ok ? "" : `<p>${esc(c.why)}</p>`}${doubtful(c) ? `<p class="warn">⚠ ${esc(c.check)}</p>` : ""}${chosen.ok && !doubtful(c) ? "" : '<button class="btn main" id="next">Devam</button>'}</div>` : ""}</div>`;
      app.querySelectorAll("[data-i]").forEach(b => { b.onclick = () => pick(opts[+b.dataset.i]); });
      if ($("next")) $("next").onclick = next;
      onKey = k => {
        if (chosen && (k === " " || k === "Enter")) { next(); return true; }
        if (!chosen && (k === "1" || k === "2")) { pick(opts[k - 1]); return true; }
      };
    };
    start();
  }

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
          row(c)).join("") : "";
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
    const qs = shuffle(filtered()).slice(0, exam.size).map(c => ({ c, order: shuffle(c.options.map((_, i) => i)) }));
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

  function viewMissed() {
    const s = $("section").value;
    const cards = CARDS.filter(c => s === "all" || c.section === +s);
    const group = (title, list) => list.length ? `<h2>${title} (${list.length})</h2>` + list.map(row).join("") : "";
    const missed = cards.filter(c => state.first[c.id] === false);
    app.innerHTML = group("İlk denemede yanlış, hâlâ bilmiyorsun", missed.filter(c => state.known[c.id] !== true)) +
      group("İlk denemede yanlış, artık biliyorsun", missed.filter(c => state.known[c.id] === true)) +
      group("Deneme sınavında yanlış işaretlediklerin", cards.filter(c => wasWrong(c) && !missed.includes(c))) ||
      '<p class="empty">Henüz yanlışın yok.</p>';
  }

  function viewExams() {
    app.innerHTML = `<h1>Sınav seç</h1><div class="exams">${EXAMS.map((e, i) => {
      const known = loadState(e.id).known;
      return `<button class="btn exam" data-i="${i}">${e.logo ? `<img src="${esc(e.logo)}" alt="">` : ""}<b>${esc(e.title)}</b><span class="meta">${e.cards.filter(c => known[c.id] === true).length}/${e.cards.length} biliyorum</span></button>`;
    }).join("")}</div>`;
    app.querySelectorAll("[data-i]").forEach(b => { b.onclick = () => {
      openExam(EXAMS[b.dataset.i]);
      if (location.hash === "#game") route(); else location.hash = "#game";
    }; });
  }

  function openExam(e) {
    exam = e; CARDS = e.cards; SECTIONS = e.sections; state = loadState(e.id);
    write(CURRENT, e.id);
    document.title = `${e.title} – Hızlı Tekrar`;
    $("exam").innerHTML = `${e.logo ? `<img src="${esc(e.logo)}" alt="">` : ""}<b>${esc(e.title)}</b><span>Değiştir</span>`;
    $("section").innerHTML = '<option value="all">Tüm bölümler</option>' + Object.entries(SECTIONS).map(([n, s]) => `<option value="${n}">${esc(s)}</option>`).join("");
    $("scope").value = "all";
  }

  const views = { "#game": viewGame, "#keys": viewKeys, "#cards": viewCards, "#test": viewTest, "#missed": viewMissed };
  function route() {
    const picking = !exam || location.hash === "#exams";
    const hash = picking ? "#exams" : views[location.hash] ? location.hash : "#game";
    document.querySelector("header").hidden = picking;
    $("scope").hidden = hash === "#missed"; // that page has its own scope
    document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === hash));
    onKey = null;
    clearTimeout(timer);
    document.activeElement.blur(); // a focused link or select would swallow the shortcuts
    if (picking) viewExams(); else { progress(); views[hash](); }
    scrollTo(0, 0);
  }

  const last = EXAMS.find(e => e.id === read(CURRENT));
  if (last) openExam(last);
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
