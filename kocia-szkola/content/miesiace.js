/* Months and seasons: the names, then w styczniu, od stycznia, pierwszego stycznia, zimą.
   Where Polish allows two forms (latem / w lecie, na jesieni / na jesień), the other one is never offered as a wrong answer. */
UNITS.push({
  id: 'miesiace', group: 'life', title: 'Miesiące i pory roku', en: 'Months and seasons',
  blurb: 'Styczeń, luty, marzec… i wiosna! Kiedy masz urodziny?', blurbEn: 'The twelve months and four seasons, and how to say in May, since March, on the first of June and in winter.',
  cat: { name: 'Majka', coat: 'sunny', forms: { M: 'Majka', D: 'Majki', C: 'Majce', B: 'Majkę', N: 'Majką', Ms: 'Majce', W: 'Majko!' } },
  sheet: {
    rule: 'Kiedy? Miesiąc: „w” i miejscownik, na przykład „w maju”. Pora roku: sama końcówka, na przykład „latem”. Po „od” i „do” oraz w dacie jest dopełniacz: od maja, pierwszego maja.',
    ruleEn: 'For “in May”, use w and the locative: w maju. For “in summer”, the ending alone is enough: latem. After od (since) and do (until), and in dates, use the genitive: od maja, pierwszego maja. The numbers in the table match the months, so 1 is January.',
    table: [
      ['Co?', 'Kiedy?', 'Od kiedy?'],
      ['1. styczeń', 'w styczniu', 'od stycznia'],
      ['2. luty', 'w lutym', 'od lutego'],
      ['3. marzec', 'w marcu', 'od marca'],
      ['4. kwiecień', 'w kwietniu', 'od kwietnia'],
      ['5. maj', 'w maju', 'od maja'],
      ['6. czerwiec', 'w czerwcu', 'od czerwca'],
      ['7. lipiec', 'w lipcu', 'od lipca'],
      ['8. sierpień', 'w sierpniu', 'od sierpnia'],
      ['9. wrzesień', 'we wrześniu', 'od września'],
      ['10. październik', 'w październiku', 'od października'],
      ['11. listopad', 'w listopadzie', 'od listopada'],
      ['12. grudzień', 'w grudniu', 'od grudnia'],
      ['wiosna', 'wiosną', 'od wiosny'],
      ['lato', 'latem', 'od lata'],
      ['jesień', 'jesienią', 'od jesieni'],
      ['zima', 'zimą', 'od zimy'],
    ],
    examples: ['Majka ma urodziny w maju.', 'Od maja do września śpi na balkonie.', 'Zimą nie wychodzi spod koca.'],
    when: [
      { place: 'Gdy mówisz o urodzinach', placeEn: 'Talking about birthdays', say: 'Mam urodziny w lipcu, dziesiątego lipca.', note: 'Miesiąc: w lipcu. Dokładny dzień: dziesiątego lipca.', noteEn: 'In July: w lipcu. On an exact day: lipca, with no word for “on”.' },
      { place: 'Gdy planujesz podróż', placeEn: 'Planning a trip', say: 'Lecimy do Polski w czerwcu i zostajemy do sierpnia.', note: '„W” łączy się tu z miejscownikiem, a „do” z dopełniaczem.', noteEn: 'In June, until August: two small words, two different endings.' },
      { place: 'Gdy rozmawiasz o pogodzie', placeEn: 'Chatting about the weather', say: 'Zimą jest zimno, ale latem nie ma czym oddychać!', note: 'Pora roku nie potrzebuje „w”: zimą, latem.', noteEn: 'Seasons don’t need a word for “in”. Nie ma czym oddychać = it’s stifling.' },
      { place: 'W gabinecie', placeEn: 'In the exam room', say: 'Od kiedy pana boli? Od marca czy od kwietnia?', note: 'Po „od” jest dopełniacz: od marca, od kwietnia.', noteEn: 'Asking when a symptom began: od and the genitive.' },
      { place: 'Gdy umawiasz wizytę', placeEn: 'Booking an appointment', say: 'Czy jest wolny termin we wrześniu?', note: 'Przed „wrześniu” mówimy „we”, bo tak jest łatwiej.', noteEn: 'We instead of w, only because w wrześniu is hard to say.' },
    ],
  },
  items: [
    /* The names of the months */
    { id: 'mpr-01', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Pierwszy miesiąc roku to ___.', answer: 'styczeń', wrong: ['sierpień', 'czerwiec', 'grudzień'], trigger: 'Pierwszy', rule: 'nazwy miesięcy', why: 'Styczeń to miesiąc numer 1. Potem jest luty.', whyEn: 'Styczeń = January. Don’t mix it up with sierpień, August.' },
    { id: 'mpr-02', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Najkrótszy miesiąc to ___.', answer: 'luty', wrong: ['lipiec', 'listopad', 'maj'], trigger: 'Najkrótszy', rule: 'nazwy miesięcy', why: 'Luty ma 28 albo 29 dni.', whyEn: 'Luty = February, the shortest month.' },
    { id: 'mpr-03', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Styczeń, luty, ___.', answer: 'marzec', wrong: ['maj', 'kwiecień', 'czerwiec'], trigger: 'luty', rule: 'nazwy miesięcy', why: 'Styczeń, luty, marzec.', whyEn: 'Marzec = March. Maj is May.' },
    { id: 'mpr-04', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Luty, marzec, ___, maj.', answer: 'kwiecień', wrong: ['czerwiec', 'sierpień', 'październik'], trigger: 'marzec', rule: 'nazwy miesięcy', why: 'Kwiecień to czas kwiatów. Te słowa są podobne!', whyEn: 'Kwiecień = April. Think of kwiat, a flower.' },
    { id: 'mpr-05', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Marzec, kwiecień, ___.', answer: 'maj', wrong: ['sierpień', 'lipiec', 'czerwiec'], trigger: 'kwiecień', rule: 'nazwy miesięcy', why: 'Kwiecień, maj, czerwiec.', whyEn: 'Maj = May, the easiest one.' },
    { id: 'mpr-06', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Szósty miesiąc roku to ___.', answer: 'czerwiec', wrong: ['lipiec', 'sierpień', 'kwiecień'], trigger: 'Szósty', rule: 'nazwy miesięcy', why: 'Czerwiec to miesiąc numer 6, a lipiec numer 7.', whyEn: 'Czerwiec = June. It comes just before lipiec, July.' },
    { id: 'mpr-07', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Maj, czerwiec, ___.', answer: 'lipiec', wrong: ['luty', 'listopad', 'wrzesień'], trigger: 'czerwiec', rule: 'nazwy miesięcy', why: 'Czerwiec, lipiec, sierpień. W lipcu kwitną lipy.', whyEn: 'Lipiec = July, named after lipa, the linden tree.' },
    { id: 'mpr-08', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Drugi miesiąc wakacji to ___.', hint: 'Pierwszy to lipiec.', hintEn: 'Polish school holidays last two months. The first is July.', answer: 'sierpień', wrong: ['styczeń', 'wrzesień', 'czerwiec'], trigger: 'wakacji', rule: 'nazwy miesięcy', why: 'Wakacje trwają cały lipiec i cały sierpień.', whyEn: 'Sierpień = August. It’s named after sierp, a sickle, for the harvest.' },
    { id: 'mpr-09', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Dziewiąty miesiąc roku to ___.', answer: 'wrzesień', wrong: ['sierpień', 'październik', 'grudzień'], trigger: 'Dziewiąty', rule: 'nazwy miesięcy', why: 'Wrzesień to miesiąc numer 9. Kwitną wtedy wrzosy.', whyEn: 'Wrzesień = September, when heather (wrzos) flowers.' },
    { id: 'mpr-10', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Sierpień, wrzesień, ___.', answer: 'październik', wrong: ['listopad', 'luty', 'grudzień'], trigger: 'wrzesień', rule: 'nazwy miesięcy', why: 'Wrzesień, październik, listopad.', whyEn: 'Październik = October, the longest name of all.' },
    { id: 'mpr-11', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Przedostatni miesiąc roku to ___.', hint: 'Miesiąc numer 11.', hintEn: 'Month number 11.', answer: 'listopad', wrong: ['lipiec', 'październik', 'grudzień'], trigger: 'Przedostatni', rule: 'nazwy miesięcy', why: 'Liście opadają, więc jest listopad.', whyEn: 'Listopad = November. The name means “leaf fall”.' },
    { id: 'mpr-12', first: 1, type: 'pick', when: 'kalendarz', prompt: 'Ostatni miesiąc roku to ___.', answer: 'grudzień', wrong: ['styczeń', 'listopad', 'wrzesień'], trigger: 'Ostatni', rule: 'nazwy miesięcy', why: 'Grudzień kończy rok, a styczeń go zaczyna.', whyEn: 'Grudzień = December.' },

    /* The names of the seasons */
    { id: 'mpr-13', first: 2, type: 'pick', when: 'pogoda', prompt: 'Zima, ___, lato, jesień.', answer: 'wiosna', wrong: ['pora', 'pogoda'], trigger: 'Zima', rule: 'pory roku: nazwy', why: 'Zima, wiosna, lato, jesień.', whyEn: 'Wiosna = spring.' },
    { id: 'mpr-14', first: 2, type: 'pick', when: 'pogoda', prompt: 'Najcieplejsza pora roku to ___.', answer: 'lato', wrong: ['zima', 'wiosna', 'jesień'], trigger: 'Najcieplejsza', rule: 'pory roku: nazwy', why: 'Lato jest ciepłe. To lato: rodzaj nijaki.', whyEn: 'Lato = summer. It’s the only neuter season.' },
    { id: 'mpr-15', first: 2, type: 'pick', when: 'pogoda', prompt: 'Kolorowe liście, deszcz i grzyby: to ___.', answer: 'jesień', wrong: ['wiosna', 'zima', 'lato'], trigger: 'Kolorowe liście', rule: 'pory roku: nazwy', why: 'Najpierw lato, potem jesień. Ta jesień: rodzaj żeński.', whyEn: 'Jesień = autumn, and it’s feminine.' },
    { id: 'mpr-16', first: 2, type: 'pick', when: 'pogoda', prompt: 'Najzimniejsza pora roku to ___.', answer: 'zima', wrong: ['lato', 'jesień', 'wiosna'], trigger: 'Najzimniejsza', rule: 'pory roku: nazwy', why: 'Zimą jest zimno. Te słowa są podobne!', whyEn: 'Zima = winter. Think of zimno, cold.' },
    { id: 'mpr-17', type: 'pick', when: 'kalendarz', prompt: 'Rok ma cztery ___ roku.', base: 'pora', answer: 'pory', wrong: ['pora', 'pór', 'porą'], trigger: 'cztery', rule: 'pory roku: nazwy', why: 'Jedna pora roku, cztery pory roku.', whyEn: 'Pora roku = season, literally “time of the year”.' },

    /* In a month: which one? */
    { id: 'mpr-18', type: 'pick', when: 'znajomi', prompt: 'Sylwester jest w ___.', hint: 'Ostatni dzień roku.', hintEn: 'New Year’s Eve.', answer: 'grudniu', wrong: ['styczniu', 'lutym', 'listopadzie'], trigger: 'Sylwester', rule: 'kiedy? w styczniu', why: 'Sylwester jest trzydziestego pierwszego grudnia.', whyEn: 'New Year’s Eve is in December: w grudniu.' },
    { id: 'mpr-19', type: 'pick', when: 'znajomi', prompt: 'Walentynki są w ___.', answer: 'lutym', wrong: ['marcu', 'maju', 'styczniu'], trigger: 'Walentynki', rule: 'w lutym, w listopadzie', why: 'Walentynki są czternastego lutego, czyli w lutym.', whyEn: 'Valentine’s Day is in February: w lutym.' },
    { id: 'mpr-20', type: 'pick', when: 'rodzina', prompt: 'W Polsce rok szkolny zaczyna się we ___.', answer: 'wrześniu', wrong: ['sierpniu', 'październiku', 'styczniu'], trigger: 'we', rule: 'we wrześniu', why: 'Szkoła zaczyna się we wrześniu. Słowo „we” to wskazówka.', whyEn: 'School starts in September. We is a clue: only wrześniu needs it.' },
    { id: 'mpr-21', type: 'pick', when: 'rodzina', prompt: 'Dzień Matki jest w ___.', hint: 'Dwudziestego szóstego dnia miesiąca numer 5.', hintEn: 'On the 26th day of month number 5.', answer: 'maju', wrong: ['marcu', 'czerwcu', 'kwietniu'], trigger: 'Dzień Matki', rule: 'kiedy? w styczniu', why: 'W Polsce Dzień Matki jest zawsze dwudziestego szóstego maja.', whyEn: 'In Poland it’s always the 26th of May.' },

    /* In a month: the ending */
    { id: 'mpr-22', type: 'pick', when: 'poznanie', prompt: 'Mam urodziny w ___.', base: 'styczeń', answer: 'styczniu', wrong: ['styczeń', 'stycznia', 'styczniem'], trigger: 'w', rule: 'kiedy? w styczniu', why: 'Kiedy? W styczniu. Po „w” jest tu miejscownik.', whyEn: 'In January: w and the locative, -u.' },
    { id: 'mpr-23', type: 'pick', when: 'podroz', prompt: 'Byliśmy nad morzem w ___.', base: 'lipiec', answer: 'lipcu', wrong: ['lipiec', 'lipca', 'lipcem'], trigger: 'w', rule: 'marzec → marca: znika „e”', why: 'Lipiec, ale w lipcu. „Ie” znika.', whyEn: 'The ie drops out: lipiec → w lipcu.' },
    { id: 'mpr-24', type: 'pick', when: 'spacer', prompt: 'W parku najładniej jest w ___.', base: 'maj', answer: 'maju', wrong: ['maj', 'maja', 'majem'], trigger: 'w', rule: 'kiedy? w styczniu', why: 'Kiedy? W maju.', whyEn: 'In May: w maju.' },
    { id: 'mpr-25', type: 'pick', when: 'zwierzaki', prompt: 'Nasz kot urodził się w ___.', base: 'marzec', answer: 'marcu', wrong: ['marzec', 'marca', 'marzcu'], trigger: 'w', rule: 'marzec → marca: znika „e”', why: 'Marzec, ale w marcu. „Rz” zmienia się w „r”.', whyEn: 'Marzec → w marcu: the e goes, and rz becomes r.' },
    { id: 'mpr-26', type: 'pick', when: 'pogoda', prompt: 'Czasem pada śnieg nawet w ___.', base: 'kwiecień', answer: 'kwietniu', wrong: ['kwiecień', 'kwietnia', 'kwietniem'], trigger: 'w', rule: 'marzec → marca: znika „e”', why: 'Kwiecień, ale w kwietniu. „Ć” zmienia się w „t”.', whyEn: 'Kwiecień → w kwietniu. The ci turns into t.' },
    { id: 'mpr-27', type: 'pick', when: 'rodzina', prompt: 'Moja siostra bierze ślub w ___.', base: 'sierpień', answer: 'sierpniu', wrong: ['sierpień', 'sierpnia', 'sierpniem'], trigger: 'w', rule: 'kiedy? w styczniu', why: 'Kiedy jest ślub? W sierpniu.', whyEn: 'In August: sierpień → w sierpniu.' },
    { id: 'mpr-28', type: 'pick', when: 'praca', prompt: 'Zaczynam nową pracę w ___.', base: 'październik', answer: 'październiku', wrong: ['październik', 'października', 'październikiem'], trigger: 'w', rule: 'kiedy? w styczniu', why: 'Październik jest długi, ale prosty: w październiku.', whyEn: 'Long but regular: just add -u.' },
    { id: 'mpr-29', type: 'pick', when: 'praca', prompt: 'Egzaminy kończą się w ___.', base: 'czerwiec', answer: 'czerwcu', wrong: ['czerwiec', 'czerwca', 'czerwiecu'], trigger: 'w', rule: 'marzec → marca: znika „e”', why: 'Czerwiec, ale w czerwcu.', whyEn: 'The ie drops out again, as in lipiec → w lipcu.' },
    { id: 'mpr-30', type: 'pick', when: 'pogoda', prompt: 'Szybko robi się ciemno w ___.', base: 'listopad', answer: 'listopadzie', wrong: ['listopad', 'listopada', 'listopadu'], trigger: 'w', rule: 'w lutym, w listopadzie', why: 'Tylko listopad ma „-dzie”: w listopadzie.', whyEn: 'The odd one out: -dzie instead of -u.' },
    { id: 'mpr-31', type: 'pick', when: 'podroz', prompt: 'Jadę na narty w ___.', base: 'luty', answer: 'lutym', wrong: ['luty', 'lutego', 'lutu'], trigger: 'w', rule: 'w lutym, w listopadzie', why: 'Luty odmienia się jak przymiotnik: w lutym, tak jak „w dobrym”.', whyEn: 'Luty behaves like an adjective, so it’s -ym.' },
    { id: 'mpr-32', type: 'pick', when: 'podroz', prompt: 'Wracamy z wakacji ___ wrześniu.', answer: 'we', wrong: ['w', 'na', 'o'], trigger: 'wrześniu', rule: 'we wrześniu', why: 'W sierpniu, ale we wrześniu. Tak łatwiej to powiedzieć.', whyEn: 'We, because w wrześniu would be a tongue-twister.' },

    /* Since, until, the end of */
    { id: 'mpr-33', type: 'pick', when: 'lekarz', prompt: 'Boli mnie kolano od ___.', base: 'marzec', answer: 'marca', wrong: ['marzec', 'marcu', 'marcem'], trigger: 'od', rule: 'od maja do lipca', why: 'Od kiedy? Od marca. Po „od” jest dopełniacz.', whyEn: 'Since March: od and the genitive, -a.' },
    { id: 'mpr-34', type: 'pick', when: 'praca', prompt: 'Pracuję tu od ___.', base: 'styczeń', answer: 'stycznia', wrong: ['styczeń', 'styczniu', 'styczniem'], trigger: 'od', rule: 'od maja do lipca', why: 'W styczniu, ale od stycznia.', whyEn: 'In January: styczniu. Since January: stycznia.' },
    { id: 'mpr-35', type: 'pick', when: 'praca', prompt: 'Kurs trwa do ___.', base: 'czerwiec', answer: 'czerwca', wrong: ['czerwiec', 'czerwcu', 'czerwcem'], trigger: 'do', rule: 'od maja do lipca', why: 'Do kiedy? Do czerwca. Po „do” jest dopełniacz.', whyEn: 'Until June: do and the genitive.' },
    { id: 'mpr-36', type: 'pick', when: 'miasto', prompt: 'Kawiarnia jest zamknięta do ___.', base: 'luty', answer: 'lutego', wrong: ['luty', 'lutym', 'luta'], trigger: 'do', rule: 'luty jak przymiotnik', why: 'Luty, do lutego, tak jak „dobry, do dobrego”.', whyEn: 'Luty takes the adjective ending -ego.' },
    { id: 'mpr-37', type: 'pick', when: 'rodzina', prompt: 'To zdjęcie jest z ___.', base: 'sierpień', answer: 'sierpnia', wrong: ['sierpień', 'sierpniu', 'sierpniem'], trigger: 'z', rule: 'od maja do lipca', why: 'Z kiedy jest zdjęcie? Z sierpnia. To dopełniacz.', whyEn: 'Here z means “from”, so it takes the genitive.' },
    { id: 'mpr-38', type: 'pick', when: 'pogoda', prompt: 'Nie lubię ___, bo ciągle pada.', base: 'listopad', answer: 'listopada', wrong: ['listopad', 'listopadzie', 'listopadem'], trigger: 'Nie', rule: 'od maja do lipca', why: 'Lubię listopad, ale nie lubię listopada.', whyEn: 'After “nie”, the thing you don’t like is genitive.' },
    { id: 'mpr-39', type: 'pick', when: 'telefon', prompt: 'Proszę zapłacić do końca ___.', base: 'maj', answer: 'maja', wrong: ['maj', 'maju', 'majem'], trigger: 'końca', rule: 'od maja do lipca', why: 'Koniec czego? Maja.', whyEn: 'The end “of May”: that “of” is the genitive.' },
    { id: 'mpr-40', type: 'pick', when: 'pogoda', prompt: 'Początek ___ był bardzo ciepły.', base: 'październik', answer: 'października', wrong: ['październik', 'październiku', 'październikiem'], trigger: 'Początek', rule: 'od maja do lipca', why: 'Początek czego? Października.', whyEn: 'The beginning “of October” is genitive too.' },

    /* Dates */
    { id: 'mpr-41', type: 'pick', when: 'zyczenia', prompt: 'Nowy Rok jest pierwszego ___.', answer: 'stycznia', wrong: ['grudnia', 'sierpnia', 'marca'], trigger: 'Nowy Rok', rule: 'data: miesiąc w dopełniaczu', why: 'Rok zaczyna się pierwszego stycznia.', whyEn: 'New Year’s Day is the 1st of January.' },
    { id: 'mpr-42', type: 'pick', when: 'zyczenia', prompt: 'Dzień Kobiet jest ósmego ___.', hint: 'Miesiąc numer 3.', hintEn: 'Month number 3.', answer: 'marca', wrong: ['maja', 'czerwca', 'lutego'], trigger: 'Dzień Kobiet', rule: 'data: miesiąc w dopełniaczu', why: 'Dzień Kobiet: ósmy dzień marca, czyli ósmego marca.', whyEn: 'International Women’s Day is the 8th of March.' },
    { id: 'mpr-43', type: 'pick', when: 'rodzina', prompt: 'Wigilia jest dwudziestego czwartego ___.', answer: 'grudnia', wrong: ['stycznia', 'listopada', 'września'], trigger: 'Wigilia', rule: 'data: miesiąc w dopełniaczu', why: 'Wigilia to wieczór przed Bożym Narodzeniem.', whyEn: 'Christmas Eve is the 24th of December.' },
    { id: 'mpr-44', type: 'pick', when: 'praca', prompt: 'Dzisiaj jest piątego ___.', base: 'kwiecień', answer: 'kwietnia', wrong: ['kwiecień', 'kwietniu', 'kwietniem'], trigger: 'piątego', rule: 'data: miesiąc w dopełniaczu', why: 'Piąty dzień czego? Kwietnia.', whyEn: 'The fifth “of April”: always genitive in a date.' },
    { id: 'mpr-45', type: 'pick', when: 'gabinet', prompt: 'Następna wizyta jest dwunastego ___.', base: 'wrzesień', answer: 'września', wrong: ['wrzesień', 'wrześniu', 'wrześniem'], trigger: 'dwunastego', rule: 'data: miesiąc w dopełniaczu', why: 'We wrześniu, ale dwunastego września.', whyEn: 'In September: we wrześniu. On the 12th: września.' },
    { id: 'mpr-46', type: 'pick', when: 'poznanie', prompt: 'Urodziłam się dziesiątego ___.', base: 'lipiec', answer: 'lipca', wrong: ['lipiec', 'lipcu', 'lipcem'], trigger: 'dziesiątego', rule: 'data: miesiąc w dopełniaczu', why: 'Kiedy? Dziesiątego lipca.', whyEn: 'On the 10th of July. There’s no word for “on”.' },

    /* Before, after, between */
    { id: 'mpr-47', type: 'pick', when: 'praca', prompt: 'Musimy to skończyć przed ___.', base: 'maj', answer: 'majem', wrong: ['maj', 'maja', 'maju'], trigger: 'przed', rule: 'przed majem, po maju', why: '„Przed” łączy się tu z narzędnikiem: przed majem.', whyEn: 'Before May: przed takes the instrumental, -em.' },
    { id: 'mpr-48', type: 'pick', when: 'telefon', prompt: 'Wrócimy do tego po ___.', base: 'grudzień', answer: 'grudniu', wrong: ['grudzień', 'grudnia', 'grudniem'], trigger: 'po', rule: 'przed majem, po maju', why: '„Po” łączy się tu z miejscownikiem: po grudniu, tak jak „w grudniu”.', whyEn: 'After December: the same form as in w grudniu.' },
    { id: 'mpr-49', type: 'pick', when: 'kalendarz', prompt: 'Między ___ a wrześniem są wakacje.', base: 'czerwiec', answer: 'czerwcem', wrong: ['czerwiec', 'czerwca', 'czerwcu'], trigger: 'Między', rule: 'przed majem, po maju', why: 'Między czym a czym? Między czerwcem a wrześniem.', whyEn: 'Between takes the instrumental for both months.' },

    /* In a season: which one? */
    { id: 'mpr-50', type: 'pick', when: 'pogoda', prompt: 'Najkrótsze dni w roku są ___.', answer: 'zimą', wrong: ['latem', 'wiosną', 'jesienią'], trigger: 'Najkrótsze', rule: 'latem, zimą: bez „w”', why: 'Zimą szybko robi się ciemno.', whyEn: 'The shortest days are in winter: zimą.' },
    { id: 'mpr-51', type: 'pick', when: 'spacer', prompt: 'Liście robią się żółte i spadają z drzew ___.', answer: 'jesienią', wrong: ['wiosną', 'latem', 'zimą'], trigger: 'Liście', rule: 'latem, zimą: bez „w”', why: 'Liście spadają jesienią, na przykład w listopadzie.', whyEn: 'Leaves turn and fall in autumn: jesienią.' },
    { id: 'mpr-52', type: 'pick', when: 'podroz', prompt: 'Najwięcej ludzi opala się na plaży ___.', answer: 'latem', wrong: ['zimą', 'jesienią', 'wiosną'], trigger: 'opala', rule: 'latem, zimą: bez „w”', why: 'Latem jest ciepło i są wakacje.', whyEn: 'People sunbathe in summer: latem.' },
    { id: 'mpr-53', type: 'pick', when: 'zwierzaki', prompt: 'Bociany wracają do Polski ___.', hint: 'Gdy kończy się zima.', hintEn: 'When winter ends.', answer: 'wiosną', wrong: ['jesienią', 'zimą', 'latem'], trigger: 'wracają', rule: 'latem, zimą: bez „w”', why: 'Bociany wracają wiosną, w marcu i w kwietniu.', whyEn: 'Storks come back in spring: wiosną.' },

    /* In a season: the ending */
    { id: 'mpr-54', type: 'pick', when: 'znajomi', prompt: 'Lubię pływać w jeziorze ___.', hint: 'Kiedy?', hintEn: 'When?', base: 'lato', answer: 'latem', wrong: ['lato', 'lata', 'lecie'], rule: 'latem, zimą: bez „w”', why: 'Kiedy? Latem. Samo „lecie” potrzebuje „w”: w lecie.', whyEn: 'In summer is one word: latem. W lecie works too, but only with w.' },
    { id: 'mpr-55', type: 'pick', when: 'podroz', prompt: 'W górach ___ jest dużo śniegu.', hint: 'Kiedy?', hintEn: 'When?', base: 'zima', answer: 'zimą', wrong: ['zima', 'zimę', 'zimie'], rule: 'latem, zimą: bez „w”', why: 'Kiedy? Zimą. To narzędnik.', whyEn: 'In winter: the instrumental ending -ą does the job.' },
    { id: 'mpr-56', type: 'pick', when: 'zwierzaki', prompt: 'Nasza kotka ___ śpi przy kaloryferze.', hint: 'Kiedy?', hintEn: 'When?', base: 'jesień', answer: 'jesienią', wrong: ['jesień', 'jesieni', 'jesieniem'], rule: 'latem, zimą: bez „w”', why: 'Ta jesień, więc „jesienią”.', whyEn: 'Jesień is feminine, so it ends in -ą like zimą. Kaloryfer = radiator.' },
    { id: 'mpr-57', type: 'pick', when: 'podroz', prompt: 'Pojedziemy do Polski na ___.', base: 'wiosna', answer: 'wiosnę', wrong: ['wiosna', 'wiosną', 'wiosny'], trigger: 'na', rule: 'na wiosnę, w lecie', why: 'Na wiosnę albo wiosną. Jedno i drugie jest poprawne.', whyEn: 'Na wiosnę means the same as wiosną: in spring.' },
    { id: 'mpr-58', type: 'pick', when: 'rodzina', prompt: 'Byłam u babci w ___.', base: 'lato', answer: 'lecie', wrong: ['latem', 'lata', 'latu'], trigger: 'w', rule: 'na wiosnę, w lecie', why: 'W lecie albo latem, ale nigdy „w latem”.', whyEn: 'Either w lecie or latem, but never both at once.' },
    { id: 'mpr-59', type: 'pick', when: 'spacer', prompt: 'Zbieramy grzyby na ___.', base: 'jesień', answer: 'jesieni', wrong: ['jesienią', 'jesieniu', 'jesienie'], trigger: 'na', rule: 'na wiosnę, w lecie', why: 'Na jesieni albo jesienią. Usłyszysz też „na jesień”.', whyEn: 'Na jesieni = jesienią, in autumn. Na jesień is fine as well.' },
    { id: 'mpr-60', type: 'pick', when: 'opis', prompt: 'Ogród śpi pod śniegiem w ___.', base: 'zima', answer: 'zimie', wrong: ['zima', 'zimą', 'zimy'], trigger: 'w', rule: 'na wiosnę, w lecie', why: 'W zimie albo zimą.', whyEn: 'With w it’s the locative, zimie. Without it, zimą.' },
    { id: 'mpr-61', type: 'pick', when: 'sklep', prompt: 'Szukam ciepłych butów na ___.', base: 'zima', answer: 'zimę', wrong: ['zima', 'zimą', 'zimy'], trigger: 'na', rule: 'na wiosnę, w lecie', why: 'Buty na co? Na zimę. To biernik.', whyEn: 'Boots “for winter”: na and the accusative.' },

    /* Seasons in the genitive */
    { id: 'mpr-62', type: 'pick', when: 'znajomi', prompt: 'Nie mogę się doczekać ___!', base: 'lato', answer: 'lata', wrong: ['lato', 'latem', 'lecie'], trigger: 'doczekać', rule: 'od wiosny do jesieni', why: 'Nie mogę się doczekać czego? Lata.', whyEn: 'I can’t wait for summer! This phrase takes the genitive.' },
    { id: 'mpr-63', type: 'pick', when: 'gabinet', prompt: 'Czy kaszle pan już od ___?', base: 'wiosna', answer: 'wiosny', wrong: ['wiosna', 'wiosnę', 'wiosną'], trigger: 'od', rule: 'od wiosny do jesieni', why: 'Od kiedy? Od wiosny.', whyEn: 'Since spring: od and the genitive.' },
    { id: 'mpr-64', type: 'pick', when: 'miasto', prompt: 'Basen jest zamknięty do ___.', base: 'jesień', answer: 'jesieni', wrong: ['jesień', 'jesienią', 'jesienia'], trigger: 'do', rule: 'od wiosny do jesieni', why: 'Do kiedy? Do jesieni.', whyEn: 'Until autumn: jesień → jesieni.' },
    { id: 'mpr-65', type: 'pick', when: 'pogoda', prompt: 'Mam już dość ___.', base: 'zima', answer: 'zimy', wrong: ['zima', 'zimę', 'zimą'], trigger: 'dość', rule: 'od wiosny do jesieni', why: 'Dość czego? Zimy.', whyEn: 'Mam dość (I’ve had enough of) takes the genitive.' },

    /* Adjectives */
    { id: 'mpr-66', type: 'pick', when: 'sklep', prompt: 'Szukam ___ kurtki.', base: 'zima', answer: 'zimowej', wrong: ['zimowa', 'zimową', 'zimowe'], trigger: 'kurtki', rule: 'zimowy, letni, jesienny', why: 'Szukam jakiej kurtki? Zimowej.', whyEn: 'Zimowy = winter, as an adjective. It matches kurtki, genitive.' },
    { id: 'mpr-67', type: 'pick', when: 'znajomi', prompt: 'Zaczynają się ___ wakacje!', base: 'lato', answer: 'letnie', wrong: ['letni', 'letnia', 'latowe'], trigger: 'wakacje', rule: 'zimowy, letni, jesienny', why: 'Lato, ale letnie wakacje.', whyEn: 'Lato becomes letni, with an e. Wakacje is plural: letnie.' },
    { id: 'mpr-68', type: 'pick', when: 'spacer', prompt: 'Lubię długie ___ spacery.', base: 'jesień', answer: 'jesienne', wrong: ['jesienny', 'jesienna', 'jesieniowe'], trigger: 'spacery', rule: 'zimowy, letni, jesienny', why: 'Jakie spacery? Długie i jesienne.', whyEn: 'Autumn walks: jesienny, here plural, like długie.' },
    { id: 'mpr-69', type: 'pick', when: 'pogoda', prompt: 'Jaki piękny ___ dzień!', base: 'wiosna', answer: 'wiosenny', wrong: ['wiosenna', 'wiosenne', 'wiosnowy'], trigger: 'dzień', rule: 'zimowy, letni, jesienny', why: 'Ten dzień, więc „wiosenny dzień”.', whyEn: 'A spring day: wiosna → wiosenny.' },

    /* The word miesiąc */
    { id: 'mpr-70', type: 'pick', when: 'zwierzaki', prompt: 'Ten kotek ma dopiero trzy ___.', base: 'miesiąc', answer: 'miesiące', wrong: ['miesiąc', 'miesięcy', 'miesiąców'], trigger: 'trzy', rule: 'miesiąc, miesiące, miesięcy', why: 'Dwa, trzy, cztery miesiące.', whyEn: '2, 3 and 4 take miesiące.' },
    { id: 'mpr-71', type: 'pick', when: 'kalendarz', prompt: 'Rok ma dwanaście ___.', base: 'miesiąc', answer: 'miesięcy', wrong: ['miesiąc', 'miesiące', 'miesiąców'], trigger: 'dwanaście', rule: 'miesiąc, miesiące, miesięcy', why: 'Od pięciu w górę: miesięcy. „Ą” zmienia się w „ę”.', whyEn: 'From 5 up it’s miesięcy, and ą turns into ę.' },
    { id: 'mpr-72', type: 'pick', when: 'lekarz', prompt: 'Mam wizytę w przyszłym ___.', base: 'miesiąc', answer: 'miesiącu', wrong: ['miesiąc', 'miesiąca', 'miesiącem'], trigger: 'w', rule: 'miesiąc, miesiące, miesięcy', why: 'W przyszłym miesiącu, w zeszłym miesiącu. Końcówka jak w „maju”.', whyEn: 'Next month: w przyszłym miesiącu, with -u as in w maju.' },

    /* Find the mistake */
    { id: 'mpr-73', type: 'mistake', when: 'poznanie', prompt: 'Mój brat ma urodziny w maj.', bad: 'maj', answer: 'maju', trigger: 'w', rule: 'kiedy? w styczniu', why: 'Kiedy? W maju.', whyEn: 'After w the month needs its ending: maju.' },
    { id: 'mpr-74', type: 'mistake', when: 'praca', prompt: 'Dzisiaj jest drugiego marzec.', bad: 'marzec', answer: 'marca', trigger: 'drugiego', rule: 'data: miesiąc w dopełniaczu', why: 'Drugi dzień czego? Marca.', whyEn: 'The second “of March”: genitive.' },
    { id: 'mpr-75', type: 'mistake', when: 'praca', prompt: 'Wracam do biura w wrześniu.', bad: 'w', answer: 'we', trigger: 'wrześniu', rule: 'we wrześniu', why: 'W maju, ale we wrześniu.', whyEn: 'September is the one month that needs we.' },
    { id: 'mpr-76', type: 'mistake', when: 'miasto', prompt: 'Lodziarnia jest otwarta od maju do września.', bad: 'maju', answer: 'maja', trigger: 'od', rule: 'od maja do lipca', why: 'W maju, ale od maja.', whyEn: 'Both od and do take the genitive: od maja do września.' },
    { id: 'mpr-77', type: 'mistake', when: 'pogoda', prompt: 'Często pada w listopadu.', bad: 'listopadu', answer: 'listopadzie', trigger: 'w', rule: 'w lutym, w listopadzie', why: 'W październiku, ale w listopadzie.', whyEn: 'Most months take -u, but November takes -dzie.' },
    { id: 'mpr-78', type: 'mistake', when: 'znajomi', prompt: 'Lato jeździmy na rowerach nad jezioro.', bad: 'Lato', answer: 'Latem', trigger: 'jeździmy', rule: 'latem, zimą: bez „w”', why: 'Kiedy jeździmy? Latem.', whyEn: 'Lato is just “summer”. “In summer” is latem.' },
    { id: 'mpr-79', type: 'mistake', when: 'gabinet', prompt: 'Proszę brać te tabletki przez sześć miesiące.', bad: 'miesiące', answer: 'miesięcy', trigger: 'sześć', rule: 'miesiąc, miesiące, miesięcy', why: 'Cztery miesiące, ale sześć miesięcy.', whyEn: 'From 5 up: miesięcy.' },

    /* Why */
    { id: 'mpr-80', type: 'why', when: 'czat', prompt: 'Do zobaczenia w lipcu!', question: 'Dlaczego „lipcu” jest małą literą?', questionEn: 'Why doesn’t lipcu have a capital letter?', answer: 'Tak piszemy po polsku wszystkie miesiące.', wrong: ['Małą literą piszemy tylko letnie miesiące.', 'Na czacie nie ma wielkich liter.'], trigger: 'lipcu', rule: 'miesiące małą literą', why: 'Lipiec, maj, wiosna: zawsze małą literą, chyba że zaczynają zdanie.', whyEn: 'Unlike in English, months are written in lower case.' },
    { id: 'mpr-81', type: 'why', when: 'pogoda', prompt: 'Zimą jemy dużo zupy.', question: 'Dlaczego nie ma „w”?', questionEn: 'Why is there no w?', answer: 'Końcówka „-ą” już mówi, kiedy.', wrong: ['Zupa nie łączy się z „w”.', 'Przed porą roku nigdy nie ma „w”.'], trigger: 'Zimą', rule: 'latem, zimą: bez „w”', why: 'Zimą to narzędnik. Z „w” też można: w zimie.', whyEn: 'The instrumental already means “in winter”. W zimie is the version with w.' },
    { id: 'mpr-82', type: 'why', when: 'kalendarz', prompt: 'Pierwszego maja mamy wolne.', question: 'Dlaczego „maja”, a nie „maj”?', questionEn: 'Why maja and not maj?', answer: 'To pierwszy dzień czego? Maja.', wrong: ['„Maja” to liczba mnoga.', 'Maj jest rodzaju żeńskiego.'], trigger: 'maja', rule: 'data: miesiąc w dopełniaczu', why: 'W dacie miesiąc zawsze jest w dopełniaczu.', whyEn: 'In dates the month means “of May”, so it’s genitive.' },

    /* Sort */
    { id: 'mpr-83', first: 2, type: 'sort', when: 'pogoda', prompt: 'Jaka to pora roku?', piles: { wiosna: ['kwiecień', 'maj'], lato: ['lipiec', 'sierpień'], 'jesień': ['październik', 'listopad'], zima: ['styczeń', 'luty'] }, rule: 'pory roku: nazwy', why: 'W marcu, czerwcu, wrześniu i grudniu pory roku się zmieniają.', whyEn: 'The four months left out are the ones when the season changes.' },
    { id: 'mpr-84', first: 2, type: 'sort', when: 'kalendarz', prompt: 'Pierwsza czy druga połowa roku?', piles: { 'pierwsza (1–6)': ['luty', 'marzec', 'czerwiec'], 'druga (7–12)': ['lipiec', 'wrzesień', 'grudzień'] }, rule: 'nazwy miesięcy', why: 'Czerwiec kończy pierwszą połowę, a lipiec zaczyna drugą.', whyEn: 'January to June, then July to December.' },
    { id: 'mpr-85', type: 'sort', when: 'kalendarz', prompt: 'Które słowo pasuje do „w”, a które do „od”?', piles: { 'w…': ['maju', 'lutym', 'grudniu'], 'od…': ['maja', 'lutego', 'grudnia'] }, rule: 'miesiące w zdaniu', why: 'W maju, w lutym, ale od maja, od lutego.', whyEn: 'In: usually -u. Since: usually -a. Luty has -ym and -ego.' },
    { id: 'mpr-86', type: 'sort', when: 'pogoda', prompt: 'Kiedy? Od kiedy?', piles: { 'kiedy?': ['wiosną', 'latem', 'zimą'], 'od…': ['wiosny', 'lata', 'zimy'] }, rule: 'od wiosny do jesieni', why: 'Wiosną, latem, zimą, ale od wiosny, od lata, od zimy.', whyEn: 'Instrumental for “in”, genitive after od.' },

    /* Stories */
    { id: 'mpr-87', type: 'story', when: 'zwierzaki', title: 'Rok Majki', rule: 'miesiące w zdaniu',
      text: 'Majka lubi cały rok. Wącha kwiaty w {0}, a {1} leży w słońcu na balkonie. We {2} pilnuje dzieci, które wracają do szkoły. W {3} goni spadające liście. Potem przychodzi {4} i Majka śpi pod kocem aż do {5}.',
      blanks: [
        { base: 'maj', answer: 'maju', wrong: ['maja', 'maj'], why: 'Kiedy? W maju.', whyEn: 'In May: w + -u.' },
        { base: 'lato', answer: 'latem', wrong: ['lato', 'lecie'], why: 'Bez „w” mówimy „latem”.', whyEn: 'No w here, so latem.' },
        { base: 'wrzesień', answer: 'wrześniu', wrong: ['września', 'wrzesień'], why: 'Kiedy? We wrześniu.', whyEn: 'In September: we wrześniu.' },
        { base: 'listopad', answer: 'listopadzie', wrong: ['listopadu', 'listopada'], why: 'Listopad jest inny: w listopadzie.', whyEn: 'November is the odd one, with -dzie.' },
        { base: 'zima', answer: 'zima', wrong: ['zimą', 'zimę'], why: 'Co przychodzi? Zima. To mianownik.', whyEn: 'Winter is the subject here, so it keeps its basic form.' },
        { base: 'marzec', answer: 'marca', wrong: ['marcu', 'marzec'], why: 'Do kiedy? Do marca.', whyEn: 'Until March: do and the genitive.' },
      ], why: 'Pytaj: co? kiedy? od kiedy? do kiedy?', whyEn: 'Look for the small word first: w, od or do. If there isn’t one, ask what the word is doing.' },
    { id: 'mpr-88', type: 'story', when: 'podroz', title: 'Urlop Marka', rule: 'miesiące w zdaniu',
      text: 'Marek ma urlop w {0}. Leci do Krakowa piątego {1} i zostaje do końca miesiąca. Bilety musi kupić przed {2}. W zeszłym roku był tam {3} i bez przerwy padało. Teraz nie może się doczekać {4}!',
      blanks: [
        { base: 'sierpień', answer: 'sierpniu', wrong: ['sierpnia', 'sierpień'], why: 'Kiedy? W sierpniu.', whyEn: 'In August.' },
        { base: 'sierpień', answer: 'sierpnia', wrong: ['sierpniu', 'sierpień'], why: 'Piąty dzień czego? Sierpnia.', whyEn: 'A date, so genitive.' },
        { base: 'lipiec', answer: 'lipcem', wrong: ['lipca', 'lipcu'], why: '„Przed” łączy się tu z narzędnikiem.', whyEn: 'Before July: instrumental.' },
        { base: 'jesień', answer: 'jesienią', wrong: ['jesień', 'jesieni'], why: 'Kiedy był? Jesienią.', whyEn: 'In autumn, with no small word: -ą.' },
        { base: 'lato', answer: 'lata', wrong: ['lato', 'latem'], why: 'Doczekać się czego? Lata.', whyEn: 'Can’t wait for: genitive.' },
      ], why: 'Ten sam miesiąc, a trzy końcówki: w sierpniu, piątego sierpnia, przed sierpniem.', whyEn: 'One month, several endings. The words around it tell you which.' },
    { id: 'mpr-89', type: 'story', when: 'raport', title: 'Kaszel pani Anny', rule: 'miesiące w zdaniu',
      text: 'Pani Anna kaszle od {0}. Pierwsza wizyta była dziewiątego {1}. W {2} zrobiliśmy rentgen płuc. Następna kontrola jest za dwa {3}, jeszcze przed {4}.',
      blanks: [
        { base: 'jesień', answer: 'jesieni', wrong: ['jesień', 'jesienią'], why: 'Od kiedy? Od jesieni.', whyEn: 'Since autumn: genitive.' },
        { base: 'listopad', answer: 'listopada', wrong: ['listopad', 'listopadzie'], why: 'Dziewiąty dzień czego? Listopada.', whyEn: 'On the 9th of November.' },
        { base: 'grudzień', answer: 'grudniu', wrong: ['grudnia', 'grudzień'], why: 'Kiedy? W grudniu.', whyEn: 'In December.' },
        { base: 'miesiąc', answer: 'miesiące', wrong: ['miesięcy', 'miesiąc'], why: 'Dwa miesiące, ale pięć miesięcy.', whyEn: '2 to 4: miesiące.' },
        { base: 'wiosna', answer: 'wiosną', wrong: ['wiosny', 'wiosna'], why: '„Przed” łączy się tu z narzędnikiem: przed wiosną.', whyEn: 'Before spring: instrumental.' },
      ], why: 'Od jesieni, w grudniu, przed wiosną: każde małe słowo ma swój przypadek.', whyEn: 'Each small word asks for its own case. Rentgen płuc = chest X-ray.' },
  ],
});
