// Checks the lesson data, and keeps CONTENT.md in step with it.
//   node kocia-szkola/check.mjs           check everything
//   node kocia-szkola/check.mjs --write   check, then rewrite CONTENT.md
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const here = new URL('./', import.meta.url);
const read = path => readFileSync(new URL(path, here), 'utf8');
const problems = [];
const bad = (where, text) => problems.push(`${where}: ${text}`);

// Load the unit files in the order the page does.
const page = read('index.html');
const files = [...page.matchAll(/<(?:script src|link rel="stylesheet" href)="([^"]+)"/g)].map(m => m[1]);
const code = files.filter(f => f.startsWith('content/')).map(read).join('\n');
const { UNITS, SCENES, CASES, RULES, GUIDES, FOOD_ART } = vm.runInNewContext(`${code}\n;({ UNITS, SCENES, CASES, RULES, GUIDES, FOOD_ART })`);

/* ---------- Offline lists ---------- */
const sw = read('../sw.js'), menu = read('../index.html');
const listed = (menu.match(/href="kocia-szkola\/" data-files="([^"]*)"/)?.[1] || '').split(' ');
for (const f of files) {
  if (!existsSync(new URL(f, here))) bad('index.html', `${f} does not exist`);
  if (!sw.includes(`'kocia-szkola/${f}'`)) bad('sw.js', `FILES is missing kocia-szkola/${f}`);
  if (!listed.includes(f)) bad('../index.html', `data-files is missing ${f}`);
}
if (!existsSync(new URL('cover.jpg', here))) bad('kocia-szkola', 'cover.jpg does not exist');
for (const f of ['', 'cover.jpg']) if (!sw.includes(`'kocia-szkola/${f}'`)) bad('sw.js', `FILES is missing kocia-szkola/${f}`);
if (/(?:src|href)="https?:|url\("?https?:/.test(page + read('style.css'))) bad('kocia-szkola', 'loads something from another site');

/* ---------- Items ---------- */
const has = x => typeof x === 'string' && x.trim() !== '';
const L = '[\\p{L}\\p{N}]';
const count = (text, word) => [...text.matchAll(new RegExp(`(?<!${L})${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!${L})`, 'gu'))].length;
const ids = new Set(), prompts = new Set();
const NEEDS = { pick: ['prompt', 'answer'], ask: ['prompt', 'answer', 'trigger', 'case'], case: ['prompt', 'answer', 'base', 'form', 'trigger'], mistake: ['prompt', 'bad', 'answer', 'trigger'], why: ['prompt', 'question', 'questionEn', 'answer', 'trigger'], sort: ['prompt'], count: ['prompt', 'answer', 'trigger'], story: ['title', 'text'], meaning: ['prompt', 'answer'], word: ['prompt', 'answer'] };

const played = read('game.js').match(/const TYPES = \[([^\]]*)\]/)[1];
for (const t of Object.keys(NEEDS)) if (!played.includes(`'${t}'`)) bad('game.js', `TYPES is missing ${t}, so those items are never shown`);

function options(where, x) {
  if (!Array.isArray(x.wrong) || x.wrong.length < 2) return bad(where, 'needs at least two wrong options');
  const all = [x.answer, ...x.wrong];
  if (all.filter(o => o === x.answer).length !== 1) bad(where, `answer "${x.answer}" is also a wrong option`);
  if (new Set(all.map(o => o.toLowerCase())).size !== all.length) bad(where, 'duplicate options');
  if (!all.every(has)) bad(where, 'empty option');
}
// Food units are lists of words, so they have their own rules.
const foodWords = new Set(UNITS.flatMap(u => u.words || []).map(w => w.pl)), pictures = new Set();
function checkWords(u) {
  for (const key of ['id', 'title', 'en', 'blurb', 'blurbEn']) if (!has(u[key])) bad(u.id, `missing ${key}`);
  if (!has(u.cat?.name) || !read('cats.js').includes(`\n  ${u.cat.coat}: `)) bad(u.id, 'needs a cat with a known coat');
  if (u.group !== 'food') bad(u.id, `unknown group ${u.group}`);
  if (u.words.length < 12) bad(u.id, `only ${u.words.length} words`);
  for (const key of ['key', 'pl', 'en']) if (new Set(u.words.map(w => w[key].toLowerCase())).size !== u.words.length) bad(u.id, `two words share the same ${key}`);
  for (const w of u.words) {
    const at = `${u.id}: ${w.pl}`; pictures.add(w.art);
    if (!/^[a-z]+$/.test(w.key) || !has(w.pl) || !has(w.en)) bad(at, 'incomplete');
    if (!FOOD_ART[w.art]) bad(at, `no picture ${w.art}`);
    for (const k of w.skip) if (!u.words.some(x => x.key === k)) bad(at, `skips an unknown word ${k}`);
    if (u.words.filter(x => x !== w && !w.skip.includes(x.key) && !x.skip.includes(w.key)).length < 3) bad(at, 'fewer than three wrong answers left');
  }
  for (const i of u.items) {
    if (!has(i.id)) bad(u.id, 'item without an id'); else if (ids.has(i.id)) bad(i.id, 'repeated id'); else ids.add(i.id);
    if (!NEEDS[i.type]) { bad(i.id, `unknown type ${i.type}`); continue; }
    for (const key of [...NEEDS[i.type], 'rule']) if (!has(i[key])) bad(i.id, `missing ${key}`);
    if (i.type !== 'sort') continue;
    for (const key of ['promptEn', 'why', 'whyEn']) if (!has(i[key])) bad(i.id, `missing ${key}`);
    const all = Object.values(i.piles).flat();
    if (Object.keys(i.piles).length < 2 || new Set(all).size !== all.length) bad(i.id, 'needs two or more piles and no repeated words');
    for (const p of Object.keys(i.piles)) if (!has(i.pilesEn?.[p])) bad(i.id, `pile ${p} has no English`);
    for (const w of all) if (!foodWords.has(w)) bad(i.id, `"${w}" is not taught anywhere`);
  }
}
for (const u of UNITS) {
  if (u.words) { checkWords(u); continue; }
  for (const key of ['id', 'title', 'en', 'blurb', 'blurbEn']) if (!has(u[key])) bad(u.id, `missing ${key}`);
  for (const key of ['M', 'D', 'C', 'B', 'N', 'Ms', 'W']) if (!has(u.cat?.forms?.[key])) bad(u.id, `cat name is missing form ${key}`);
  if (!read('cats.js').includes(`\n  ${u.cat.coat}: `)) bad(u.id, `unknown coat ${u.cat.coat}`);
  if (![undefined, 'case', 'life', 'med'].includes(u.group)) bad(u.id, `unknown group ${u.group}, so it is not on the home screen`);
  const s = u.sheet;
  if (!has(s?.rule) || !has(s?.ruleEn)) bad(u.id, 'cheat sheet needs a rule in both languages');
  if (s.examples?.length !== 3) bad(u.id, 'cheat sheet needs 3 examples');
  if (!s.table?.every(r => r.length === s.table[0].length)) bad(u.id, 'cheat sheet table rows differ in length');
  if (!(s.when?.length >= 4)) bad(u.id, 'needs at least 4 situations');
  for (const w of s.when) for (const key of ['place', 'placeEn', 'say', 'note', 'noteEn']) if (!has(w[key])) bad(u.id, `a situation is missing ${key}`);
  const guide = GUIDES[u.id] || [];
  if (guide.length < 5) bad(u.id, 'the English guide needs at least 5 sections');
  for (const [h, text, list] of guide) if (!has(h) || !has(text) || !list?.length || !list.every(x => x.length === 2 && x.every(has))) bad(u.id, `English guide section "${h}" is incomplete`);
  if (u.items.length < 30) bad(u.id, `only ${u.items.length} items`);
  if (u.items.filter(i => i.when).length * 2 < u.items.length) bad(u.id, 'under half the items say when you would use them');

  for (const i of u.items) {
    const at = i.id || `${u.id}: item without an id`;
    if (!has(i.id)) bad(u.id, 'item without an id'); else if (ids.has(i.id)) bad(at, 'repeated id'); else ids.add(i.id);
    if (!NEEDS[i.type]) { bad(at, `unknown type ${i.type}`); continue; }
    for (const key of [...NEEDS[i.type], 'rule', 'why', 'whyEn']) if (!has(i[key])) bad(at, `missing ${key}`);
    if (!has(RULES.get(i.rule))) bad(at, `no longer English explanation in rules.js for "${i.rule}"`);
    if (i.when && !SCENES[i.when]) bad(at, `unknown scene ${i.when}`);
    if (i.hint && !has(i.hintEn)) bad(at, 'hint has no English');
    const key = i.prompt && i.type !== 'why' ? i.prompt : i.id; if (prompts.has(key)) bad(at, 'repeated prompt'); else prompts.add(key);
    if (i.trigger && !count(i.prompt, i.trigger)) bad(at, `trigger "${i.trigger}" is not in the prompt`);
    if (['pick', 'ask', 'case', 'why', 'count'].includes(i.type)) options(at, i);
    if (i.type === 'case') for (const k of [i.answer, ...i.wrong]) if (!CASES[k]) bad(at, `unknown case ${k}`);
    if (['pick', 'ask', 'case', 'count'].includes(i.type) && i.prompt.split('___').length !== 2) bad(at, 'prompt needs exactly one ___');
    if (i.type === 'ask' && !count(CASES[i.case]?.[2] || '', i.answer.toLowerCase())) bad(at, `"${i.answer}" is not a question of case ${i.case}`);
    if (i.type === 'mistake' && (count(i.prompt, i.bad) !== 1 || i.bad.includes(' '))) bad(at, `"${i.bad}" must be one word that appears once`);
    if (i.type === 'mistake' && i.bad === i.answer) bad(at, 'the fix is the same as the mistake');
    if (i.type === 'sort') {
      const words = Object.values(i.piles || {}).flat();
      if (Object.keys(i.piles || {}).length < 2 || new Set(words).size !== words.length) bad(at, 'needs two or more piles and no repeated words');
    }
    if (i.type === 'count') for (let n = 1; n <= 9; n++) if (!has(i.live?.[n])) bad(at, `no sentence for ${n} cats`);
    if (i.icon && !read('game.js').includes(`\n  ${i.icon}: thing(`)) bad(at, `unknown icon ${i.icon}`);
    if (i.type === 'story') {
      const slots = [...i.text.matchAll(/\{(\d)\}/g)].map(m => +m[1]);
      if (slots.join() !== i.blanks.map((_, n) => n).join()) bad(at, 'blanks and {n} markers do not match');
      i.blanks.forEach((b, n) => { options(`${at} blank ${n + 1}`, b); if (!has(b.why) || !has(b.whyEn)) bad(at, `blank ${n + 1} has no explanation`); });
    }
  }
}

for (const k of Object.keys(FOOD_ART)) if (!pictures.has(k)) bad('jedzenie-obrazki.js', `no word uses ${k}`);
const used = new Set(UNITS.flatMap(u => u.items.map(i => i.rule)));
for (const r of RULES.keys()) if (!used.has(r)) bad('rules.js', `no item uses "${r}"`);
const ruleNames = [...read('content/rules.js').matchAll(/^  \[\[(.*?)\], '/gm)].flatMap(m => [...m[1].matchAll(/'([^']*)'/g)].map(x => x[1]));
for (const [n, r] of ruleNames.entries()) if (ruleNames.indexOf(r) !== n) bad('rules.js', `"${r}" is explained twice`);

/* ---------- CONTENT.md ---------- */
const TITLES = { ask: 'Wybierz pytanie', case: 'Który to przypadek?', pick: 'Wybierz formę', mistake: 'Znajdź błąd', why: 'Dlaczego tak?', sort: 'Posortuj', count: 'Ile kotów?', story: 'Historia' };
const out = ['# Kocia Szkoła: wszystkie zdania', '', 'Made from the files in `content/` by `node kocia-szkola/check.mjs --write`. Fix mistakes there, not here.', ''];
const extra = i => `  - ${i.rule}: ${i.why} / ${i.whyEn}`;
for (const u of UNITS) {
  if (u.words) {
    out.push(`## ${u.title} · ${u.en} (${u.cat.name}, ${u.words.length} words)`, '', ...u.words.map(w => `- \`${w.art}\` **${w.pl}** = ${w.en}${w.note ? `. ${w.note}` : ''}`), '');
    for (const i of u.items.filter(i => i.type === 'sort')) out.push(`- \`${i.id}\` ${i.prompt} (${i.promptEn}) ${Object.entries(i.piles).map(([p, w]) => `**${p}**: ${w.join(', ')}`).join('; ')}`, extra(i));
    out.push(''); continue;
  }
  out.push(`## ${u.title} · ${u.en} (${u.cat.name}, ${u.items.length})`, '', `${u.sheet.rule}`, '', `*${u.sheet.ruleEn}*`, '', `Imię: ${Object.values(u.cat.forms).join(', ')}`, '');
  const [head, ...rows] = u.sheet.table;
  out.push(`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.join(' | ')} |`), '', ...u.sheet.examples.map(x => `- ${x}`), '', '### Kiedy tego używamy?', '');
  for (const w of u.sheet.when) out.push(`- **${w.place}** (${w.placeEn}): „${w.say}” ${w.note} / ${w.noteEn}`);
  out.push('', '### English guide', '');
  for (const [h, text, list] of GUIDES[u.id] || []) out.push(`**${h}.** ${text}`, '', ...list.map(([pl, eng]) => `- ${pl} = ${eng}`), '');
  for (const type of Object.keys(TITLES)) {
    const list = u.items.filter(i => i.type === type); if (!list.length) continue;
    out.push('', `### ${TITLES[type]}`, '');
    for (const i of list) {
      const scene = i.when ? ` [${SCENES[i.when][0]}]` : '', given = i.base ? ` (${i.base})` : '', hint = i.hint ? ` {${i.hint}}` : '';
      if (['pick', 'ask', 'count'].includes(type)) out.push(`- \`${i.id}\`${scene} ${i.prompt.replace('___', `**${i.answer}**`)}${given}${hint}${i.case ? ` → ${CASES[i.case][0]}` : ''} ✗ ${i.wrong.join(', ')}`, extra(i));
      if (type === 'case') out.push(`- \`${i.id}\`${scene} ${i.prompt.replace('___', `**${i.form}**`)}${given}${hint} → **${CASES[i.answer][0]}** ✗ ${i.wrong.map(k => CASES[k][0]).join(', ')}`, extra(i));
      if (type === 'mistake') out.push(`- \`${i.id}\`${scene} ✗ ${i.prompt}${hint} → ${i.bad} → **${i.answer}**`, extra(i));
      if (type === 'why') out.push(`- \`${i.id}\`${scene} ${i.prompt} ${i.question} **${i.answer}** ✗ ${i.wrong.join(' ✗ ')}`, extra(i));
      if (type === 'sort') out.push(`- \`${i.id}\`${scene} ${i.prompt} ${Object.entries(i.piles).map(([p, w]) => `**${p}**: ${w.join(', ')}`).join('; ')}`, extra(i));
      if (type === 'count') out.push(...Object.values(i.live).map(x => `  - ${x}`));
      if (type === 'story') {
        out.push(`- \`${i.id}\`${scene} **${i.title}**: ${i.text.replace(/\{(\d)\}/g, (_, n) => `**${i.blanks[n].answer}**`).replaceAll('\n', ' ')}`);
        for (const b of i.blanks) out.push(`  - ${b.answer} ✗ ${b.wrong.join(', ')}: ${b.why} / ${b.whyEn}`);
        out.push(extra(i));
      }
    }
  }
  out.push('');
}
out.push('## Dokładniej: the longer English explanations', '', ...[...RULES].map(([r, text]) => `- **${r}**: ${text}`), '');
const content = out.join('\n');
if (process.argv.includes('--write')) writeFileSync(new URL('CONTENT.md', here), content);
else if (!existsSync(new URL('CONTENT.md', here)) || read('CONTENT.md') !== content) bad('CONTENT.md', 'out of date, run with --write');

if (problems.length) { console.error(problems.join('\n') + `\n\n${problems.length} problem(s).`); process.exit(1); }
console.log(`All good. ${UNITS.map(u => `${u.title} ${u.items.length}`).join(', ')}.`);
