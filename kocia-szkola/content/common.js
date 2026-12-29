/* Shared by every unit file. Load this one first.

   A unit is UNITS.push({ id, title, en, blurb, blurbEn, cat, sheet, items }).
   The group picks the section on the home screen: 'case' is "Przypadki", 'life' "W praktyce", 'food' "Jedzenie", 'med' "Dla medyków"; the rest are grammar.
   Item ids must never change or be reused: saved progress is stored under them.

   Every item has: id, type, rule (what it practises), why + whyEn (one-line explanation).
   The longer English explanation of each rule is in rules.js,
   and the English side of each cheat sheet is in guides.js.
   Optional: when (a key of SCENES), trigger (the word in the prompt that forces the form),
   base (dictionary form, shown in brackets), hint + hintEn (extra context),
   first: 1, 2... (taught in that order, before the rest of the unit).

   type 'pick'     prompt with ___, answer, wrong: []
   type 'ask'      prompt with ___ where a question word goes, answer = that word, wrong: [], case = the key of CASES it leads to
   type 'case'     prompt with ___, base, answer = a key of CASES, form = the word in that case, wrong: [keys]
   type 'mistake'  prompt = a sentence with one wrong word, bad = that word, answer = the fix
   type 'why'      prompt = a sentence, question + questionEn, answer, wrong: []
   type 'sort'     prompt = the task, piles: { name: [words] }
   type 'count'    prompt with a number and ___, answer, wrong: [], live: { 1: sentence, ... },
                   icon: kielbasa, kabanos, pierog or tabletka (cats if left out)
   type 'story'    title, text with {0} {1} ..., blanks: [{ base, answer, wrong, why, whyEn }]

   Food units have words: [{ key, pl, en, note, skip, art }] instead of a sheet. Two item types belong to them, made in jedzenie.js:
   type 'meaning'  shows the Polish word, the answers are foods with pictures
   type 'word'     shows a food, the answers are Polish words
   Their wrong answers are other words of the same unit, picked anew each time. */
const UNITS = [];

// The seven cases: name, English name, the question each one answers. Shown in this order.
const CASES = {
  M: ['mianownik', 'nominative', 'kto? co?'], D: ['dopełniacz', 'genitive', 'kogo? czego?'], C: ['celownik', 'dative', 'komu? czemu?'],
  B: ['biernik', 'accusative', 'kogo? co?'], N: ['narzędnik', 'instrumental', 'z kim? czym?'],
  Ms: ['miejscownik', 'locative', 'o kim? o czym?'], W: ['wołacz', 'vocative', 'hej!'],
};

// Where you would say it. Shown as a small label above an exercise.
const SCENES = {
  sklep: ['W sklepie', 'At the shop'], kawiarnia: ['W kawiarni', 'At a café'], dom: ['W domu', 'At home'],
  kuchnia: ['W kuchni', 'In the kitchen'], telefon: ['Przez telefon', 'On the phone'], rodzina: ['O rodzinie', 'Talking about family'],
  praca: ['O pracy', 'Talking about work'], lekarz: ['U lekarza', 'At the doctor’s'], spacer: ['Na spacerze', 'Out for a walk'],
  goscie: ['Gdy masz gości', 'When you have guests'], podroz: ['W podróży', 'Travelling'], znajomi: ['Ze znajomymi', 'With friends'],
  opis: ['Gdy coś opisujesz', 'Describing something'], zyczenia: ['Życzenia', 'Good wishes'], miasto: ['Na mieście', 'Around town'],
  zguba: ['Gdy czegoś szukasz', 'Looking for something'], czat: ['Na czacie', 'Texting'], oficjalnie: ['Oficjalnie', 'Being formal'],
  lada: ['Przy ladzie', 'At the deli counter'], gabinet: ['W gabinecie', 'In the exam room'],
  dyzur: ['Na dyżurze', 'On shift'], raport: ['Raport dla zespołu', 'Reporting to a colleague'], nagle: ['Nagły przypadek', 'Emergency'],
  zwierzaki: ['O zwierzakach', 'Talking about pets'], poznanie: ['Gdy kogoś poznajesz', 'Meeting someone'],
  kalendarz: ['Przy kalendarzu', 'Looking at the calendar'], pogoda: ['O pogodzie', 'Talking about the weather'],
};

// The English name is added the first time each term shows up. Keys are word stems.
const GLOSSARY = {
  'mianownik': 'nominative', 'dopełniacz': 'genitive', 'celownik': 'dative', 'biernik': 'accusative',
  'narzędnik': 'instrumental', 'miejscownik': 'locative', 'wołacz': 'vocative',
  'męski': 'masculine', 'żeńsk': 'feminine', 'nijaki': 'neuter', 'żywotn': 'animate, a living thing',
  'przyim': 'preposition', 'rzeczownik': 'noun', 'przymiotnik': 'adjective', 'spółgłos': 'consonant',
  'końców': 'ending', 'przeczeni': 'negation', 'podmiot': 'subject', 'bezokolicznik': 'infinitive',
  'liczebnik': 'numeral', 'zbiorow': 'collective',
};
