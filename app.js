(function () {
  "use strict";
  const QB = (window.QB || []).filter(q => q && q.options && q.options.length);
  // Every question carries a source. Bank questions without one are original (generated) items written against the official guide.
  const GUIDE = { url: "https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf", version: "2026-05", guide: "2026-08" };
  QB.forEach(q => { q.source = Object.assign({ type: "generated", basis: GUIDE.guide, examVersion: GUIDE.version }, q.source || {}); });
  const BY_ID = Object.fromEntries(QB.map(q => [q.id, q]));
  const EXAM_SIZE = 45, EXAM_MIN = 90, PASS = 70;

  const SECTIONS = {
    1: { w: 6, en: "Databricks Intelligence Platform", tr: "Databricks Intelligence Platform" },
    2: { w: 21, en: "Data Ingestion and Loading", tr: "Veri Alımı ve Yükleme" },
    3: { w: 22, en: "Data Transformation and Modeling", tr: "Veri Dönüşümü ve Modelleme" },
    4: { w: 16, en: "Working with Lakeflow Jobs", tr: "Lakeflow Jobs ile Çalışma" },
    5: { w: 10, en: "Implementing CI/CD", tr: "CI/CD Uygulama" },
    6: { w: 10, en: "Troubleshooting, Monitoring & Optimization", tr: "Sorun Giderme, İzleme ve Optimizasyon" },
    7: { w: 15, en: "Governance and Security", tr: "Yönetişim (Governance) ve Güvenlik" }
  };

  const I18N = {
    tr: {
      "nav.home": "Panel", "nav.exam": "Deneme Sınavı", "nav.practice": "Pratik", "nav.mistakes": "Hatalarım", "nav.notes": "Özet Notlar", "nav.plan": "10 Günlük Plan",
      footer: "Orijinal pratik sorular — resmi sınav rehberi (sınav sürümü 4 Mayıs 2026, rehber 6 Ağustos 2026) hedeflerine göre hazırlanmıştır. Gerçek sınav soruları değildir. İlerlemen yalnızca bu tarayıcıda saklanır.",
      heroTitle: "Databricks Certified Data Engineer Associate", heroSub: "Gerçek sınav formatında deneme: 45 soru · 90 dakika · resmi bölüm ağırlıkları",
      startExam: "Deneme sınavına başla", quickPractice: "Hızlı pratik (10 soru)", weakPractice: "Zayıf konularımı çalış",
      daysLeft: "Sınava kalan gün", setDate: "Sınav tarihi", bank: "Soru bankası", attempts: "Deneme sayısı", bestScore: "En iyi skor", lastScore: "Son skor", accuracy: "Genel doğruluk", answered: "Cevaplanan",
      readiness: "Bölüm bazında hazırlık", sectionCol: "Bölüm", weightCol: "Ağırlık", accCol: "Doğruluk", seenCol: "Görülen",
      history: "Deneme geçmişi", noHistory: "Henüz deneme yok. İlk denemeni çöz, nerede durduğunu gör.", date: "Tarih", score: "Skor", result: "Sonuç", passed: "GEÇTİ", failed: "KALDI",
      q: "Soru", of: "/", flag: "İşaretle", unflag: "İşareti kaldır", prev: "← Önceki", next: "Sonraki →", finish: "Sınavı bitir", navigator: "Soru haritası",
      legAns: "Cevaplandı", legFlag: "İşaretli", legCur: "Şu anki", submitTitle: "Sınavı bitirmek istiyor musun?", submitBody: "{u} soru boş, {f} soru işaretli.", cancel: "Vazgeç", confirm: "Bitir",
      timeUp: "Süre doldu! Sınav otomatik teslim edildi.", resume: "Yarım kalan bir sınavın var.", resumeBtn: "Devam et", discard: "Sil",
      examIntro: "Gerçek sınav gibi: 45 puanlı soru, 90 dakika, cevaplar sınav sonunda gösterilir. Sorular resmi bölüm ağırlıklarına göre seçilir; önce hiç görmediğin ve yanlış yaptığın sorular önceliklidir.",
      examRules: ["Geri dönüp cevap değiştirebilirsin; emin olmadığın soruları işaretle.", "Gerçek sınavda geçme notu açıklanmıyor; burada hedef %70 ve üzeri.", "Klavye: 1-5 / A-E seçer, ← → gezinir, F işaretler."],
      begin: "Başla", yourScore: "Skorun", target: "Hedef ≥ %70", bySection: "Bölüm sonuçları", review: "Cevap incelemesi", onlyWrong: "Sadece yanlış/boş", all: "Tümü",
      yourAns: "Senin cevabın", correctAns: "Doğru cevap", unanswered: "Boş", explanation: "Açıklama", docs: "Dokümantasyon", retryWrong: "Yanlışları tekrar çöz", newExam: "Yeni deneme", toHome: "Panele dön",
      weakTitle: "En zayıf bölümlerin", weakNone: "Harika — tüm bölümlerde %70 üzerindesin.",
      practiceTitle: "Pratik modu", practiceSub: "Her sorudan sonra anında doğru cevap ve açıklama.", sections: "Bölümler", count: "Soru sayısı", source: "Kaynak", srcAll: "Tüm sorular", srcUnseen: "Hiç görmediklerim", srcWrong: "Yanlış yaptıklarım", srcWeak: "Akıllı (zayıf konular ağırlıklı)", start: "Başla", selAll: "Tümünü seç",
      check: "Kontrol et", correct: "Doğru!", wrong: "Yanlış.", done: "Pratik bitti", noQ: "Bu seçimle soru bulunamadı.",
      mistakesTitle: "Hatalarım", mistakesSub: "Yanlış yaptığın sorular. Bir soruyu art arda 2 kez doğru yapınca listeden çıkar.", noMistakes: "Hata listen boş. 🎉", practiceMistakes: "Bunları pratik et", times: "kez yanlış", reset: "Tüm ilerlemeyi sıfırla", resetQ: "Tüm ilerleme silinsin mi?",
      notesTitle: "Özet notlar (cheat sheet)", planTitle: "10 günlük çalışma planı", planSub: "Her gün: notları oku → o bölümden pratik → hatalarını incele. Tamamladığın günü işaretle.", markDone: "Tamamlandı", practiceThis: "Bu bölümü çalış",
      "nav.about": "Sınav & Kaynaklar",
      srcGen: "Üretilmiş soru", srcPast: "Çıkmış soru", srcSample: "Resmi örnek soru",
      srcGenLong: "Orijinal soru — Claude tarafından resmi sınav rehberine göre üretildi", srcPastLong: "Çıkmış soru", srcSampleLong: "Databricks resmi örnek sorusu",
      srcBasis: "Dayanak", srcGuide: "Resmi sınav rehberi", srcObjective: "Bölüm {n} hedefleri", srcExamVer: "sınav sürümü", srcDocs: "Konu dokümanı", srcLabel: "Kaynak",
      months: ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"],
      topic: "Konu", diff: { easy: "kolay", medium: "orta", hard: "zor" }, sec: "Bölüm", noBank: "Soru bankası yüklenemedi."
    },
    en: {
      "nav.home": "Dashboard", "nav.exam": "Mock Exam", "nav.practice": "Practice", "nav.mistakes": "My Mistakes", "nav.notes": "Cheat Sheet", "nav.plan": "10-Day Plan",
      footer: "Original practice questions written against the official exam guide objectives (exam version May 4 2026, guide Aug 6 2026). Not actual exam questions. Progress is stored only in this browser.",
      heroTitle: "Databricks Certified Data Engineer Associate", heroSub: "Real-format simulation: 45 questions · 90 minutes · official section weights",
      startExam: "Start mock exam", quickPractice: "Quick practice (10 Qs)", weakPractice: "Drill my weak areas",
      daysLeft: "Days until exam", setDate: "Exam date", bank: "Question bank", attempts: "Attempts", bestScore: "Best score", lastScore: "Last score", accuracy: "Overall accuracy", answered: "Answered",
      readiness: "Readiness by section", sectionCol: "Section", weightCol: "Weight", accCol: "Accuracy", seenCol: "Seen",
      history: "Attempt history", noHistory: "No attempts yet. Take your first mock exam to see where you stand.", date: "Date", score: "Score", result: "Result", passed: "PASS", failed: "FAIL",
      q: "Question", of: "/", flag: "Flag", unflag: "Unflag", prev: "← Previous", next: "Next →", finish: "Finish exam", navigator: "Question map",
      legAns: "Answered", legFlag: "Flagged", legCur: "Current", submitTitle: "Submit the exam?", submitBody: "{u} unanswered, {f} flagged.", cancel: "Cancel", confirm: "Submit",
      timeUp: "Time is up! The exam was submitted automatically.", resume: "You have an unfinished exam.", resumeBtn: "Resume", discard: "Discard",
      examIntro: "Like the real thing: 45 scored questions, 90 minutes, answers revealed at the end. Questions follow the official section weights; unseen and previously-missed questions are prioritized.",
      examRules: ["You can go back and change answers; flag the ones you're unsure about.", "Databricks does not publish the passing score; aim for 70%+ here.", "Keyboard: 1-5 / A-E selects, ← → navigates, F flags."],
      begin: "Begin", yourScore: "Your score", target: "Target ≥ 70%", bySection: "Results by section", review: "Answer review", onlyWrong: "Wrong/blank only", all: "All",
      yourAns: "Your answer", correctAns: "Correct answer", unanswered: "Blank", explanation: "Explanation", docs: "Docs", retryWrong: "Retry the wrong ones", newExam: "New mock exam", toHome: "Back to dashboard",
      weakTitle: "Your weakest sections", weakNone: "Great — you're above 70% in every section.",
      practiceTitle: "Practice mode", practiceSub: "Instant answer and explanation after every question.", sections: "Sections", count: "Number of questions", source: "Source", srcAll: "All questions", srcUnseen: "Unseen only", srcWrong: "My mistakes", srcWeak: "Smart (weighted to weak areas)", start: "Start", selAll: "Select all",
      check: "Check", correct: "Correct!", wrong: "Wrong.", done: "Practice finished", noQ: "No questions match this selection.",
      mistakesTitle: "My mistakes", mistakesSub: "Questions you got wrong. A question leaves the list after 2 correct answers in a row.", noMistakes: "Your mistake list is empty. 🎉", practiceMistakes: "Practice these", times: "× wrong", reset: "Reset all progress", resetQ: "Delete all progress?",
      notesTitle: "Cheat sheet", planTitle: "10-day study plan", planSub: "Each day: read the notes → practice that section → review your mistakes. Tick a day when done.", markDone: "Done", practiceThis: "Practice this section",
      "nav.about": "Exam & Sources",
      srcGen: "Generated", srcPast: "Past exam", srcSample: "Official sample",
      srcGenLong: "Original question — generated by Claude from the official exam guide", srcPastLong: "Past exam question", srcSampleLong: "Official Databricks sample question",
      srcBasis: "Basis", srcGuide: "Official exam guide", srcObjective: "Section {n} objectives", srcExamVer: "exam version", srcDocs: "Topic docs", srcLabel: "Source",
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      topic: "Topic", diff: { easy: "easy", medium: "medium", hard: "hard" }, sec: "Section", noBank: "Question bank failed to load."
    }
  };

  // ---------- storage ----------
  const KEY = "dbx-de-assoc-v1";
  const store = Object.assign({ lang: "tr", stats: {}, history: [], examDate: "2026-12-22", plan: {}, exam: null }, safeParse(localStorage.getItem(KEY)));
  function safeParse(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* quota / private mode */ } }

  const L = () => store.lang;
  const t = k => (I18N[L()][k] !== undefined ? I18N[L()][k] : k);
  const tx = o => (o == null ? "" : typeof o === "string" ? o : (o[L()] || o.en || ""));
  const secName = n => SECTIONS[n][L()];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // inline `code` support in question text
  const rich = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  const $app = document.getElementById("app");

  // ---------- stats ----------
  function record(id, ok) {
    const s = store.stats[id] || (store.stats[id] = { seen: 0, ok: 0, wrong: 0, streak: 0, inMistakes: false });
    s.seen++;
    if (ok) { s.ok++; s.streak++; if (s.inMistakes && s.streak >= 2) s.inMistakes = false; }
    else { s.wrong++; s.streak = 0; s.inMistakes = true; }
  }
  function secStats() {
    const r = {};
    for (const n in SECTIONS) r[n] = { seen: 0, ok: 0, total: 0 };
    for (const q of QB) {
      const r0 = r[q.section]; if (!r0) continue;
      r0.total++;
      const s = store.stats[q.id];
      if (s) { r0.seen += s.seen; r0.ok += s.ok; }
    }
    return r;
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  // ---------- helpers ----------
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function perm(n) { return shuffle([...Array(n).keys()]); }
  function priority(q) { // lower = picked first
    const s = store.stats[q.id];
    if (!s) return Math.random();                 // unseen
    if (s.inMistakes) return 1 + Math.random();   // missed
    return 2 + Math.random() + s.ok * 0.3;        // seen & ok
  }
  function pickFrom(pool, n) { return pool.slice().sort((a, b) => priority(a) - priority(b)).slice(0, n); }

  function examQuota() {
    const raw = Object.entries(SECTIONS).map(([n, s]) => ({ n: +n, exact: (s.w / 100) * EXAM_SIZE }));
    raw.forEach(r => (r.c = Math.floor(r.exact)));
    let left = EXAM_SIZE - raw.reduce((a, r) => a + r.c, 0);
    raw.slice().sort((a, b) => (b.exact - b.c) - (a.exact - a.c)).forEach(r => { if (left > 0) { r.c++; left--; } });
    return raw;
  }
  function buildExam() {
    let picked = [];
    for (const r of examQuota()) picked = picked.concat(pickFrom(QB.filter(q => q.section === r.n), r.c));
    if (picked.length < EXAM_SIZE) { // bank too small for some section: fill from the rest
      const have = new Set(picked.map(q => q.id));
      picked = picked.concat(pickFrom(QB.filter(q => !have.has(q.id)), EXAM_SIZE - picked.length));
    }
    picked = shuffle(picked);
    return { ids: picked.map(q => q.id), perms: picked.map(q => perm(q.options.length)), ans: picked.map(() => null), flags: picked.map(() => false), cur: 0, start: Date.now(), dur: EXAM_MIN * 60 * 1000 };
  }

  // ---------- question rendering ----------
  const KEYS = "ABCDE";
  function qBlock(q, p, sel, opts) {
    opts = opts || {};
    const showRes = opts.reveal;
    let h = `<div class="row" style="margin-bottom:4px"><span class="pill">${t("sec")} ${q.section} · ${esc(secName(q.section))}</span>`;
    h += srcPill(q);
    if (opts.meta) h += `<span class="pill">${esc(q.topic || "")}</span><span class="pill">${esc(t("diff")[q.difficulty] || q.difficulty || "")}</span>`;
    h += `</div><div class="stem">${rich(tx(q.q))}</div>`;
    if (q.code) h += `<pre class="code">${esc(q.code)}</pre>`;
    h += `<div class="opts">`;
    p.forEach((orig, i) => {
      let cls = "opt";
      if (showRes) { if (orig === q.answer) cls += " correct"; else if (orig === sel) cls += " wrong"; }
      else if (orig === sel) cls += " sel";
      h += `<button class="${cls}" data-opt="${orig}" ${showRes ? "disabled" : ""}><span class="k">${KEYS[i]}</span><span>${rich(tx(q.options[orig]))}</span></button>`;
    });
    h += `</div>`;
    if (showRes) {
      const ok = sel === q.answer;
      const ci = p.indexOf(q.answer);
      h += `<div class="expl ${sel == null ? "" : ok ? "ok" : "bad"}"><b>${sel == null ? t("unanswered") : ok ? t("correct") : t("wrong")}</b> ${t("correctAns")}: <b>${KEYS[ci]}</b><br>${rich(tx(q.explanation))}`;
      h += `<div class="src-line">${srcLine(q)}</div>`;
      h += `</div>`;
    }
    return h;
  }

  // ---------- sources ----------
  const monthName = ym => { const [y, m] = String(ym || "").split("-"); return m ? `${t("months")[+m - 1]} ${y}` : (y || ""); };
  function srcPill(q) {
    const s = q.source;
    if (s.type === "past") return `<span class="pill src past" title="${esc(t("srcPastLong"))}">★ ${t("srcPast")} · ${esc(monthName(s.month))}</span>`;
    if (s.type === "official-sample") return `<span class="pill src sample" title="${esc(t("srcSampleLong"))}">◆ ${t("srcSample")} · ${esc(monthName(s.month || s.basis))}</span>`;
    return `<span class="pill src gen" title="${esc(t("srcGenLong"))}">✎ ${t("srcGen")} · ${esc(monthName(s.basis))}</span>`;
  }
  function srcLine(q) {
    const s = q.source;
    const what = s.type === "past" ? `${t("srcPastLong")} (${esc(monthName(s.month))})` : s.type === "official-sample" ? t("srcSampleLong") : t("srcGenLong");
    let h = `<b>${t("srcLabel")}:</b> ${what}. <b>${t("srcBasis")}:</b> <a href="${esc(s.url || GUIDE.url)}" target="_blank" rel="noopener">${t("srcGuide")} (${esc(monthName(s.basis))})</a> → ${t("srcObjective").replace("{n}", q.section)}, ${t("srcExamVer")} ${esc(monthName(s.examVersion))}.`;
    if (q.ref) h += ` <b>${t("srcDocs")}:</b> <a href="${esc(q.ref)}" target="_blank" rel="noopener">${esc(q.ref.replace(/^https?:\/\//, ""))} ↗</a>`;
    return h;
  }

  // ---------- views ----------
  let timerId = null, keyHandler = null;
  function clearRuntime() { if (timerId) clearInterval(timerId); timerId = null; if (keyHandler) document.removeEventListener("keydown", keyHandler); keyHandler = null; }

  function viewHome() {
    const ss = secStats();
    const allSeen = Object.values(store.stats).reduce((a, s) => a + s.seen, 0);
    const allOk = Object.values(store.stats).reduce((a, s) => a + s.ok, 0);
    const hist = store.history;
    const best = hist.length ? Math.max(...hist.map(h => h.score)) : null;
    const last = hist.length ? hist[hist.length - 1].score : null;
    let days = "—";
    if (store.examDate) { const d = Math.ceil((new Date(store.examDate + "T09:00:00") - Date.now()) / 864e5); days = d >= 0 ? d : "0"; }
    const resumeBox = store.exam ? `<div class="card tip row"><b>${t("resume")}</b><span class="spacer"></span><a class="btn" href="#exam-run">${t("resumeBtn")}</a><button class="btn ghost" id="discard">${t("discard")}</button></div>` : "";

    let rows = "";
    for (const n in SECTIONS) {
      const s = ss[n], a = pct(s.ok, s.seen), cls = !s.seen ? "" : a >= 80 ? "ok" : a >= 70 ? "warn" : "bad";
      rows += `<tr><td>${n}. ${esc(secName(n))}</td><td>${SECTIONS[n].w}%</td><td style="width:34%"><div class="bar ${cls}"><i style="width:${s.seen ? a : 0}%"></i></div></td><td>${s.seen ? a + "%" : "—"}</td><td class="muted">${s.total} Q</td><td><a href="#practice?s=${n}">▶</a></td></tr>`;
    }
    let hrows = hist.slice().reverse().slice(0, 10).map(h => `<tr><td>${new Date(h.date).toLocaleString(L() === "tr" ? "tr-TR" : "en-US")}</td><td><b>${h.score}%</b></td><td><span class="pill ${h.score >= PASS ? "ok" : "bad"}">${h.score >= PASS ? t("passed") : t("failed")}</span></td><td class="muted">${Math.round(h.secs / 60)} min</td></tr>`).join("");

    $app.innerHTML = `
      ${resumeBox}
      <div class="card" style="padding:24px">
        <h1>${t("heroTitle")}</h1><div class="muted">${t("heroSub")}</div>
        <div class="row" style="margin-top:16px">
          <a class="btn" href="#exam">${t("startExam")}</a>
          <a class="btn sec" href="#practice?quick=1">${t("quickPractice")}</a>
          <a class="btn sec" href="#practice?weak=1">${t("weakPractice")}</a>
        </div>
      </div>
      <div class="grid g4" style="margin-top:14px">
        <div class="card stat"><div class="v">${days}</div><div class="l">${t("daysLeft")}</div><input type="date" id="edate" value="${esc(store.examDate)}" style="margin-top:6px;width:100%"></div>
        <div class="card stat"><div class="v">${QB.length}</div><div class="l">${t("bank")}</div></div>
        <div class="card stat"><div class="v">${allSeen ? pct(allOk, allSeen) + "%" : "—"}</div><div class="l">${t("accuracy")} · ${allSeen} ${t("answered").toLowerCase()}</div></div>
        <div class="card stat"><div class="v">${best == null ? "—" : best + "%"}</div><div class="l">${t("bestScore")} · ${t("lastScore")}: ${last == null ? "—" : last + "%"} · ${t("attempts")}: ${hist.length}</div></div>
      </div>
      <h2>${t("readiness")}</h2>
      <div class="card"><table><tr><th>${t("sectionCol")}</th><th>${t("weightCol")}</th><th colspan="2">${t("accCol")}</th><th>${t("bank")}</th><th></th></tr>${rows}</table></div>
      <h2>${t("history")}</h2>
      <div class="card">${hist.length ? `<table><tr><th>${t("date")}</th><th>${t("score")}</th><th>${t("result")}</th><th></th></tr>${hrows}</table>` : `<span class="muted">${t("noHistory")}</span>`}</div>
      <div style="margin-top:30px"><button class="btn ghost" id="reset">${t("reset")}</button></div>`;
    document.getElementById("edate").onchange = e => { store.examDate = e.target.value; save(); viewHome(); };
    document.getElementById("reset").onclick = () => { if (confirm(t("resetQ"))) { const lang = store.lang; localStorage.removeItem(KEY); Object.keys(store).forEach(k => delete store[k]); Object.assign(store, { lang, stats: {}, history: [], examDate: "", plan: {}, exam: null }); save(); viewHome(); } };
    const d = document.getElementById("discard"); if (d) d.onclick = () => { store.exam = null; save(); viewHome(); };
  }

  function viewExamIntro() {
    $app.innerHTML = `<div class="card" style="max-width:720px;margin:0 auto;padding:26px">
      <h1>${t("nav.exam")}</h1><p>${t("examIntro")}</p><ul>${t("examRules").map(r => `<li>${r}</li>`).join("")}</ul>
      <table style="margin:12px 0">${examQuota().map(r => `<tr><td>${r.n}. ${esc(secName(r.n))}</td><td>${SECTIONS[r.n].w}%</td><td><b>${r.c}</b> Q</td></tr>`).join("")}</table>
      <div class="row">${store.exam ? `<a class="btn sec" href="#exam-run">${t("resumeBtn")}</a>` : ""}<button class="btn" id="go">${t("begin")}</button></div></div>`;
    document.getElementById("go").onclick = () => {
      if (QB.length < 10) { alert(t("noBank")); return; }
      store.exam = buildExam(); save(); location.hash = "#exam-run";
    };
  }

  function viewExamRun() {
    const ex = store.exam;
    if (!ex) { location.hash = "#exam"; return; }
    ex.ids = ex.ids.filter(id => BY_ID[id]);
    const n = ex.ids.length;
    const render = () => {
      const q = BY_ID[ex.ids[ex.cur]];
      const answeredN = ex.ans.filter(a => a != null).length;
      let nav = ex.ids.map((_, i) => `<button data-go="${i}" class="${ex.ans[i] != null ? "ans" : ""} ${ex.flags[i] ? "flag" : ""} ${i === ex.cur ? "cur" : ""}">${i + 1}</button>`).join("");
      $app.innerHTML = `<div class="exam"><div class="card">
          <div class="qhead"><b>${t("q")} ${ex.cur + 1} ${t("of")} ${n}</b><span class="timer" id="timer"></span></div>
          ${qBlock(q, ex.perms[ex.cur], ex.ans[ex.cur])}
          <div class="row" style="margin-top:18px">
            <button class="btn sec" id="prev" ${ex.cur === 0 ? "disabled" : ""}>${t("prev")}</button>
            <button class="btn ghost" id="flag">⚑ ${ex.flags[ex.cur] ? t("unflag") : t("flag")}</button>
            <span class="spacer"></span>
            ${ex.cur < n - 1 ? `<button class="btn" id="next">${t("next")}</button>` : `<button class="btn" id="finish2">${t("finish")}</button>`}
          </div></div>
        <div class="card"><h3>${t("navigator")}</h3><div class="muted" style="font-size:13px;margin-bottom:8px">${answeredN}/${n} ${t("answered").toLowerCase()}</div>
          <div class="navgrid">${nav}</div>
          <div class="legend"><span>■ ${t("legAns")}</span><span style="color:var(--warn)">● ${t("legFlag")}</span></div>
          <button class="btn" id="finish" style="width:100%;margin-top:14px;justify-content:center">${t("finish")}</button></div></div>`;
      $app.querySelectorAll(".opt").forEach(b => b.onclick = () => { const v = +b.dataset.opt; ex.ans[ex.cur] = ex.ans[ex.cur] === v ? null : v; save(); render(); });
      $app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { ex.cur = +b.dataset.go; save(); render(); });
      const go = d => { ex.cur = Math.min(n - 1, Math.max(0, ex.cur + d)); save(); render(); };
      document.getElementById("prev").onclick = () => go(-1);
      const nx = document.getElementById("next"); if (nx) nx.onclick = () => go(1);
      document.getElementById("flag").onclick = () => { ex.flags[ex.cur] = !ex.flags[ex.cur]; save(); render(); };
      document.getElementById("finish").onclick = askSubmit;
      const f2 = document.getElementById("finish2"); if (f2) f2.onclick = askSubmit;
      tick();
    };
    const askSubmit = () => {
      const u = ex.ans.filter(a => a == null).length, f = ex.flags.filter(Boolean).length;
      const bg = document.createElement("div"); bg.className = "modal-bg";
      bg.innerHTML = `<div class="modal"><h3>${t("submitTitle")}</h3><p class="muted">${t("submitBody").replace("{u}", u).replace("{f}", f)}</p><div class="row"><span class="spacer"></span><button class="btn sec" id="mc">${t("cancel")}</button><button class="btn" id="mk">${t("confirm")}</button></div></div>`;
      document.body.appendChild(bg);
      bg.querySelector("#mc").onclick = () => bg.remove();
      bg.querySelector("#mk").onclick = () => { bg.remove(); submit(false); };
    };
    const tick = () => {
      const left = ex.start + ex.dur - Date.now();
      const el = document.getElementById("timer");
      if (left <= 0) { submit(true); return; }
      if (el) { const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000); el.textContent = `⏱ ${m}:${String(s).padStart(2, "0")}`; el.classList.toggle("low", left < 10 * 60000); }
    };
    const submit = auto => {
      clearRuntime();
      const res = { date: Date.now(), secs: Math.round((Math.min(Date.now(), ex.start + ex.dur) - ex.start) / 1000), ids: ex.ids, perms: ex.perms, ans: ex.ans, sec: {} };
      let ok = 0;
      ex.ids.forEach((id, i) => {
        const q = BY_ID[id], good = ex.ans[i] === q.answer;
        if (good) ok++;
        const s = res.sec[q.section] || (res.sec[q.section] = { ok: 0, n: 0 }); s.n++; if (good) s.ok++;
        record(id, good);
      });
      res.score = pct(ok, ex.ids.length); res.ok = ok;
      store.history.push(res); store.exam = null; save();
      if (auto) alert(t("timeUp"));
      location.hash = "#result?i=" + (store.history.length - 1);
    };
    clearRuntime();
    timerId = setInterval(tick, 1000);
    keyHandler = e => {
      if (document.querySelector(".modal-bg") || e.target.tagName === "INPUT") return;
      const k = e.key.toUpperCase(), p = ex.perms[ex.cur];
      let idx = "12345".indexOf(k); if (idx < 0) idx = KEYS.indexOf(k);
      if (idx >= 0 && idx < p.length && k !== "F") { ex.ans[ex.cur] = p[idx]; save(); render(); }
      else if (e.key === "ArrowRight" && ex.cur < n - 1) { ex.cur++; save(); render(); }
      else if (e.key === "ArrowLeft" && ex.cur > 0) { ex.cur--; save(); render(); }
      else if (k === "F") { ex.flags[ex.cur] = !ex.flags[ex.cur]; save(); render(); }
    };
    document.addEventListener("keydown", keyHandler);
    render();
  }

  function viewResult(params) {
    const i = +params.get("i");
    const r = store.history[isNaN(i) ? store.history.length - 1 : i];
    if (!r) { location.hash = "#home"; return; }
    let onlyWrong = params.get("w") !== "0";
    const pass = r.score >= PASS;
    let secRows = "";
    for (const n in SECTIONS) {
      const s = r.sec[n]; if (!s) continue;
      const a = pct(s.ok, s.n);
      secRows += `<tr><td>${n}. ${esc(secName(n))}</td><td style="width:40%"><div class="bar ${a >= 70 ? "ok" : "bad"}"><i style="width:${a}%"></i></div></td><td style="white-space:nowrap"><b>${s.ok}/${s.n}</b> (${a}%)</td><td><a href="#practice?s=${n}" title="${t("practiceThis")}">▶</a></td></tr>`;
    }
    const items = r.ids.map((id, k) => ({ q: BY_ID[id], k, p: r.perms[k], a: r.ans[k] })).filter(x => x.q);
    const wrongIds = items.filter(x => x.a !== x.q.answer).map(x => x.q.id);
    const list = () => items.filter(x => !onlyWrong || x.a !== x.q.answer).map(x =>
      `<div class="card" style="margin-bottom:12px"><div class="muted" style="margin-bottom:4px">#${x.k + 1}</div>${qBlock(x.q, x.p, x.a, { reveal: true, meta: true })}</div>`).join("") || `<div class="muted">—</div>`;
    $app.innerHTML = `<div class="grid result-grid">
        <div class="card" style="text-align:center;padding:26px"><div class="muted">${t("yourScore")}</div><div class="big-score ${pass ? "pass" : "fail"}">${r.score}%</div>
          <div style="margin-top:8px"><span class="pill ${pass ? "ok" : "bad"}">${pass ? t("passed") : t("failed")}</span> <span class="muted">${r.ok}/${r.ids.length} · ${t("target")} · ${Math.round(r.secs / 60)} min</span></div>
          <div class="row" style="justify-content:center;margin-top:16px">${wrongIds.length ? `<button class="btn" id="retry">${t("retryWrong")} (${wrongIds.length})</button>` : ""}<a class="btn sec" href="#exam">${t("newExam")}</a><a class="btn ghost" href="#home">${t("toHome")}</a></div></div>
        <div class="card"><h3>${t("bySection")}</h3><table>${secRows}</table></div></div>
      <div class="row" style="margin:26px 0 12px"><h2 style="margin:0">${t("review")}</h2><span class="spacer"></span>
        <div class="lang"><button id="fw" class="${onlyWrong ? "on" : ""}">${t("onlyWrong")}</button><button id="fa" class="${onlyWrong ? "" : "on"}">${t("all")}</button></div></div>
      <div id="rlist">${list()}</div>`;
    const setF = v => { onlyWrong = v; document.getElementById("fw").classList.toggle("on", v); document.getElementById("fa").classList.toggle("on", !v); document.getElementById("rlist").innerHTML = list(); };
    document.getElementById("fw").onclick = () => setF(true);
    document.getElementById("fa").onclick = () => setF(false);
    const rt = document.getElementById("retry"); if (rt) rt.onclick = () => startPractice(wrongIds);
  }

  // ---------- practice ----------
  let practice = null;
  function viewPracticeSetup(params) {
    if (params.get("quick")) { startPractice(pickFrom(QB, 10).map(q => q.id)); return; }
    if (params.get("weak")) { startPractice(smartPick(15)); return; }
    const pre = params.get("s");
    let checks = "";
    for (const n in SECTIONS) {
      const c = QB.filter(q => q.section === +n).length;
      checks += `<label class="chk"><input type="checkbox" value="${n}" ${!pre || pre === n ? "checked" : ""}> ${n}. ${esc(secName(n))} <span class="muted">(${c})</span></label>`;
    }
    $app.innerHTML = `<div class="card" style="max-width:720px;margin:0 auto;padding:24px">
      <h1>${t("practiceTitle")}</h1><p class="muted">${t("practiceSub")}</p>
      <h3>${t("sections")}</h3><div id="secs">${checks}</div>
      <div class="row" style="margin-top:14px"><label>${t("count")} <input type="number" id="cnt" value="15" min="1" max="200" style="width:80px"></label>
      <label>${t("source")} <select id="src"><option value="all">${t("srcAll")}</option><option value="unseen">${t("srcUnseen")}</option><option value="wrong">${t("srcWrong")}</option><option value="smart">${t("srcWeak")}</option></select></label></div>
      <div class="row" style="margin-top:18px"><button class="btn" id="go">${t("start")}</button></div></div>`;
    document.getElementById("go").onclick = () => {
      const secs = [...document.querySelectorAll("#secs input:checked")].map(i => +i.value);
      const cnt = Math.max(1, +document.getElementById("cnt").value || 15);
      const src = document.getElementById("src").value;
      let pool = QB.filter(q => secs.includes(q.section));
      if (src === "unseen") pool = pool.filter(q => !store.stats[q.id]);
      if (src === "wrong") pool = pool.filter(q => store.stats[q.id] && store.stats[q.id].inMistakes);
      const ids = src === "smart" ? smartPick(cnt, secs) : shuffle(pickFrom(pool, cnt)).map(q => q.id);
      if (!ids.length) { alert(t("noQ")); return; }
      startPractice(ids);
    };
  }
  function smartPick(n, secs) {
    const ss = secStats();
    const pool = QB.filter(q => !secs || secs.includes(q.section));
    // weight = section weakness × question priority
    const w = q => { const s = ss[q.section]; const acc = s.seen ? s.ok / s.seen : 0.5; const st = store.stats[q.id]; return (1.2 - acc) * (st ? (st.inMistakes ? 3 : 0.6) : 1.5) * Math.random(); };
    return pool.map(q => [q, w(q)]).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0].id);
  }
  function startPractice(ids) {
    practice = { ids: shuffle(ids), perms: {}, i: 0, sel: null, checked: false, ok: 0 };
    practice.ids.forEach(id => (practice.perms[id] = perm(BY_ID[id].options.length)));
    if (location.hash === "#practice-run") route(); else location.hash = "#practice-run";
  }
  function viewPracticeRun() {
    if (!practice) { location.hash = "#practice"; return; }
    const P = practice;
    const render = () => {
      if (P.i >= P.ids.length) {
        $app.innerHTML = `<div class="card" style="max-width:560px;margin:0 auto;text-align:center;padding:30px"><h1>${t("done")}</h1><div class="big-score ${pct(P.ok, P.ids.length) >= PASS ? "pass" : "fail"}">${pct(P.ok, P.ids.length)}%</div><p class="muted">${P.ok}/${P.ids.length}</p><div class="row" style="justify-content:center"><a class="btn" href="#practice">${t("practiceTitle")}</a><a class="btn sec" href="#mistakes">${t("nav.mistakes")}</a><a class="btn ghost" href="#home">${t("toHome")}</a></div></div>`;
        return;
      }
      const q = BY_ID[P.ids[P.i]], p = P.perms[q.id];
      $app.innerHTML = `<div class="card" style="max-width:860px;margin:0 auto">
        <div class="qhead"><b>${t("q")} ${P.i + 1} ${t("of")} ${P.ids.length}</b><span class="muted">✓ ${P.ok}</span></div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${pct(P.i, P.ids.length)}%"></i></div>
        ${qBlock(q, p, P.sel, { reveal: P.checked, meta: true })}
        <div class="row" style="margin-top:16px"><span class="spacer"></span>${P.checked ? `<button class="btn" id="nx">${t("next")}</button>` : `<button class="btn" id="ck" ${P.sel == null ? "disabled" : ""}>${t("check")}</button>`}</div></div>`;
      if (!P.checked) $app.querySelectorAll(".opt").forEach(b => b.onclick = () => { P.sel = +b.dataset.opt; render(); });
      const ck = document.getElementById("ck"); if (ck) ck.onclick = check;
      const nx = document.getElementById("nx"); if (nx) nx.onclick = next;
    };
    const check = () => { if (P.sel == null || P.checked) return; const q = BY_ID[P.ids[P.i]]; const ok = P.sel === q.answer; if (ok) P.ok++; record(q.id, ok); save(); P.checked = true; render(); };
    const next = () => { P.i++; P.sel = null; P.checked = false; render(); };
    clearRuntime();
    keyHandler = e => {
      if (P.i >= P.ids.length) return;
      const p = P.perms[P.ids[P.i]], k = e.key.toUpperCase();
      let idx = "12345".indexOf(k); if (idx < 0) idx = KEYS.indexOf(k);
      if (!P.checked && idx >= 0 && idx < p.length) { P.sel = p[idx]; render(); }
      else if (e.key === "Enter") { P.checked ? next() : check(); }
    };
    document.addEventListener("keydown", keyHandler);
    render();
  }

  function viewMistakes() {
    const ids = QB.filter(q => store.stats[q.id] && store.stats[q.id].inMistakes).sort((a, b) => store.stats[b.id].wrong - store.stats[a.id].wrong);
    const list = ids.map(q => `<div class="card" style="margin-bottom:12px"><div class="row" style="margin-bottom:4px"><span class="pill bad">${store.stats[q.id].wrong} ${t("times")}</span></div>${qBlock(q, [...Array(q.options.length).keys()], null, { reveal: true, meta: true })}</div>`).join("");
    $app.innerHTML = `<div class="row"><div><h1>${t("mistakesTitle")}</h1><div class="muted">${t("mistakesSub")}</div></div><span class="spacer"></span>${ids.length ? `<button class="btn" id="pm">${t("practiceMistakes")} (${ids.length})</button>` : ""}</div>
      <div style="margin-top:18px">${list || `<div class="card muted">${t("noMistakes")}</div>`}</div>`;
    const pm = document.getElementById("pm"); if (pm) pm.onclick = () => startPractice(ids.map(q => q.id));
  }

  function viewNotes() {
    const N = window.NOTES || {};
    const blocks = Object.keys(SECTIONS).map(n => {
      const s = (N.sections || {})[n]; if (!s) return "";
      return `<div class="card notes" id="n${n}" style="margin-bottom:14px"><div class="row"><h2 style="margin:0">${n}. ${esc(secName(n))} <span class="pill">${SECTIONS[n].w}%</span></h2><span class="spacer"></span><a class="btn sec" href="#practice?s=${n}">${t("practiceThis")} ▶</a></div>${tx(s)}</div>`;
    }).join("");
    $app.innerHTML = `<h1>${t("notesTitle")}</h1>${N.intro ? `<div class="tip">${tx(N.intro)}</div>` : ""}
      <div class="row" style="margin:10px 0 18px">${Object.keys(SECTIONS).map(n => `<a class="pill" href="javascript:void(0)" data-jump="n${n}">${n}. ${esc(secName(n))}</a>`).join("")}</div>${blocks}`;
    $app.querySelectorAll("[data-jump]").forEach(a => a.onclick = () => document.getElementById(a.dataset.jump).scrollIntoView({ behavior: "smooth" }));
  }

  function viewPlan() {
    const days = (window.NOTES && window.NOTES.plan) || [];
    $app.innerHTML = `<h1>${t("planTitle")}</h1><p class="muted">${t("planSub")}</p>` + days.map((d, i) => `
      <div class="card plan-day ${store.plan[i] ? "done" : ""}" style="margin-bottom:10px"><div class="d">${i + 1}</div>
        <div style="flex:1"><h3>${esc(tx(d.title))}</h3><div>${tx(d.body)}</div>
        <div class="row" style="margin-top:10px">${(d.secs || []).map(s => `<a class="btn sec" href="#practice?s=${s}">${t("sec")} ${s} ▶</a>`).join("")}${d.exam ? `<a class="btn" href="#exam">${t("startExam")}</a>` : ""}
        <span class="spacer"></span><label class="chk"><input type="checkbox" data-day="${i}" ${store.plan[i] ? "checked" : ""}> ${t("markDone")}</label></div></div></div>`).join("");
    $app.querySelectorAll("[data-day]").forEach(c => c.onchange = () => { store.plan[c.dataset.day] = c.checked; save(); viewPlan(); });
  }

  function viewAbout() {
    const A = (window.NOTES && window.NOTES.about) || {};
    const counts = { generated: 0, past: 0, "official-sample": 0 };
    QB.forEach(q => counts[q.source.type] = (counts[q.source.type] || 0) + 1);
    const stats = `<div class="grid g3" style="margin:12px 0">
      <div class="card stat"><div class="v">${counts.generated}</div><div class="l">${srcPill({ source: { type: "generated", basis: GUIDE.guide } })}</div></div>
      <div class="card stat"><div class="v">${counts.past}</div><div class="l">${srcPill({ source: { type: "past", month: "" } })}</div></div>
      <div class="card stat"><div class="v">${counts["official-sample"]}</div><div class="l">${srcPill({ source: { type: "official-sample", basis: GUIDE.guide } })}</div></div></div>`;
    $app.innerHTML = `<h1>${t("nav.about")}</h1>` + (A.sections || []).map(s => `<div class="card notes" style="margin-bottom:14px"><h2 style="margin-top:0">${esc(tx(s.title))}</h2>${tx(s.body)}${s.stats ? stats : ""}</div>`).join("");
  }

  // ---------- router / i18n ----------
  function applyI18n() {
    document.documentElement.lang = L();
    document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === L()));
  }
  function route() {
    clearRuntime();
    const [path, qs] = (location.hash.slice(1) || "home").split("?");
    const params = new URLSearchParams(qs || "");
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", path.startsWith(a.dataset.nav)));
    const views = { home: viewHome, exam: viewExamIntro, "exam-run": viewExamRun, result: viewResult, practice: viewPracticeSetup, "practice-run": viewPracticeRun, mistakes: viewMistakes, notes: viewNotes, plan: viewPlan, about: viewAbout };
    (views[path] || viewHome)(params);
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
    store.lang = b.dataset.lang; save(); applyI18n();
    // re-render current view without losing in-progress state
    const y = window.scrollY; route(); window.scrollTo(0, y);
  });
  window.addEventListener("hashchange", route);
  applyI18n();
  route();
})();
