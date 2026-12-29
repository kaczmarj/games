'use strict';
/* Screens, exercises and progress. The lessons themselves live in content/. */
const $ = s => document.querySelector(s);
const pick = list => list[Math.floor(Math.random() * list.length)];
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const en = (text, tag = 'p') => text ? `<${tag} class="en" lang="en">${esc(text)}</${tag}>` : '';
const catTag = (coat, cls = '', start = 'idle') => `<svg class="cat ${cls}" data-coat="${coat}" data-start="${start}" viewBox="0 0 140 100" aria-hidden="true"></svg>`;
const drawCats = root => root.querySelectorAll('svg.cat').forEach(svg => drawCat(svg));
// Polish plurals: 1 ryba, 2 ryby, 5 ryb, 22 ryby.
const plural = (n, one, few, many) => n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;

/* ================= Saving ================= */
// Everything lives in this device's localStorage. Nothing is ever sent anywhere.
const PREFIX = 'kocia-szkola:';
const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(PREFIX + key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* storage is full or blocked */ } },
  del(key) { try { localStorage.removeItem(PREFIX + key); } catch { /* blocked */ } },
};
const isObject = x => !!x && typeof x === 'object' && !Array.isArray(x);
const loadObject = key => { const x = store.get(key); return isObject(x) ? x : {}; };
const whole = x => Number.isFinite(x) && x > 0 ? Math.floor(x) : 0;

const settings = Object.assign({ english: true }, loadObject('settings'));
let progress = {}, fish = whole(store.get('fish')), reports = loadObject('reports');
const turns = loadObject('turns'), terms = loadObject('terms');
for (const [id, p] of Object.entries(loadObject('progress')))
  if (isObject(p)) progress[id] = { box: Math.min(5, whole(p.box)), due: whole(p.due), seen: whole(p.seen), missed: whole(p.missed) };

/* ================= Content lookups ================= */
const TYPES = ['pick', 'ask', 'case', 'mistake', 'why', 'sort', 'count', 'story', 'meaning', 'word'];
const ALL = [];
// An item of a type this version doesn't know is skipped, in case an old page meets a newer unit file.
for (const unit of UNITS) for (const item of unit.items) if (TYPES.includes(item.type)) { item.unit = unit; ALL.push(item); }

const letters = '[\\p{L}\\p{N}]';
const wordRe = word => new RegExp(`(?<!${letters})${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!${letters})`, 'gu');
const highlight = (html, word) => word ? html.replace(wordRe(esc(word)), '<mark>$&</mark>') : html;

// Adds the English name the first time a grammar term is shown.
const termRe = new RegExp(`(?<!${letters})(${Object.keys(GLOSSARY).join('|')})\\p{L}*`, 'giu');
function explain(text) {
  let added = false;
  const html = esc(text).replace(termRe, (word, stem) => {
    stem = stem.toLowerCase();
    if (terms[stem]) return word;
    terms[stem] = 1; added = true;
    return `${word} <i lang="en">(${GLOSSARY[stem]})</i>`;
  });
  if (added) store.set('terms', terms);
  return html;
}

/* ================= Spaced repetition ================= */
const MIN = 60000, DAY = 24 * 60 * MIN;
const WAIT = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 21 * DAY];
const boxOf = item => progress[item.id]?.box || 0;
const isSeen = item => !!progress[item.id];
const isDue = item => isSeen(item) && progress[item.id].due <= Date.now();
const dueItems = () => ALL.filter(isDue).sort((a, b) => progress[a.id].due - progress[b.id].due);
const missedItems = () => ALL.filter(i => progress[i.id]?.missed && boxOf(i) < 4).sort((a, b) => progress[b.id].missed - progress[a.id].missed);

function record(item, right, again) {
  const p = progress[item.id] || (progress[item.id] = { box: 0, due: 0, seen: 0, missed: 0 });
  p.seen++;
  if (!right) { p.box = 0; p.missed++; }
  else if (!again) p.box = Math.min(5, p.box + 1);
  p.due = Date.now() + WAIT[p.box];
  store.set('progress', progress);
}
const known = unit => unit.items.reduce((sum, i) => sum + Math.min(boxOf(i), 3) / 3, 0) / unit.items.length;

const SIZE = 10, LIMIT = { story: 1, sort: 1, count: 1, why: 1, mistake: 3, pick: 6, ask: 4, case: 6, meaning: 5, word: 5 };
// Word units bring four new words at a time: first what each one means, then how to say it, with a little review in between.
const NEW_WORDS = 4;
const isNewWord = (unit, word) => !unit.items.some(i => i.word === word && isSeen(i));
function chooseWords(unit) {
  const fresh = unit.words.filter(w => isNewWord(unit, w)).slice(0, NEW_WORDS);
  if (!fresh.length) return null;
  const of = type => shuffle(unit.items.filter(i => i.type === type && fresh.includes(i.word)));
  // The other half of a word counts as review when a lesson was left early.
  const met = i => i.word && !isNewWord(unit, i.word);
  const review = shuffle(unit.items.filter(i => met(i) && (isDue(i) || boxOf(i) < 2))).sort((a, b) => isSeen(a) - isSeen(b) || boxOf(a) - boxOf(b));
  return [...of('meaning'), ...review.slice(0, SIZE - fresh.length * 2), ...of('word')];
}
function chooseItems(unit) {
  const words = unit.words && chooseWords(unit); if (words) return words;
  // Some units teach names before endings: items marked first: 1 come before first: 2, in order, and both before everything else.
  const names = unit.items.filter(i => i.unit && i.first && !isSeen(i));
  if (names.length) {
    const step = Math.min(...names.map(i => i.first)), next = names.filter(i => i.first === step);
    const review = unit.items.filter(i => i.first && isSeen(i)).sort((a, b) => isDue(b) - isDue(a) || boxOf(a) - boxOf(b));
    return [...shuffle(review.slice(0, Math.max(0, SIZE - next.length))), ...next];
  }
  const old = shuffle(unit.items.filter(isDue)), fresh = shuffle(unit.items.filter(i => i.unit && !isSeen(i)));
  const rest = unit.items.filter(i => isSeen(i) && !isDue(i)).sort((a, b) => boxOf(a) - boxOf(b));
  const chosen = [], count = {};
  const take = (list, max, strict) => {
    for (const item of list) {
      if (chosen.length >= max) return;
      if (chosen.includes(item) || strict && (count[item.type] || 0) >= LIMIT[item.type]) continue;
      chosen.push(item); count[item.type] = (count[item.type] || 0) + 1;
    }
  };
  // Half a lesson at most is review, so there is always something new until the unit runs out.
  take(old, SIZE / 2, true); take(fresh, SIZE, true); take(old, SIZE, true); take(rest, SIZE, true);
  take([...old, ...fresh, ...rest], SIZE, false);
  return mix(chosen);
}
// Keeps the same type from coming up twice in a row where it can, and leaves the story for the end.
function mix(items) {
  const pool = shuffle(items.filter(i => i.type !== 'story')), out = [];
  while (pool.length) {
    const left = {}; pool.forEach(i => { left[i.type] = (left[i.type] || 0) + 1; });
    const options = pool.filter(i => i.type !== out.at(-1)?.type);
    const next = (options.length ? options : pool).reduce((a, b) => left[b.type] > left[a.type] ? b : a);
    out.push(next); pool.splice(pool.indexOf(next), 1);
  }
  return [...out, ...items.filter(i => i.type === 'story')];
}

/* ================= Sheets ================= */
const SHEETS = ['intro', 'cheat', 'end', 'missed', 'settings', 'confirm'];
let backTo = null;
const topSheet = () => SHEETS.filter(id => !$('#' + id).hidden).at(-1);
function show(id, html) {
  const card = $(`#${id} .card`); card.innerHTML = html; drawCats(card);
  if (!topSheet()) backTo = document.activeElement;
  $('#' + id).hidden = false; card.scrollTop = 0;
  (card.querySelector('.main') || card.querySelector('button'))?.focus({ preventScroll: true });
}
function hide(id) { $('#' + id).hidden = true; if (!topSheet() && backTo?.isConnected) backTo.focus({ preventScroll: true }); }
document.addEventListener('click', e => { const b = e.target.closest('[data-hide]'); if (b) hide(b.dataset.hide); });

const sceneTag = (pl, eng) => `<span class="scene">${esc(pl)}<span class="en" lang="en"> · ${esc(eng)}</span></span>`;
const whenCard = w => `<div class="when">${sceneTag(w.place, w.placeEn)}<p class="say">„${esc(w.say)}”</p><p>${explain(w.note)}</p>${en(w.noteEn)}</div>`;
const unitName = u => `${esc(u.title)} <span lang="en">· ${esc(u.en)}</span>`;

let inEnglish = false;               // which side of the cheat sheet was open last
// Pictures of food. A word without one, or an old copy of the picture file, shows the name alone.
const art = (word, cls = '') => typeof FOOD_ART !== 'undefined' && FOOD_ART[word.art] ? `<svg class="food ${cls}" viewBox="0 0 64 64" aria-hidden="true">${FOOD_ART[word.art]}</svg>` : '';
const wordList = (words, notes) => `<ul class="food-list ${notes ? '' : 'new'}">${words.map(w => `<li>${art(w)}<div><b>${esc(w.pl)}</b><span lang="en">${esc(w.en)}</span>${notes ? en(w.note, 'small') : ''}</div></li>`).join('')}</ul>`;
function openCheat(unit) {
  if (unit.words) return show('cheat', `${catTag(unit.cat.coat, 'lounge', 'smile')}<h2>${unitName(unit)}</h2>${wordList(unit.words, true)}
    <div class="card-foot"><button class="btn main wide" type="button" data-hide="cheat">Zamknij</button></div>`);
  const s = unit.sheet, [head, ...rows] = s.table, guide = typeof GUIDES === 'undefined' ? null : GUIDES[unit.id];
  const english = !!guide && inEnglish && settings.english;
  const tab = (on, text) => `<button class="btn" type="button" data-side="${on ? 'en' : 'pl'}" aria-pressed="${on === english}">${text}</button>`;
  const tabs = guide ? `<div class="row tabs en">${tab(false, 'Ściąga')}${tab(true, '<span lang="en">English guide</span>')}</div>` : '';
  show('cheat', `${catTag(unit.cat.coat, 'lounge', 'smile')}
    <h2>${unitName(unit)}</h2>${tabs}
    ${english ? `<div class="guide" lang="en">${guide.map(([h, text, list]) => `<h3>${esc(h)}</h3><p>${esc(text)}</p><ul class="examples">${list.map(([pl, eng]) => `<li><b lang="pl">${esc(pl)}</b><small>${esc(eng)}</small></li>`).join('')}</ul>`).join('')}</div>` : `<p>${explain(s.rule)}</p>${en(s.ruleEn)}
    <table><tr>${head.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>
    <h3>Przykłady<span class="en" lang="en"> · Examples</span></h3>
    <ul class="examples">${s.examples.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <h3>Kiedy tego używamy?<span class="en" lang="en"> · When you’d use it</span></h3>
    ${s.when.map(whenCard).join('')}
    <h3>Imię ${esc(unit.cat.forms.D)}<span class="en" lang="en"> · The name in every case</span></h3>
    <table>${Object.entries({ M: ['Kto?', 'Who?'], D: ['Nie ma kogo?', 'Who’s missing?'], C: ['Daję komu?', 'Give to whom?'], B: ['Widzę kogo?', 'See whom?'], N: ['Idę z kim?', 'Go with whom?'], Ms: ['Mówię o kim?', 'Talk about whom?'], W: ['Hej!', 'Hey!'] })
      .map(([k, [q, qe]]) => `<tr><td>${q}<span class="en" lang="en"> · ${qe}</span></td><td>${esc(unit.cat.forms[k])}</td></tr>`).join('')}</table>`}
    <div class="card-foot"><button class="btn main wide" type="button" data-hide="cheat">Zamknij</button></div>`);
  document.querySelectorAll('#cheat [data-side]').forEach(b => { b.onclick = () => { inEnglish = b.dataset.side === 'en'; openCheat(unit); $(`#cheat [data-side="${b.dataset.side}"]`).focus({ preventScroll: true }); }; });
}

/* ================= Home ================= */
const heart = part => { const id = 'h' + (heart.n = (heart.n || 0) + 1); return `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="${part}" stop-color="#ef5a72"/><stop offset="${part}" stop-color="#ecd0bb"/></linearGradient></defs><path fill="url(#${id})" d="M12 21C4 15 2 11 2 8A5 5 0 0 1 12 6A5 5 0 0 1 22 8C22 11 20 15 12 21Z"/></svg>`; };
function renderCounts() {
  $('#fish').textContent = `${fish} 🐟`;
  const due = dueItems().length, bad = missedItems().length;
  $('#reviewBtn').innerHTML = `Powtórka <small>${due ? `${due} na dziś` : ALL.some(isSeen) ? 'na razie nic' : 'po lekcji'}</small>`;
  $('#reviewBtn').disabled = !due;
  $('#missedBtn').innerHTML = `Moje błędy <small>${bad ? `${bad} do poprawy` : 'na razie brak'}</small>`;
}
function renderHome() {
  document.body.classList.toggle('no-en', !settings.english);
  renderCounts();
  const card = (u, n) => {
    const k = known(u), pct = Math.round(k * 100);
    return `<article class="unit"><div class="unit-top">
      <button class="feed" type="button" data-feed="${u.id}" aria-label="Daj rybę: ${esc(u.cat.name)}">${catTag(u.cat.coat, 'lounge')}</button>
      <div><h2>${u.group && u.group !== 'case' ? '' : n + 1 + '. '}${unitName(u)}</h2>
        <p>${esc(u.blurb)}</p>${en(u.blurbEn)}
        <div class="meter" role="img" aria-label="Umiesz ${pct}%">${[0, 1, 2, 3, 4].map(i => heart(Math.max(0, Math.min(1, k * 5 - i)))).join('')}<span>uczy ${esc(u.cat.name)}</span></div></div>
    </div><div class="row"><button class="btn main" type="button" data-learn="${u.id}">Ucz się</button><button class="btn" type="button" data-cheat="${u.id}">Ściąga</button></div></article>`;
  };
  const head = (id, pl, eng) => `<h2 class="group" id="group-${id}">${pl} <span lang="en">· ${eng}</span></h2>`;
  const cases = UNITS.filter(u => u.group === 'case'), grammar = UNITS.filter(u => !u.group), life = UNITS.filter(u => u.group === 'life'), food = UNITS.filter(u => u.group === 'food'), med = UNITS.filter(u => u.group === 'med');
  $('#units').innerHTML = head('cases', 'Przypadki', 'Cases') + cases.map(card).join('') + head('grammar', 'Gramatyka', 'Grammar') + grammar.map(card).join('') + soon + head('life', 'W praktyce', 'Real life') + life.map(card).join('')
    + (food.length ? head('food', 'Jedzenie', 'Food') + food.map(card).join('') : '') + head('med', 'Dla medyków', 'For medical providers') + med.map(card).join('');
  drawCats($('#units'));
}
const soon = `<article class="unit soon">${['tuxedo', 'ginger', 'smokey'].map(c => catTag(c, '', 'sleep')).join('')}
    <h2>Wkrótce więcej <span lang="en">· More soon</span></h2><p>Celownik, wołacz, czas, czasowniki, ruch, ortografia i inne.</p>
    ${en('Dative, vocative, time, verbs, motion, spelling and more.')}</article>`;
document.querySelectorAll('[data-jump]').forEach(b => { b.onclick = () => $('#group-' + b.dataset.jump).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
$('#units').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const unit = UNITS.find(u => u.id === (b.dataset.learn || b.dataset.cheat || b.dataset.feed));
  if (b.dataset.learn) startUnit(unit); else if (b.dataset.cheat) openCheat(unit); else feed(b, unit);
});
function feed(button, unit) {
  const svg = button.querySelector('.cat'), given = fish > 0;
  if (given) { fish--; store.set('fish', fish); renderCounts(); }
  setMood(svg, given ? 'love' : 'frown'); svg._next = performance.now() + 2500;
  button.querySelector('.yum')?.remove();
  const note = document.createElement('span'); note.className = 'yum'; note.setAttribute('role', 'status');
  note.textContent = given ? pick(['Mrrr… 🐟', 'Pycha!', 'Dziękuję!']) : 'Najpierw lekcja!';
  button.append(note); setTimeout(() => note.remove(), 2200);
}
function toHome() {
  lesson = null; SHEETS.forEach(id => { $('#' + id).hidden = true; });
  $('#lesson').hidden = true; $('#home').hidden = false; renderHome();
}

/* ================= Lesson ================= */
let lesson = null, task = null;      // task: the exercise on screen

// A word lesson opens with its new words, so there is something to learn before the first question.
function startWords(unit) {
  const items = chooseItems(unit), fresh = unit.words.filter(w => isNewWord(unit, w) && items.some(i => i.word === w));
  if (!fresh.length) return startLesson(items, unit);
  show('intro', `<button class="btn close" type="button" id="introClose" aria-label="Wróć do szkoły"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${catTag(unit.cat.coat, '', 'smile')}<h2>Nowe słowa</h2>${en('New words')}
    ${wordList(fresh)}
    <button class="btn main wide" type="button" id="goBtn">Zaczynamy</button>`);
  $('#goBtn').onclick = () => { hide('intro'); startLesson(items, unit); };
  $('#introClose').onclick = leaveIntro;
}
function startUnit(unit) {
  if (unit.words) return startWords(unit);
  const list = unit.sheet.when, turn = whole(turns[unit.id]);
  turns[unit.id] = turn + 1; store.set('turns', turns);
  show('intro', `<button class="btn close" type="button" id="introClose" aria-label="Wróć do szkoły"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${catTag(unit.cat.coat, '', 'smile')}<h2>Kiedy to powiesz?</h2>${en('When you’d say it')}
    ${whenCard(list[turn % list.length])}
    <button class="btn main wide" type="button" id="goBtn">Zaczynamy</button>
    <button class="btn wide" type="button" id="introCheat">Najpierw ściąga</button>`);
  $('#goBtn').onclick = () => { hide('intro'); startLesson(chooseItems(unit), unit); };
  $('#introCheat').onclick = () => openCheat(unit);
  $('#introClose').onclick = leaveIntro;
}
// After "Następna lekcja" the finished lesson is still behind the card, so go all the way home.
function leaveIntro() { hide('intro'); if (lesson) toHome(); }
function startLesson(items, unit = null) {
  if (!items.length) return;
  lesson = { unit, queue: items.map(item => ({ item, again: false })), at: 0, right: 0, first: items.length, earned: 0, repeat: new Set() };
  $('#home').hidden = true; $('#lesson').hidden = false;
  nextTask();
}
$('#reviewBtn').onclick = () => startLesson(mix(dueItems().slice(0, SIZE)));
$('#closeBtn').onclick = toHome;
$('#helpBtn').onclick = () => { if (task) openCheat(task.item.unit); };

const ASK = {
  pick: ['Wybierz dobrą formę.', 'Pick the right form.'], ask: ['O co tu pytasz? Wybierz pytanie.', 'Which question word fits?'], case: ['Jaki to przypadek?', 'Which case does the gap need?'],
  mistake: ['Znajdź błąd i dotknij go.', 'Tap the word that’s wrong.'], why: ['Dlaczego właśnie tak?', 'Why is it like this?'],
  sort: ['Przeciągnij słowa albo dotknij słowa, a potem pola.', 'Drag, or tap a word and then a box.'],
  count: ['Dodawaj i patrz, co się zmienia.', 'Add more and watch the sentence change.'],
  story: ['Uzupełnij moją historię.', 'Fill in my story.'],
  meaning: ['Co to znaczy?', 'What does it mean?'], word: ['Jak to się nazywa po polsku?', 'What’s it called in Polish?'],
};
function say(text, eng = '', tone = '') { const b = $('#bubble'); b.className = 'bubble ' + tone; b.innerHTML = esc(text) + en(eng, 'small'); }
function mood(name) {
  const cat = $('#teacher'); setMood(cat, name); cat.classList.remove('bounce', 'shake'); void cat.getBoundingClientRect();
  if (name === 'happy' || name === 'love') cat.classList.add('bounce'); if (name === 'frown') cat.classList.add('shake');
}

function nextTask() {
  const entry = lesson.queue[lesson.at];
  if (!entry) return finish();
  const { item } = entry, box = $('#exercise');
  task = { item, again: entry.again, done: false, shown: performance.now(), blank: 0, errors: [] };
  const pct = lesson.at / lesson.queue.length * 100;
  $('.progress i').style.width = pct + '%'; $('.progress').setAttribute('aria-valuenow', Math.round(pct));
  $('.purse').textContent = `${fish} 🐟`;
  const cat = $('#teacher'); if (cat.dataset.coat !== item.unit.cat.coat || !cat.firstElementChild) { cat.dataset.coat = item.unit.cat.coat; drawCat(cat); }
  mood('idle'); gaze(cat, innerWidth / 2, innerHeight); say(...(entry.again ? ['Spróbujmy jeszcze raz.', 'Let’s try that one again.'] : ASK[item.type]));
  $('#feedback').hidden = true;
  box.className = 'exercise'; box.scrollTop = 0; DRAW[item.type](box, item);
}

const sceneOf = item => item.when && SCENES[item.when] ? sceneTag(...SCENES[item.when]) + '<br>' : '';
const hintLine = item => item.hint ? `<p class="hint">${esc(item.hint)}<span class="en" lang="en"> ${esc(item.hintEn)}</span></p>` : '';
const base = b => b ? ` <small>(${esc(b)})</small>` : '';
const optionList = options => {
  const long = options.some(o => o.length > 15);
  return `<div class="options ${long ? '' : 'two'}">${shuffle(options).map(o => `<button class="option ${long ? 'long' : ''}" type="button" data-option="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
};
// A sentence with its blank empty, or filled in once answered.
function sentence(item, fill = null, right = true) {
  const [before, after] = item.prompt.split('___');
  const mark = s => fill === null ? esc(s) : highlight(esc(s), item.trigger);
  const slot = `<span class="blank ${fill === null ? '' : right ? 'right' : 'missed'}">${fill === null ? '' : esc(fill)}</span>`;
  const tail = after.match(/^[.,!?”]*/)[0];
  return `${mark(before)}<span class="nowrap ${fill?.length > 15 ? 'wrap' : ''}">${slot}${fill === null && item.base ? '' : esc(tail)}</span>${fill === null && item.base ? base(item.base) + esc(tail) : ''}${mark(after.slice(tail.length))}`;
}

// Three other words of the unit, leaving out any that could also be right.
const otherWords = item => shuffle(item.unit.words.filter(w => w !== item.word && !w.skip.includes(item.word.key) && !item.word.skip.includes(w.key))).slice(0, 3);

const DRAW = {
  meaning(box, item) {
    box.innerHTML = `<div class="paper food-ask"><p class="sentence" lang="pl">${esc(item.word.pl)}</p></div>
      <div class="options two foods">${shuffle([item.word, ...otherWords(item)]).map(w => `<button class="option" type="button" data-option="${esc(w.en)}" lang="en">${art(w)}<span>${esc(w.en)}</span></button>`).join('')}</div>`;
  },
  word(box, item) {
    box.innerHTML = `<div class="paper food-ask">${art(item.word, 'big')}<p class="sentence" lang="en">${esc(item.word.en)}</p></div>${optionList([item.word.pl, ...otherWords(item).map(w => w.pl)])}`;
  },
  pick(box, item) {
    box.innerHTML = `<div class="paper">${sceneOf(item)}<p class="sentence">${sentence(item)}</p>${hintLine(item)}</div>${optionList([item.answer, ...item.wrong])}`;
  },
  ask(box, item) { DRAW.pick(box, item); },
  case(box, item) {
    const keys = Object.keys(CASES).filter(k => k === item.answer || item.wrong.includes(k));   // always in the same order, so the names sink in
    box.innerHTML = `<div class="paper">${sceneOf(item)}<p class="sentence">${sentence(item)}</p>${hintLine(item)}</div><div class="options cases">${keys.map(k => `<button class="option" type="button" data-option="${k}"><span>${CASES[k][0]}${en(CASES[k][1], 'small')}</span><i>${CASES[k][2]}</i></button>`).join('')}</div>`;
  },
  mistake(box, item) {
    box.innerHTML = `<div class="paper">${sceneOf(item)}<div class="words">${item.prompt.split(' ').map(w => `<button class="word" type="button" data-word="${esc(bare(w))}">${esc(w)}</button>`).join('')}</div>${hintLine(item)}</div>`;
  },
  why(box, item) {
    box.innerHTML = `<div class="paper">${sceneOf(item)}<p class="sentence">${esc(item.prompt)}</p><p class="question">${esc(item.question)}${en(item.questionEn, 'span')}</p></div>${optionList([item.answer, ...item.wrong])}`;
  },
  sort(box, item) {
    const words = shuffle(Object.values(item.piles).flat());
    box.innerHTML = `<div class="paper">${sceneOf(item)}<p class="sentence">${esc(item.prompt)}</p>${en(item.promptEn)}<div class="tray" data-tray>${words.map(w => `<button class="chip" type="button" data-chip="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>
      <div class="piles">${Object.keys(item.piles).map(p => `<div class="pile" data-pile="${esc(p)}"><h3>${esc(p)}${en(item.pilesEn?.[p] || GLOSSARY[p], 'small')}</h3></div>`).join('')}</div>
      <button class="btn main wide" type="button" id="sortCheck" style="margin-top:12px" hidden>Sprawdź</button>`;
    $('#sortCheck').onclick = checkSort;
  },
  count(box, item) {
    box.innerHTML = `<div class="paper"><div class="yard"><button class="btn" type="button" data-step="-1" aria-label="Zabierz">−</button><div class="herd"></div><button class="btn" type="button" data-step="1" aria-label="Dodaj">+</button></div>
      <p class="live" aria-live="polite"></p><div class="target">${sceneOf(item)}<p class="sentence">${sentence(item)}</p></div></div>${optionList([item.answer, ...item.wrong])}`;
    task.cats = 0; addCats(2);
  },
  story(box, item) {
    const parts = item.text.split(/\{(\d)\}/);
    // Punctuation stays on the same line as the blank before it.
    const html = parts.map((p, i) => {
      if (!(i % 2)) return esc(i ? p.replace(/^[.,!?”]+/, '') : p);
      return `<span class="nowrap"><span class="blank" data-blank="${p}"></span>${parts[i + 1].match(/^[.,!?”]*/)[0]}</span>`;
    }).join('');
    box.innerHTML = `<div class="paper story">${sceneOf(item)}<h2>${esc(item.title)}</h2><p class="sentence">${html}</p></div><div id="storyOptions"></div>`;
    drawBlank();
  },
};
const bare = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

/* ---------- Tapping answers ---------- */
$('#exercise').addEventListener('click', e => {
  if (!task || task.done) return;
  const { item } = task, opt = e.target.closest('[data-option]'), word = e.target.closest('[data-word]'), step = e.target.closest('[data-step]');
  if (step) return addCats(+step.dataset.step);
  if (e.target.closest('.herd button')) return addCats(-1);
  if (opt && item.type === 'story') return answerBlank(opt);
  if (opt) {
    const right = opt.dataset.option === item.answer;
    markOptions(opt, item.answer);
    if (item.word) return settle(right);
    const line = $('#exercise .sentence');
    line.innerHTML = item.type === 'why' ? highlight(esc(item.prompt), item.trigger) : sentence(item, item.form || item.answer, right);
    return settle(right);
  }
  if (word) {
    const right = word.dataset.word === item.bad;
    if (!right) word.classList.add('missed');
    const target = [...document.querySelectorAll('[data-word]')].find(w => w.dataset.word === item.bad);
    const text = target.textContent, at = text.indexOf(item.bad);
    target.classList.add('fixed'); target.innerHTML = `${esc(text.slice(0, at))}<s>${esc(item.bad)}</s><wbr>${esc(item.answer + text.slice(at + item.bad.length))}`;
    const keys = item.trigger.split(' ');
    document.querySelectorAll('[data-word]').forEach(w => { if (w !== target && keys.includes(w.dataset.word)) w.classList.add('key'); });
    settle(right);
  }
});
function markOptions(chosen, answer) {
  chosen.parentNode.classList.add('locked');
  chosen.parentNode.querySelectorAll('.option').forEach(o => { if (o.dataset.option === answer) o.classList.add('right'); });
  if (chosen.dataset.option !== answer) chosen.classList.add('missed');
}

/* ---------- Counter ---------- */
const thing = body => `<svg class="thing" viewBox="0 0 44 32" aria-hidden="true">${body}</svg>`;
const THINGS = {
  kielbasa: thing('<path d="M7 9Q22 33 37 9" fill="none" stroke="#8c3b28" stroke-width="13" stroke-linecap="round"/><path d="M7 9Q22 33 37 9" fill="none" stroke="#b9553b" stroke-width="9" stroke-linecap="round"/><path d="M12 13l4-3M20 20l3-5M29 17l1-5" stroke="#e39a7c" stroke-width="2" stroke-linecap="round"/>'),
  kabanos: thing('<path d="M5 21Q22 9 39 13" fill="none" stroke="#6e2b1e" stroke-width="7" stroke-linecap="round"/><path d="M5 21Q22 9 39 13" fill="none" stroke="#964130" stroke-width="4" stroke-linecap="round"/><path d="M12 17l1 2M20 13.5l1 2M29 12l0 2" stroke="#c97f68" stroke-width="1.6" stroke-linecap="round"/>'),
  pierog: thing('<path d="M4 23Q6 5 22 5T40 23Q22 31 4 23Z" fill="#f7e3b5" stroke="#cfa55f" stroke-width="2" stroke-linejoin="round"/><path d="M9 20l-1-5M14 14l-2-4M22 11V6M30 14l2-4M35 20l1-5" stroke="#cfa55f" stroke-width="1.8" stroke-linecap="round"/>'),
  tabletka: thing('<circle cx="22" cy="16" r="12" fill="#fff" stroke="#9db8c9" stroke-width="2.4"/><path d="M14 16h16" stroke="#9db8c9" stroke-width="2.4" stroke-linecap="round"/>'),
};
function addCats(n) {
  const next = Math.max(1, Math.min(9, task.cats + n)), herd = $('.herd');
  while (herd.children.length < next) {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Zabierz');
    b.innerHTML = task.item.icon ? THINGS[task.item.icon] : catTag(Object.keys(COATS)[herd.children.length % 8], '', 'idle'); drawCats(b); herd.append(b);
  }
  while (herd.children.length > next) herd.lastElementChild.remove();
  task.cats = next; $('.live').textContent = task.item.live[next];
  document.querySelectorAll('[data-step]').forEach(b => { b.disabled = next + +b.dataset.step < 1 || next + +b.dataset.step > 9; });
}

/* ---------- Sorting ---------- */
let drag = null, skipClick = false;
const place = (chip, home) => {
  chip.classList.remove('sel'); home.append(chip);
  $('#sortCheck').hidden = !!$('[data-tray]').children.length;
  if (!$('#sortCheck').hidden) $('#sortCheck').scrollIntoView({ block: 'nearest' });
};
$('#exercise').addEventListener('pointerdown', e => {
  const chip = e.target.closest('.chip'); skipClick = false;
  if (chip && !task.done && e.isPrimary) { drag = { chip, x: e.clientX, y: e.clientY, moved: false }; chip.setPointerCapture?.(e.pointerId); }
});
$('#exercise').addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 8) return;
  drag.moved = true; drag.chip.classList.add('drag'); drag.chip.style.transform = `translate(${dx}px, ${dy}px)`;
  const over = dropAt(e); document.querySelectorAll('.pile').forEach(p => p.classList.toggle('over', p === over));
});
const dropAt = e => document.elementsFromPoint(e.clientX, e.clientY).map(el => el.closest('.pile, [data-tray]')).find(Boolean);
const endDrag = e => {
  if (!drag) return;
  const { chip, moved } = drag; drag = null;
  chip.classList.remove('drag'); chip.style.transform = ''; document.querySelectorAll('.pile').forEach(p => p.classList.remove('over'));
  if (!moved) return;
  skipClick = true;
  const home = e.type === 'pointerup' && dropAt(e); if (home) place(chip, home);
};
$('#exercise').addEventListener('pointerup', endDrag);
$('#exercise').addEventListener('pointercancel', endDrag);
$('#exercise').addEventListener('click', e => {
  if (!task || task.done || task.item.type !== 'sort') return;
  if (skipClick) { skipClick = false; return; }
  const chip = e.target.closest('.chip'), pile = e.target.closest('.pile'), sel = $('.chip.sel');
  if (chip && !(sel && pile && chip !== sel)) { document.querySelectorAll('.chip').forEach(c => c.classList.toggle('sel', c === chip && c !== sel)); return; }
  if (pile && sel) place(sel, pile);
});
function checkSort() {
  let wrong = 0;
  document.querySelectorAll('.chip').forEach(c => {
    const ok = task.item.piles[c.closest('.pile').dataset.pile].includes(c.dataset.chip);
    c.classList.remove('sel'); c.classList.add(ok ? 'right' : 'missed'); if (!ok) wrong++;
  });
  $('#exercise').classList.add('locked'); $('#sortCheck').hidden = true;
  settle(!wrong);
}

/* ---------- Stories ---------- */
function drawBlank() {
  const { item, blank } = task, b = item.blanks[blank];
  document.querySelectorAll('[data-blank]').forEach(el => el.classList.toggle('now', +el.dataset.blank === blank && !!b));
  $('#storyOptions').innerHTML = b ? `<p class="question" style="margin-left:4px">${blank + 1}/${item.blanks.length}${base(b.base)}</p>${optionList([b.answer, ...b.wrong])}` : '';
  $('.blank.now')?.scrollIntoView({ block: 'nearest' });
}
function answerBlank(opt) {
  const b = task.item.blanks[task.blank], right = opt.dataset.option === b.answer, el = $(`[data-blank="${task.blank}"]`);
  el.textContent = b.answer; el.classList.add(right ? 'right' : 'missed');
  if (right) { say(pick(['Tak!', 'Dobrze!', 'Zgadza się!']), '', 'good'); mood('happy'); }
  else { task.errors.push(b); say(b.why, b.whyEn, 'bad'); mood('frown'); }
  task.blank++; drawBlank();
  if (task.blank === task.item.blanks.length) settle(!task.errors.length);
}

/* ---------- Feedback ---------- */
const PRAISE = ['Brawo!', 'Świetnie!', 'Super!', 'Doskonale!', 'Mrrr, dobrze!'], COMFORT = ['Prawie!', 'Jeszcze nie.', 'Nie tym razem.'];
function settle(right) {
  const { item, again } = task; task.done = true;
  $('#exercise').classList.add('locked');
  record(item, right, again);
  if (right) { fish++; lesson.earned++; store.set('fish', fish); if (!again) lesson.right++; }
  else {
    lesson.repeat.add(item);
    lesson.queue.splice(Math.min(lesson.queue.length, lesson.at + 4), 0, { item, again: true });   // back after three others
  }
  $('.purse').textContent = `${fish} 🐟`;
  const word = right ? pick(PRAISE) : pick(COMFORT);
  mood(right ? pick(['happy', 'happy', 'love']) : 'frown');
  say(right ? pick(['Mrrr…', 'Rybka dla ciebie!', 'Tak trzymaj!']) : item.word ? 'To słowo jeszcze wróci.' : 'To zdanie jeszcze wróci.', right ? '' : 'You’ll see this one again.', right ? 'good' : 'bad');
  const f = $('#feedback'); f.className = 'feedback' + (right ? '' : ' bad');
  const fixed = right ? '' : item.type === 'mistake' ? `Błąd: „${item.bad}”. Poprawnie: „${item.answer}”.` : item.type === 'sort' ? Object.entries(item.piles).map(([p, words]) => `${p}: ${words.join(', ')}`).join('; ')
    : ['pick', 'ask', 'count', 'why'].includes(item.type) ? `Poprawnie: ${item.answer}` : '';
  const slips = item.type === 'story' ? task.errors.map(b => `<p><b>${esc(b.answer)}</b>: ${explain(b.why)}</p>${en(b.whyEn)}`).join('') : '';
  f.innerHTML = `<h2>${word}${right ? ' +1 🐟' : ''}</h2><span class="rule-tag">${esc(item.rule)}</span>
    ${item.type === 'case' ? `<p><b>${esc(CASES[item.answer][0])}</b>${en(` · ${CASES[item.answer][1]}`, 'span')}<b>: ${esc(item.base)} → ${esc(item.base === item.base.toLowerCase() ? item.form.toLowerCase() : item.form)}</b></p>` : ''}${fixed ? `<p><b>${esc(fixed)}</b></p>` : ''}${item.type === 'ask' ? `<p><b>${esc(CASES[item.case][2])} → ${esc(CASES[item.case][0])}</b>${en(` · ${CASES[item.case][1]}`, 'span')}</p>` : ''}${slips}${item.word ? `<div class="food-line">${art(item.word)}<p><b>${esc(item.word.pl)}</b> = <span lang="en">${esc(item.word.en)}</span></p></div>${en(item.word.note)}` : `<p>${explain(item.why)}</p>${en(item.whyEn)}`}
    ${typeof RULES !== 'undefined' && RULES.has(item.rule) ? `<div class="more en" lang="en"><b>In more detail</b><p>${esc(RULES.get(item.rule))}</p></div>` : ''}
    <div class="row"><button class="btn report" type="button" id="reportBtn"></button><button class="btn main" type="button" id="nextBtn">Dalej</button></div>`;
  f.hidden = false; f.scrollTop = 0;
  const drawReport = () => { $('#reportBtn').textContent = reports[item.id] ? 'Zgłoszone ✓' : 'Zgłoś błąd'; $('#reportBtn').setAttribute('aria-pressed', !!reports[item.id]); };
  drawReport();
  $('#reportBtn').onclick = () => { if (reports[item.id]) delete reports[item.id]; else reports[item.id] = Date.now(); store.set('reports', reports); drawReport(); };
  $('#nextBtn').onclick = () => { lesson.at++; nextTask(); };
  $('#nextBtn').focus({ preventScroll: true });
}

function finish() {
  const { unit, right, first, earned, repeat } = lesson, good = right / first >= .8;
  task = null; $('.progress i').style.width = '100%';
  show('end', `${catTag(unit ? unit.cat.coat : 'ginger', '', good ? 'love' : 'smile')}<h2>${right === first ? 'Bezbłędnie!' : good ? 'Świetna lekcja!' : 'Dobra robota!'}</h2>
    <div class="stats"><div>Za pierwszym razem<b>${right} / ${first}</b></div><div>${plural(earned, 'Ryba', 'Ryby', 'Ryb')}<b>${earned} 🐟</b></div></div>
    ${repeat.size ? `<p>Do powtórki:</p><ul class="missed-list">${[...repeat].map(missedLine).join('')}</ul>` : '<p>Koty są z ciebie dumne.</p>'}
    ${unit ? '<button class="btn main wide" type="button" id="againBtn">Następna lekcja</button>' : ''}
    <button class="btn wide ${unit ? '' : 'main'}" type="button" id="homeBtn">Do szkoły</button>`);
  if (unit) $('#againBtn').onclick = () => { hide('end'); startUnit(unit); };
  $('#homeBtn').onclick = toHome;
  if (good && !matchMedia('(prefers-reduced-motion: reduce)').matches) confetti();
}
function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  for (let k = 0; k < 36; k++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = '<use href="#paw"/>';
    s.style.cssText = `left:${Math.random() * 100}%;fill:${pick(['#ef6f5e', '#ffc96b', '#2a7f80', '#d56a9a', '#8a63c9', '#3c9a5f'])};--x:${(Math.random() - .5) * 200}px;--r:${(Math.random() - .5) * 720}deg;--t:${2.2 + Math.random() * 1.8}s;--d:${Math.random() * .8}s`;
    box.append(s);
  }
  document.body.append(box); setTimeout(() => box.remove(), 5000);
}

/* ================= My mistakes ================= */
function solution(item) {
  if (item.word) return `${item.word.pl} = ${item.word.en}`;
  if (['pick', 'ask', 'count'].includes(item.type)) return item.prompt.replace('___', item.answer);
  if (item.type === 'case') return `${item.prompt.replace('___', item.form)} (${CASES[item.answer][0]})`;
  if (item.type === 'mistake') return item.prompt.replace(wordRe(item.bad), item.answer);
  return item.title || item.prompt;
}
const missedLine = item => `<li><span>${esc(solution(item))}<small>${esc(item.rule)}</small></span>${progress[item.id]?.missed ? `<b aria-label="Pomyłki">×${progress[item.id].missed}</b>` : ''}</li>`;
$('#missedBtn').onclick = () => {
  const list = missedItems();
  show('missed', `<h2>Moje błędy</h2>${en('The ones you miss most')}${list.length
    ? `<button class="btn main wide" type="button" id="drillBtn" style="margin:0 0 14px">Poćwicz ${list.length > SIZE ? 'najtrudniejsze' : 'je teraz'}</button><ul class="missed-list">${list.slice(0, 30).map(missedLine).join('')}</ul>`
    : `${catTag('ginger', '', 'smug')}<p>Na razie nie ma tu ani jednego błędu.</p>`}<button class="btn wide" type="button" data-hide="missed">Zamknij</button>`);
  if (list.length) $('#drillBtn').onclick = () => { hide('missed'); startLesson(mix(list.slice(0, SIZE))); };
};

/* ================= Settings ================= */
const reportText = () => ALL.filter(i => reports[i.id]).map(i => `${i.id} (${i.unit.title}, ${i.type}): ${solution(i)}`).join('\n');
function openSettings() {
  const n = ALL.filter(i => reports[i.id]).length;
  show('settings', `<h2>Ustawienia</h2>${en('Settings')}
    <button class="switch" type="button" role="switch" id="englishSwitch" aria-checked="${!!settings.english}">Objaśnienia po angielsku · Show English <i></i></button>
    <h3>Zgłoszone błędy · Reported mistakes: ${n}</h3>
    <button class="btn wide" type="button" id="copyBtn" ${n ? '' : 'disabled'}>Skopiuj listę</button>
    <textarea id="copyText" readonly hidden aria-label="Lista zgłoszeń"></textarea>
    <button class="btn wide" type="button" id="clearBtn" ${n ? '' : 'disabled'}>Wyczyść zgłoszenia</button>
    <h3>Postępy · Progress</h3>
    <button class="btn wide" type="button" id="resetBtn">Zacznij od nowa</button>
    <button class="btn main wide" type="button" data-hide="settings">Gotowe</button>`);
  $('#englishSwitch').onclick = e => {
    settings.english = !settings.english; store.set('settings', settings);
    e.currentTarget.setAttribute('aria-checked', settings.english); document.body.classList.toggle('no-en', !settings.english);
  };
  $('#copyBtn').onclick = async () => {
    try { await navigator.clipboard.writeText(reportText()); $('#copyBtn').textContent = 'Skopiowane ✓'; }
    catch { const t = $('#copyText'); t.hidden = false; t.value = reportText(); t.focus(); t.select(); }   // no clipboard access: select it by hand
  };
  $('#clearBtn').onclick = () => confirmThen('Wyczyścić zgłoszenia?', 'Skopiuj listę, jeśli jeszcze jej potrzebujesz.', 'Copy the list first if you still need it.', 'Wyczyść', () => { reports = {}; store.del('reports'); openSettings(); });
  $('#resetBtn').onclick = () => confirmThen('Zacząć od nowa?', 'Znikną wszystkie postępy, ryby i lista błędów. Zgłoszenia zostaną.', 'This clears your progress, fish and mistakes. Reports stay.', 'Zacznij od nowa', () => {
    progress = {}; fish = 0; store.del('progress'); store.del('fish'); hide('settings'); renderHome();
  });
}
$('#settingsBtn').onclick = openSettings;
function confirmThen(title, text, eng, yes, action) {
  show('confirm', `${catTag('ginger', '', 'shock')}<h2>${esc(title)}</h2><p>${esc(text)}</p>${en(eng)}<div class="row"><button class="btn" type="button" data-hide="confirm">Anuluj</button><button class="btn main" type="button" id="yesBtn">${esc(yes)}</button></div>`);
  $('#yesBtn').onclick = () => { hide('confirm'); action(); };
}

/* ================= Cats keep busy ================= */
const pointer = { x: 0, y: 0, t: -1e9 };
const LOUNGE = ['idle', 'smile', 'happy', 'think', 'smug', 'yawn', 'drowsy'];
setInterval(() => {
  const now = performance.now();
  document.querySelectorAll('svg.cat.lounge').forEach(svg => {
    if (!svg.getClientRects().length) return;
    if (!svg._next) svg._next = now + Math.random() * 4000;
    if (now > svg._next) {
      const next = svg.dataset.mood === 'idle' ? pick(LOUNGE) : 'idle'; setMood(svg, next);
      svg._next = now + (next === 'idle' ? 2500 + Math.random() * 4000 : 1900);
    }
    if (now - pointer.t < 3000) gaze(svg, pointer.x, pointer.y); else gaze(svg);
  });
  // The teacher thinks along with you, then nods off if you wander away.
  if (task && !task.done && !topSheet()) {
    const idle = now - Math.max(task.shown, pointer.t), cat = $('#teacher');
    if (idle > 45000) setMood(cat, 'sleep'); else if (idle > 9000) setMood(cat, 'think'); else if (['sleep', 'think'].includes(cat.dataset.mood)) setMood(cat, 'idle');
  }
}, 400);
const track = e => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.t = performance.now(); };
addEventListener('pointermove', track, { passive: true }); addEventListener('pointerdown', track, { passive: true });

document.addEventListener('keydown', e => {
  const sheet = topSheet();
  if (e.key === 'Escape') { if (sheet === 'end') toHome(); else if (sheet === 'intro') leaveIntro(); else if (sheet) hide(sheet); else if (lesson) toHome(); return; }
  if (sheet || !task || e.ctrlKey || e.metaKey) return;
  pointer.t = performance.now();
  if (task.done) return;                                        // Enter presses the focused "Dalej"
  if (/^[1-4]$/.test(e.key)) document.querySelectorAll('#exercise .option')[e.key - 1]?.click();
});

renderHome(); drawCats($('.logo'));
// Items fall due while the app sits in the background.
document.addEventListener('visibilitychange', () => { if (!document.hidden && !lesson) renderCounts(); });
