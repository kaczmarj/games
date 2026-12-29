# Kocia Szkoła: wszystkie zdania

Made from the files in `content/` by `node kocia-szkola/check.mjs --write`. Fix mistakes there, not here.

## Rodzaj · Gender (Mruczek, 36)

Mówisz „ten kot”, „ta kotka”, „to kocię”. Zwykle wystarczy spojrzeć na koniec słowa: spółgłoska to „ten”, -a to „ta”, a -o, -e, -ę i -um to „to”.

*You already say “ten kot, ta kotka, to kocię”. The end of the word usually decides: consonant = ten, -a = ta, and -o, -e, -ę, -um = to.*

Imię: Mruczek, Mruczka, Mruczkowi, Mruczka, Mruczkiem, Mruczku, Mruczku!

| Rodzaj | Końcówka | Przykłady |
|---|---|---|
| męski: ten | spółgłoska | kot, stół, dom |
| żeński: ta | -a | kotka, lampa, kawa |
| nijaki: to | -o, -e, -ę, -um | okno, zdjęcie, kocię, muzeum |
| wyjątki: ten | -a | mężczyzna, tata, kolega, poeta |
| wyjątki: ta | spółgłoska | noc, sól, mysz, twarz, podróż |

- Ten kot jest leniwy.
- Ta mysz jest szybka.
- To kocię jest głodne.

### Kiedy tego używamy?

- **W sklepie** (At the shop): „Poproszę to ciasto.” Pokazujesz coś palcem i mówisz „ten”, „ta” albo „to”. / You point at something and need the right “this”.
- **Gdy coś opisujesz** (Describing something): „Kawa jest gorąca, a mleko zimne.” Przymiotnik musi pasować do rodzaju. / The adjective has to match the gender.
- **Gdy przedstawiasz kogoś** (Introducing someone): „To jest mój kolega Tomek.” „Kolega” ma -a, ale to mężczyzna, więc „mój”. / “Kolega” ends in -a but he’s a man, so “mój”.
- **O dzieciach i zwierzakach** (Talking about kids and pets): „To dziecko lubi koty.” Jedno dziecko to „to”, nigdy „te”. / One child is “to”, never “te”.

### English guide

**The big idea.** Every Polish noun is masculine, feminine or neuter. It’s a property of the word, not of the thing, so a table is masculine and a lamp is feminine. You need the gender because “this”, “my”, adjectives and past-tense verbs all change to match it.

- ten stół = this table (masculine)
- ta lampa = this lamp (feminine)
- to okno = this window (neuter)

**How to tell.** Look at the last letter of the dictionary form. A consonant is usually masculine, -a is usually feminine, and -o, -e, -ę or -um is neuter. That alone gets most words right.

- dom, kot, chleb = house, cat, bread: masculine
- kawa, szkoła, ryba = coffee, school, fish: feminine
- mleko, zdjęcie, imię, muzeum = milk, photo, first name, museum: neuter

**Matching the words around it.** In the basic form, adjectives end in -y or -i for masculine, -a for feminine and -e for neuter. The same letters show up in mój, moja, moje. “Was” changes too: był, była, było.

- Mój stary dom był mały. = My old house was small.
- Moja stara szkoła była mała. = My old school was small.
- Moje stare zdjęcie było małe. = My old photo was small.

**Trap 1: men ending in -a.** Words for men are masculine even when they end in -a. The real person wins.

- Mój tata jest wysoki. = My dad is tall.
- ten kolega, ten artysta = this colleague, this (male) artist

**Trap 2: feminine words with no -a.** Some feminine words end in a consonant. Words in -ość are almost always feminine. Learn the others together with ta.

- Ta noc jest ciemna. = This night is dark.
- ta sól, ta mysz, ta twarz, ta krew = this salt, mouse, face, blood

**Trap 3: to or te?.** To is “this” for one neuter thing. Te is “these”. When you point something out, to also means “this is”, and then it works for any gender.

- to dziecko, te koty = this child, these cats
- To jest moja siostra. = This is my sister.


### Wybierz formę

- `rod-01` [O zwierzakach] **Ten** kot śpi na kanapie. ✗ Ta, To
  - spółgłoska → ten: „Kot” kończy się spółgłoską, więc jest męski: ten kot. / Kot ends in a consonant, so it’s masculine.
- `rod-02` [O zwierzakach] **Ta** kotka łapie mysz. ✗ Ten, To
  - -a → ta: „Kotka” kończy się na -a, więc jest żeńska: ta kotka. / Kotka ends in -a, so it’s feminine.
- `rod-03` [O zwierzakach] **To** kocię jest bardzo małe. ✗ Ten, Ta, Te
  - -ę → to: Słowa na -ę, takie jak „kocię” i „imię”, są nijakie: to kocię. / Words ending in -ę are neuter. “Te” is only for more than one.
- `rod-04` [Na spacerze] **Ten** mężczyzna karmi koty w parku. ✗ Ta, To
  - wyjątek: ten + -a: Końcówka -a myli, ale mężczyzna to on: ten mężczyzna. / It ends in -a, but it means a man, so it’s masculine.
- `rod-05` [Gdy coś opisujesz] **Ta** noc jest bardzo cicha. ✗ Ten, To
  - wyjątek: ta + spółgłoska: „Noc” kończy się spółgłoską, ale jest żeńska: ta noc. / Noc ends in a consonant but is feminine. Learn it with “ta”.
- `rod-06` [Na mieście] **To** muzeum jest dziś zamknięte. ✗ Ten, Ta
  - -um → to: Słowa na -um są nijakie: to muzeum, to centrum, to akwarium. / Words ending in -um are neuter.
- `rod-07` [W kawiarni] Poproszę **to** ciasto. ✗ ten, tę, te
  - -o → to: „Ciasto” kończy się na -o, więc jest nijakie: to ciasto. / Ciasto ends in -o, so it’s neuter. “Te” would mean several.
- `rod-08` [W kuchni] **Ta** sól stoi w szafce. ✗ Ten, To
  - wyjątek: ta + spółgłoska: „Sól” jest żeńska, choć kończy się spółgłoską: ta sól. / Sól is feminine even though it ends in a consonant.
- `rod-09` [O rodzinie] Mój tata jest bardzo **wysoki**. (wysoki) ✗ wysoka, wysokie
  - wyjątek: ten + -a: Tata to mężczyzna, więc przymiotnik też jest męski: wysoki. / Tata is a man, so the adjective is masculine too.
- `rod-10` [W kawiarni] Kawa jest jeszcze **gorąca**. (gorący) ✗ gorący, gorące
  - przymiotnik + rodzaj: „Kawa” jest żeńska, więc przymiotnik też ma -a: gorąca. / The adjective copies the gender of the noun.
- `rod-11` [W kuchni] Mleko jest już **zimne**. (zimny) ✗ zimny, zimna
  - przymiotnik + rodzaj: „Mleko” jest nijakie, więc przymiotnik kończy się na -e: zimne. / Neuter nouns take adjectives in -e.
- `rod-12` [Gdy kogoś poznajesz] To jest **mój** kolega z pracy. (mój) ✗ moja, moje
  - wyjątek: ten + -a: Kolega to on, więc mówimy „mój kolega”, tak jak „mój brat”. / Kolega is a man, so “mój”, just like “mój brat”.
- `rod-13` [Gdy coś opisujesz] Mruczek to bardzo **leniwy** kot. (leniwy) ✗ leniwa, leniwe
  - przymiotnik + rodzaj: „Kot” jest męski, więc przymiotnik kończy się na -y: leniwy. / Masculine nouns take adjectives in -y or -i.
- `rod-14` [Gdy kogoś poznajesz] Masz bardzo **ładne** imię. (ładny) ✗ ładny, ładną, ładna
  - -ę → to: „Imię” jest nijakie: to imię, więc „ładne imię”. / Imię is neuter, so the adjective ends in -e.
- `rod-15` Mysz w kuchni była bardzo **mała**. (mały) ✗ mały, małe
  - wyjątek: ta + spółgłoska: „Mysz” jest żeńska: ta mysz, więc „mała”. / Mysz is feminine even without -a.
- `rod-16` [W domu] To **krzesło** jest zupełnie nowe. ✗ lampa, stół, dywan
  - -o → to: „To” i „nowe” są nijakie, więc pasuje tylko „krzesło”. / Both “to” and “nowe” are neuter, so only krzesło fits.
- `rod-17` Ta **powieść** ma czterysta stron. ✗ słownik, zeszyt, opowiadanie
  - wyjątek: ta + spółgłoska: „Powieść” to długa książka z fabułą. Słowa na -ść są zwykle żeńskie. / Powieść = a novel. Words in -ść are usually feminine.
- `rod-18` [Gdy coś opisujesz] Ogon Mruczka jest **rudy**. (rudy) ✗ ruda, rude, rudego
  - przymiotnik + rodzaj: „Ogon” jest męski, więc rudy. „Rudy” to pomarańczowobrązowy. / Ogon is masculine. Rudy = ginger.
- `rod-19` Ta noc jest bardzo **ciemna**. (ciemny) ✗ ciemny, ciemne, ciemną
  - wyjątek: ta + spółgłoska: „Noc” jest żeńska, więc przymiotnik ma -a: ciemna. / Noc is feminine, so the adjective ends in -a.
- `rod-20` [Gdy coś opisujesz] To akwarium jest **ogromne**. (ogromny) ✗ ogromny, ogromna, ogromnym
  - -um → to: „Akwarium” jest nijakie, więc ogromne. / Words in -um are neuter, so the adjective ends in -e.
- `rod-21` [W kuchni] Śniadanie było **pyszne**. (pyszny) ✗ pyszny, pyszna, pysznie
  - -e → to: „Śniadanie” kończy się na -e, więc jest nijakie: pyszne. / Śniadanie is neuter. Pyszny = delicious.
- `rod-22` [W podróży] Ta podróż była bardzo **długa**. (długi) ✗ długi, długie, długą
  - wyjątek: ta + spółgłoska: „Podróż” jest żeńska: ta podróż, więc długa. / Podróż (journey) is feminine.
- `rod-23` Ten poeta jest już **stary**. (stary) ✗ stara, stare, starego
  - wyjątek: ten + -a: Poeta to on, mimo końcówki -a: stary poeta. / Poeta is masculine in spite of the -a.
- `rod-24` [U lekarza] Moja twarz jest cała **czerwona**. (czerwony) ✗ czerwony, czerwone, czerwoną
  - wyjątek: ta + spółgłoska: „Twarz” jest żeńska: ta twarz, więc czerwona. / Twarz (face) is feminine.

### Znajdź błąd

- `rod-25` [O rodzinie] ✗ Te dziecko boi się kota. → Te → **To**
  - „te” to liczba mnoga: Jedno dziecko to „to dziecko”. „Te” mówimy o kilku: te dzieci. / Very common slip. “Te” is only for plurals.
- `rod-26` [W kawiarni] ✗ Kto upiekł te ciasto? → te → **to**
  - „te” to liczba mnoga: Jedno ciasto to „to ciasto”. „Te ciasta” to kilka ciast. / One cake is “to ciasto”; “te ciasta” is several.
- `rod-27` [W kuchni] ✗ Ten sól jest za droga. → Ten → **Ta**
  - wyjątek: ta + spółgłoska: „Sól” jest żeńska, dlatego też mówimy „droga”. / Sól is feminine, and “droga” already shows it.
- `rod-28` [Ze znajomymi] ✗ To jest bardzo dobra pomysł. → dobra → **dobry**
  - przymiotnik + rodzaj: „Pomysł” kończy się spółgłoską i jest męski: dobry pomysł. / Pomysł is masculine.
- `rod-29` [O rodzinie] ✗ Moja tata lubi koty. → Moja → **Mój**
  - wyjątek: ten + -a: Tata to on, więc „mój tata”, choć słowo kończy się na -a. / Tata is masculine, so “mój”.
- `rod-30` ✗ Te zdjęcie jest bardzo stare. → Te → **To**
  - „te” to liczba mnoga: Jedno zdjęcie to „to zdjęcie”. Kilka to „te zdjęcia”. / One photo is “to zdjęcie”; several are “te zdjęcia”.

### Dlaczego tak?

- `rod-31` Ta noc jest długa. Dlaczego „ta”, a nie „ten”? **„Noc” jest żeńska, choć kończy się spółgłoską.** ✗ Po spółgłosce zawsze mówimy „ta”. ✗ To zdanie jest w liczbie mnogiej.
  - wyjątek: ta + spółgłoska: Kilka krótkich słów trzeba zapamiętać razem z „ta”: noc, sól, mysz, twarz. / Learn these few words together with “ta”.
- `rod-32` Ten mężczyzna ma dwa koty. Dlaczego „ten”, skoro słowo kończy się na -a? **Chodzi o mężczyznę, a to ważniejsze niż końcówka.** ✗ Wszystkie słowa na -a są męskie. ✗ „Ten” pasuje do każdego słowa.
  - wyjątek: ten + -a: Tak samo działają: tata, kolega, poeta, artysta. / Words for men are masculine whatever their ending.

### Posortuj

- `rod-33` [W domu] Ten, ta czy to? **ten**: stół, dywan, kolega; **ta**: lampa, noc, mysz; **to**: okno, imię, muzeum
  - rodzaj: Zapamiętaj wyjątki: ten kolega, ta noc, ta mysz. / The exceptions here are kolega, noc and mysz.
- `rod-34` Uwaga, same podchwytliwe słowa! **ten**: tata, artysta, poeta; **ta**: sól, krew, twarz; **to**: zwierzę, centrum, słońce
  - wyjątki: Tata, artysta i poeta to mężczyźni. Sól, krew i twarz są żeńskie. / Men’s words are masculine; sól, krew and twarz are feminine.

### Historia

- `rod-35` [W domu] **Poranek Mruczka**: Mruczek to **leniwy** kot. Dzisiejsza noc była dla niego za **krótka**. W kuchni stoi jego **ulubione** krzesło. Obok leży **stara** gazeta. Ten **ciepły** kącik jest idealny na drzemkę.
  - leniwy ✗ leniwa, leniwe: „Kot” jest męski. / Kot is masculine.
  - krótka ✗ krótki, krótkie: „Noc” jest żeńska. / Noc is feminine.
  - ulubione ✗ ulubiony, ulubiona: „Krzesło” jest nijakie. / Krzesło is neuter.
  - stara ✗ stary, stare: „Gazeta” jest żeńska. / Gazeta is feminine.
  - ciepły ✗ ciepła, ciepłe: „Kącik” (mały kąt) jest męski. / Kącik (nook) is masculine.
  - przymiotnik + rodzaj: Przymiotnik zawsze pasuje do rodzaju słowa, które opisuje. / An adjective always matches the noun it describes.
- `rod-36` [Na mieście] **Mruczek w muzeum**: **Ta** sobota była deszczowa, więc Mruczek poszedł do muzeum. Muzeum było prawie **puste**. Na ścianie wisiał **duży** portret. „Ten **mężczyzna** wygląda znajomo”, pomyślał Mruczek. „Przecież to **twój** tata!”, zaśmiała się Łatka.
  - Ta ✗ Ten, To: „Sobota” jest żeńska. / Sobota is feminine.
  - puste ✗ pusty, pusta: „Muzeum” jest nijakie. / Muzeum is neuter.
  - duży ✗ duża, duże: „Portret” jest męski. / Portret is masculine.
  - mężczyzna ✗ kobieta, dziecko: „Ten” pasuje tylko do „mężczyzna”. / Only mężczyzna goes with “ten”.
  - twój ✗ twoja, twoje: „Tata” jest męski: twój tata. / Tata is masculine.
  - ten, ta, to: „Ten”, „ta” i „to” mówią, jaki rodzaj ma słowo. / Ten, ta and to tell you the gender.

## Który przypadek? · Which case? (Szarlotka, 84)

Polskie słowa mają siedem form, czyli przypadków. Żeby znaleźć właściwy, zadaj pytanie: „Nie mam… czego? Czasu”. Pytanie „czego?” należy do dopełniacza.

*Polish words have seven forms, called cases. To find the right one, ask a question using the words around the gap: “Nie mam… czego?” Each question belongs to one case. You don’t need to memorise the names first. They’ll stick as you play.*

Imię: Szarlotka, Szarlotki, Szarlotce, Szarlotkę, Szarlotką, Szarlotce, Szarlotko!

| Przypadek | Pytanie | Kiedy? |
|---|---|---|
| mianownik nominative | kto? co? | who or what does it: Kot śpi. |
| dopełniacz genitive | kogo? czego? | none, of, amounts, bez, do, od, dla: Nie ma kota. |
| celownik dative | komu? czemu? | giving, helping, thanking: Daję kotu rybę. |
| biernik accusative | kogo? co? | what you see, have, want: Widzę kota. |
| narzędnik instrumental | z kim? czym? | with, by means of, being: Bawię się z kotem. |
| miejscownik locative | o kim? o czym? gdzie? | about, and where, after w, na, o, po: Mówię o kocie. |
| wołacz vocative | hej! | calling someone: Kocie, chodź! |

- Szarlotka śpi. (mianownik)
- Nie ma Szarlotki. (dopełniacz)
- Daję Szarlotce rybę. (celownik)

### Kiedy tego używamy?

- **Gdy nie wiesz, jaka końcówka** (When you’re not sure of an ending): „Szukam… czego? Kluczy.” Zadaj sobie pytanie, a ucho często samo podpowie formę. / Ask yourself the question, and your ear will often supply the form.
- **Gdy sprawdzasz słownik** (Looking a word up): „Dopełniacz: kota. Celownik: kotu.” W słowniku i w internecie formy są podpisane nazwami przypadków. / Dictionaries label the forms with these names.
- **Gdy coś jest, a potem tego nie ma** (Having something, then not having it): „Mam czas. Nie mam czasu.” Jedno „nie” zmienia biernik na dopełniacz. / Adding “nie” switches accusative to genitive.
- **Gdy mówisz, gdzie coś jest** (Going somewhere or being there): „Kot wskoczył na stół. Teraz śpi na stole.” Dokąd? Biernik. Gdzie? Miejscownik. / Movement onto it: accusative. Already there: locative.
- **Gdy komuś pomagasz** (Helping someone): „Pomagam babci i dziękuję tacie.” Komu? To pytanie celownika. / To whom? That’s the dative question.

### English guide

**What a case is.** A case is a form of a word that shows its job in the sentence. English has a trace of this in “he”, “him” and “his”. Polish does it with every noun and adjective, and there are seven forms. You already use them when you speak; this lesson just gives them names.

- Kot śpi. = The cat is sleeping. (the one doing it)
- Widzę kota. = I see the cat. (the one it’s done to)
- Daję kotu rybę. = I’m giving the cat a fish. (the one who gets it)

**How to find the case.** Take the word just before the gap, then ask the question that sounds natural after it. The question belongs to one case. Do that instead of trying to recall a table.

- Szukam… czego? Kluczy. = I’m looking for… what? Keys. (genitive)
- Pomagam… komu? Babci. = I’m helping… whom? Grandma. (dative)
- Interesuję się… czym? Muzyką. = I’m interested in… what? Music. (instrumental)

**The question words.** These are just “who” and “what” changing their form. Decide first whether you’re asking about a person or a thing. Then try the forms after the verb and listen for the one that fits.

- kto? co? = who? what? (nominative: does it)
- kogo? czego? = whom? what? (genitive: none of, from, without)
- komu? czemu? = to whom? to what? (dative: receives it)
- kogo? co? = whom? what? (accusative: you see it, have it)
- kim? czym? = with whom? with what? (instrumental)
- o kim? o czym? = about whom? about what? (locative)

**Nominative and accusative.** Nominative (mianownik) is the dictionary form, for whoever does the action. Accusative (biernik) is for what the action lands on. These two make up most simple sentences.

- Mama pije kawę. = Mum (nominative) is drinking coffee (accusative).

**Genitive and dative.** Genitive (dopełniacz) is for “of”, “none” and amounts, and follows do, bez, dla, od and u. Dative (celownik) is for the person who receives something: a gift, help, thanks or a feeling.

- Nie ma kawy. = There’s no coffee. (genitive)
- Dziękuję tacie. = I’m thanking Dad. (dative)
- Dziecku jest zimno. = The child is cold. (dative)

**Instrumental and locative.** Instrumental (narzędnik) is for “with”, tools, and what someone is. Locative (miejscownik) is for where something is and what you’re talking about, always after a preposition.

- Jadę pociągiem z bratem. = I’m going by train with my brother. (instrumental)
- Rozmawiamy o wakacjach. = We’re talking about the holidays. (locative)

**Vocative.** Vocative (wołacz) is for speaking directly to someone. It has no question. With first names many people use the dictionary form in casual speech, but not with titles or terms of affection.

- Mamo, gdzie jesteś? = Mum, where are you?
- Dzień dobry, panie doktorze. = Good morning, doctor. (to a man)

**When two forms look the same.** Kota can be accusative or genitive. Put kawa in its place, because words in -a always show the difference.

- Widzę kota. Widzę kawę. = I see the cat / the coffee. (accusative)
- Nie ma kota. Nie ma kawy. = There’s no cat / no coffee. (genitive)


### Wybierz pytanie

- `prz-49` [O rodzinie] W sobotę pomagam **komu**? (babcia) → celownik ✗ kogo, kim, czemu
  - pytania: komu? czemu?: Pomagam komu? Babci. Babcia to osoba, więc „komu”, a nie „czemu”. / You give help to someone. For a person that’s komu; czemu is for things.
- `prz-50` [Gdy czegoś szukasz] Szukam **czego**? (klucze) → dopełniacz ✗ co, kogo, czemu
  - pytania: kogo? czego?: Szukam czego? Kluczy. Klucze to rzeczy, więc nie „kogo”. / English asks “what”, but szukać wants czego, not co.
- `prz-51` [O pracy] Dziś nie mam **czego**? (czas) → dopełniacz ✗ co, czym, czemu
  - pytania: kogo? czego?: Mam co? Czas. Ale nie mam czego? Czasu. / “Nie” turns co into czego.
- `prz-52` [W kawiarni] Rano piję **co**? (kawa) → biernik ✗ czego, czym, kogo
  - pytania: kogo? co?: Piję co? Kawę. / Co is the plain “what” for the thing you drink, eat, buy or see.
- `prz-53` [Na spacerze] Z okna widzę **kogo**? (sąsiadka) → biernik ✗ co, komu, kto
  - pytania: kogo? co?: Widzę kogo? Sąsiadkę. O osobę pytasz „kogo”, a o rzecz „co”. / You see whom? Kogo for a person, co for a thing.
- `prz-54` [Gdy kogoś poznajesz] Interesuję się **czym**? (sztuka) → narzędnik ✗ co, czego, czemu
  - pytania: kim? czym?: Interesuję się czym? Sztuką. / “Interested in what?” is czym, with no preposition.
- `prz-55` [Ze znajomymi] Idę na koncert z **kim**? (kolega) → narzędnik ✗ kogo, kto, czym
  - pytania: kim? czym?: Z kim? Z kolegą. „Z” w znaczeniu „razem” pyta: kim? czym? / Together with whom? Z kim. For a thing it would be z czym.
- `prz-56` [Ze znajomymi] Rozmawiamy o **czym**? (praca) → miejscownik ✗ czego, co, kim
  - pytania: o kim? o czym?: O czym? O pracy. Praca to nie osoba, więc nie „o kim”. / After o (about), “what” is czym.
- `prz-57` [O rodzinie] Dziękuję **komu**? (tata) → celownik ✗ kogo, kto, czemu
  - pytania: komu? czemu?: Dziękuję komu? Tacie. / English thanks someone directly. Polish says thanks “to” them: komu.
- `prz-58` [W domu] Moja córka boi się **czego**? (burza) → dopełniacz ✗ co, czym, czemu
  - pytania: kogo? czego?: Boi się czego? Burzy. / Bać się asks kogo? or czego?, never co.
- `prz-59` [U lekarza] Ufam **komu**? (lekarka) → celownik ✗ kogo, kim, kto
  - pytania: komu? czemu?: Ufam komu? Lekarce. / You give trust to someone, so komu.
- `prz-60` [Na mieście] Czekam na **co**? (autobus) → biernik ✗ czym, czego, kogo
  - pytania: kogo? co?: Czekam na co? Na autobus. Tutaj „na” nie mówi, gdzie coś jest. / Waiting for what? Na co. Na czym would ask what something is standing or lying on.
- `prz-61` [Na mieście] Od godziny czekam na **kogo**? (siostra) → biernik ✗ kim, komu, co
  - pytania: kogo? co?: Czekam na kogo? Na siostrę. / Waiting for whom? Na kogo.
- `prz-62` [Przez telefon] Jutro idę do **kogo**? (dentysta) → dopełniacz ✗ komu, kim, czego
  - pytania: kogo? czego?: Do kogo? Do dentysty. Po „do” pytasz: kogo? czego? / English says “to”, which feels like komu, but do always asks kogo or czego.
- `prz-63` [O pracy] Moja siostra jest **kim**? (lekarka) → narzędnik ✗ kto, kogo, czym
  - pytania: kim? czym?: Moja siostra jest kim? Lekarką. / Asking what someone is or does: kim, not kto.
- `prz-64` [Życzenia] Kupuję prezent dla **kogo**? (mama) → dopełniacz ✗ komu, kim, kto
  - pytania: kogo? czego?: Dla kogo? Dla mamy. Bez „dla” byłoby: kupuję komu? Mamie. / Dla asks kogo. Without dla it would be komu.
- `prz-65` [O rodzinie] Często myślę o **kim**? (brat) → miejscownik ✗ kogo, komu, czym
  - pytania: o kim? o czym?: Myślę o kim? O bracie. / Thinking about whom? O kim.
- `prz-66` [O pracy] Piszę list **czym**? (długopis) → narzędnik ✗ co, czego, kim
  - pytania: kim? czym?: Piszę czym? Długopisem. Długopis to narzędzie. / The pen is the tool you use, so czym.
- `prz-67` [Na mieście] W muzeum przyglądam się **czemu**? (obraz) → celownik ✗ co, czego, komu
  - pytania: komu? czemu?: Przyglądam się czemu? Obrazowi. „Czemu” znaczy też „dlaczego”, ale tu to pytanie celownika. / Przyglądać się (to look closely) takes the dative. Czemu can also mean “why”, but not here.
- `prz-68` [W kuchni] „**Co** stoi na stole?” „Herbata.” → mianownik ✗ Kto, Czego, Czym
  - pytania: kto? co?: Co stoi? Herbata. Herbata to rzecz, więc „co”. / What is doing the standing? The subject answers kto or co.
- `prz-69` [Przez telefon] „**Kto** dzwonił?” „Babcia.” → mianownik ✗ Co, Komu, Kogo
  - pytania: kto? co?: Kto dzwonił? Babcia. O osobę, która coś robi, pytasz „kto”. / Who called? The person doing it answers kto.
- `prz-70` [Życzenia] „**Komu** dajesz ten prezent?” „Mamie.” → celownik ✗ Kogo, Kto, Kim
  - pytania: komu? czemu?: Komu dajesz? Mamie. / To whom are you giving it? Komu.
- `prz-71` [W kuchni] „**Czego** brakuje w tej zupie?” „Soli.” → dopełniacz ✗ Co, Czemu, Czym
  - pytania: kogo? czego?: Czego brakuje? Soli. „Brakuje” zawsze pyta: kogo? czego? / English asks “what’s missing”, but brakuje needs czego, not co.
- `prz-72` [O pracy] „**Czym** jedziesz do pracy?” „Tramwajem.” → narzędnik ✗ Co, Czego, Kim
  - pytania: kim? czym?: Czym jedziesz? Tramwajem. / By what means? Czym.
- `prz-73` [Gdy kogoś poznajesz] „Z **kim** mieszkasz?” „Z bratem.” → narzędnik ✗ kogo, kto, czym
  - pytania: kim? czym?: Z kim? Z bratem. / With whom? Z kim.
- `prz-74` [W domu] „**Komu** jest zimno?” „Dziecku.” → celownik ✗ Kto, Kogo, Kim
  - pytania: komu? czemu?: Komu jest zimno? Dziecku. Po polsku jest zimno „komuś”. / English asks “who is cold?”. Polish asks to whom it is cold: komu.
- `prz-75` [W kawiarni] „Bez **czego** pijesz kawę?” „Bez mleka.” → dopełniacz ✗ co, czym, czemu
  - pytania: kogo? czego?: Bez czego? Bez mleka. / Without what? Bez always asks kogo or czego.
- `prz-76` [W gabinecie] „**Kogo** boli głowa?” „Tatę.” → biernik ✗ Komu, Kto, Kim
  - pytania: kogo? co?: Kogo boli głowa? Tatę. Głowa jest podmiotem, a tata jest w bierniku. / The head does the hurting, and the person it hurts is kogo.
- `prz-77` [Gdy czegoś szukasz] „Na **czym** leży moja książka?” „Na stole.” → miejscownik ✗ co, czego, kim
  - pytania: o kim? o czym?: Na czym leży? Na stole. Nic się nie rusza. / Lying on what? Na czym. Na co would need movement, as in “kładę na co?”.
- `prz-78` [Gdy masz gości] „Na **co** masz ochotę?” „Na pizzę.” → biernik ✗ czym, czego, kogo
  - pytania: kogo? co?: Na co masz ochotę? Na pizzę. / “What do you feel like?” is a fixed pattern: mieć ochotę na co?
- `prz-79` [Na czacie] „Od **kogo** jest ta wiadomość?” „Od cioci.” → dopełniacz ✗ kim, komu, czego
  - pytania: kogo? czego?: Od kogo? Od cioci. / From whom? Od always asks kogo or czego.

### Który to przypadek?

- `prz-01` [O zwierzakach] **Kot** śpi na kanapie. (kot) → **mianownik** ✗ dopełniacz, biernik, narzędnik
  - kto? co? → mianownik: Kto śpi? Kot. Ten, kto coś robi, jest w mianowniku. / The one doing the action is nominative, the dictionary form.
- `prz-02` [Gdy kogoś poznajesz] To jest moja **siostra**. (siostra) → **mianownik** ✗ biernik, narzędnik, celownik
  - to jest + mianownik: To jest kto? Moja siostra. Po „to jest” słowo się nie zmienia. / After “to jest” use the dictionary form.
- `prz-03` [Gdy czegoś szukasz] Gdzie jest mój **telefon**? (telefon) → **mianownik** ✗ dopełniacz, biernik, miejscownik
  - kto? co? → mianownik: Co jest? Telefon. „Gdzie” to pytanie o miejsce, ale telefon jest tu podmiotem. / The phone is the subject, even though you’re asking where.
- `prz-04` [W kuchni] Na stole stoi **herbata**. (herbata) → **mianownik** ✗ biernik, dopełniacz, miejscownik
  - kto? co? → mianownik: Co stoi? Herbata. Podmiot może być na końcu zdania. / The subject can come last. The tea is the one standing there.
- `prz-05` [O pracy] Przepraszam, nie mam teraz **czasu**. (czas) → **dopełniacz** ✗ biernik, mianownik, celownik
  - nie mam + dopełniacz: Nie mam czego? Czasu. Po „nie mam” jest dopełniacz. / What you don’t have is genitive.
- `prz-06` [W domu] W domu nie ma **chleba**. (chleb) → **dopełniacz** ✗ mianownik, biernik, narzędnik
  - nie ma + dopełniacz: Nie ma czego? Chleba. / Anything that isn’t there is genitive.
- `prz-07` [Gdy masz gości] Poproszę szklankę zimnej **wody**. (woda) → **dopełniacz** ✗ biernik, mianownik, narzędnik
  - ilość → dopełniacz: Szklankę czego? Wody. „Szklankę” jest w bierniku, ale to, co w niej jest, w dopełniaczu. / A glass of what? “Of” usually means genitive.
- `prz-08` [Przez telefon] Jutro rano idę do **dentysty**. (dentysta) → **dopełniacz** ✗ celownik, biernik, miejscownik
  - do + dopełniacz: Do kogo? Do dentysty. „Do” zawsze łączy się z dopełniaczem. / Do always takes the genitive, even though English says “to”.
- `prz-09` [W kawiarni] Poproszę kawę bez **cukru**. (cukier) → **dopełniacz** ✗ narzędnik, biernik, mianownik
  - bez + dopełniacz: Bez czego? Bez cukru. / Bez (without) always takes the genitive.
- `prz-10` [O rodzinie] To jest samochód **mamy**. (mama) {Samochód należy do niej.} → **dopełniacz** ✗ mianownik, celownik, biernik
  - czyj? → dopełniacz: Samochód kogo? Mamy. Dopełniacz mówi, do kogo coś należy. / Mum’s car: the owner is genitive.
- `prz-11` [O zwierzakach] Moja ciocia ma pięć **kotów**. (kot) → **dopełniacz** ✗ biernik, mianownik, narzędnik
  - 5 i więcej → dopełniacz: Pięć czego? Kotów. O formie decyduje tu liczba. / From 5 up the number takes over and asks for the genitive.
- `prz-12` [Gdy czegoś szukasz] Od rana szukam **kluczy**. (klucze) → **dopełniacz** ✗ biernik, narzędnik, miejscownik
  - szukać + dopełniacz: Szukam czego? Kluczy. „Szukać” zawsze łączy się z dopełniaczem. / Szukać takes the genitive, even without “nie”.
- `prz-13` [O rodzinie] W sobotę pomagam **babci**. (babcia) → **celownik** ✗ biernik, dopełniacz, narzędnik
  - pomagać komu? → celownik: Pomagam komu? Babci. / Think “I give help to grandma”. The receiver is dative.
- `prz-14` [O zwierzakach] Daję **kotu** rybę. (kot) → **celownik** ✗ biernik, dopełniacz, miejscownik
  - dawać komu? → celownik: Daję komu? Kotu. Ryba jest w bierniku, a ten, kto ją dostaje, w celowniku. / The fish is accusative. The one who gets it is dative.
- `prz-15` [O rodzinie] Dziękuję **tacie** za pomoc. (tata) → **celownik** ✗ biernik, dopełniacz, mianownik
  - dziękować komu? → celownik: Dziękuję komu? Tacie. Za co? Za pomoc. / The person you thank is dative.
- `prz-16` [W domu] Zamknij okno, **dziecku** jest zimno. (dziecko) → **celownik** ✗ mianownik, biernik, dopełniacz
  - komu jest zimno? → celownik: Komu jest zimno? Dziecku. Tak samo mówisz: jest mi zimno. / In Polish it is cold “to” someone: jest mi zimno.
- `prz-17` [O rodzinie] Opowiem o tym **bratu**. (brat) {On będzie słuchał.} → **celownik** ✗ miejscownik, biernik, dopełniacz
  - opowiadać komu? → celownik: Opowiem komu? Bratu. A „o tym” to miejscownik. / The listener is dative; the topic, after “o”, is locative.
- `prz-18` [Na spacerze] Patrz, widzę małego **kota**! (kot) → **biernik** ✗ mianownik, celownik, miejscownik
  - widzieć kogo? co? → biernik: Widzę kogo? co? Kota. / What you see is accusative.
- `prz-19` [W kawiarni] Rano zawsze piję **kawę**. (kawa) → **biernik** ✗ dopełniacz, mianownik, narzędnik
  - pić co? → biernik: Piję co? Kawę. / The thing the action lands on is accusative.
- `prz-20` [W sklepie] Kupuję **książkę** dla córki. (książka) → **biernik** ✗ dopełniacz, celownik, mianownik
  - kupować co? → biernik: Kupuję co? Książkę. Dla kogo? Dla córki, to już dopełniacz. / What you buy is accusative; after dla comes the genitive.
- `prz-21` [Gdy masz gości] Dziękuję za pyszną **kolację**. (kolacja) → **biernik** ✗ celownik, narzędnik, miejscownik
  - dziękować za co? → biernik: Za co? Za kolację. Osoba jest w celowniku, a powód w bierniku. / What you’re thankful for: za + accusative.
- `prz-22` [Na mieście] Czekam tu na **siostrę**. (siostra) → **biernik** ✗ miejscownik, celownik, narzędnik
  - czekać na kogo? → biernik: Na kogo? Na siostrę. „Na” nie mówi tu, gdzie coś jest. / Waiting for someone: na + accusative. It isn’t a location here.
- `prz-23` [O zwierzakach] Kot skacze z podłogi na **stół**. (stół) → **biernik** ✗ miejscownik, dopełniacz, narzędnik
  - dokąd? na + biernik: Dokąd skacze? Na stół. To ruch, więc biernik. / Moving onto it: accusative.
- `prz-24` [Ze znajomymi] Idę do kina z **kolegą**. (kolega) → **narzędnik** ✗ dopełniacz, biernik, celownik
  - z kim? → narzędnik: Z kim idę? Z kolegą. / Together with someone: instrumental.
- `prz-25` [O pracy] Mój brat jest dobrym **lekarzem**. (lekarz) → **narzędnik** ✗ mianownik, biernik, dopełniacz
  - być kim? → narzędnik: Kim jest? Lekarzem. Ale po „to jest” byłby mianownik: to jest lekarz. / What someone is: instrumental. After “to jest” it’s nominative.
- `prz-26` [O pracy] Zawsze podpisuję się **długopisem**. (długopis) → **narzędnik** ✗ biernik, dopełniacz, miejscownik
  - czym? → narzędnik: Czym się podpisuję? Długopisem. Narzędnik to przypadek narzędzi. / The tool you use. The name narzędnik comes from narzędzie, a tool.
- `prz-27` [O zwierzakach] Kot schował się i siedzi pod **łóżkiem**. (łóżko) → **narzędnik** ✗ miejscownik, biernik, dopełniacz
  - gdzie? pod + narzędnik: Siedzi pod czym? Pod łóżkiem. Pod, nad, przed i za mówią, gdzie coś jest. / It’s a place, but under, above, behind and in front take the instrumental.
- `prz-28` [Gdy kogoś poznajesz] Od dawna interesuję się **muzyką**. (muzyka) → **narzędnik** ✗ biernik, celownik, miejscownik
  - interesować się czym? → narzędnik: Czym się interesuję? Muzyką. / Interested in something: instrumental, with no preposition.
- `prz-29` [Gdy kogoś poznajesz] Moi dziadkowie mieszkają w **Krakowie**. (Kraków) → **miejscownik** ✗ biernik, narzędnik, mianownik
  - gdzie? w + miejscownik: Gdzie? W Krakowie. Miejscownik to przypadek miejsca. / Where they live: locative, the “location” case.
- `prz-30` [Gdy czegoś szukasz] Twoja książka leży na **stole**. (stół) → **miejscownik** ✗ biernik, narzędnik, dopełniacz
  - gdzie? na + miejscownik: Gdzie leży? Na stole. Nic się nie rusza, więc miejscownik. / Nothing is moving, so it’s locative, not accusative.
- `prz-31` [Ze znajomymi] Nie rozmawiajmy dziś o **pracy**. (praca) → **miejscownik** ✗ dopełniacz, biernik, narzędnik
  - o czym? → miejscownik: O czym? O pracy. „Nie” niczego tu nie zmienia, bo decyduje „o”. / Talking about something: o + locative. The “nie” makes no difference here.
- `prz-32` [O rodzinie] Nasze dzieci są jeszcze w **szkole**. (szkoła) → **miejscownik** ✗ biernik, dopełniacz, celownik
  - gdzie? w + miejscownik: Gdzie są? W szkole. / Where they are: locative.
- `prz-33` [O rodzinie] **Mamo**, gdzie jesteś? (mama) {Wołasz ją.} → **wołacz** ✗ dopełniacz, biernik, celownik
  - wołasz kogoś → wołacz: Mówisz prosto do mamy, więc używasz wołacza: mamo. / Calling or addressing someone: vocative.
- `prz-34` [U lekarza] Dzień dobry, panie **doktorze**! (doktor) → **wołacz** ✗ narzędnik, dopełniacz, celownik
  - zwracasz się do kogoś → wołacz: Zwracasz się do lekarza: panie doktorze. / Speaking directly to him: vocative.
- `prz-35` [Na czacie] Kochana **babciu**, wszystkiego najlepszego! (babcia) → **wołacz** ✗ dopełniacz, celownik, narzędnik
  - zwracasz się do kogoś → wołacz: Piszesz do babci, więc: kochana babciu. / Cards and messages open with the vocative.

### Wybierz formę

- `prz-36` [W kuchni] Użyj dopełniacza: nie ma już **kawy**. (kawa) {Kogo? Czego?} ✗ kawę, kawa, kawą
  - dopełniacz: kogo? czego?: Nie ma czego? Kawy. / Genitive of kawa: kawy.
- `prz-37` [Ze znajomymi] Użyj celownika: ufam **siostrze**. (siostra) {Komu? Czemu?} ✗ siostrę, siostry, siostrą
  - celownik: komu? czemu?: Ufam komu? Siostrze. / Ufać (to trust) takes the dative.
- `prz-38` [W podróży] Użyj biernika: niosę ciężką **torbę**. (torba) {Kogo? Co?} ✗ torba, torby, torbą
  - biernik: kogo? co?: Niosę co? Torbę. / Accusative of torba: torbę.
- `prz-39` [W podróży] Użyj narzędnika: jadę **pociągiem**. (pociąg) {Kim? Czym?} ✗ pociągu, pociąg, pociągowi
  - narzędnik: kim? czym?: Jadę czym? Pociągiem. / By train: instrumental.
- `prz-40` [O pracy] Użyj miejscownika: marzę o **urlopie**. (urlop) {O kim? O czym?} ✗ urlopu, urlop, urlopem
  - miejscownik: o kim? o czym?: Marzę o czym? O urlopie. / Dreaming of time off: o + locative.
- `prz-41` [W domu] Użyj wołacza: dobranoc, **kotku**! (kotek) {Mówisz prosto do niego.} ✗ kotka, kotkiem, kotkowi
  - wołacz: hej!: Mówisz do kotka: kotku. / Kotku is also a common pet name for someone you love.
- `prz-80` „Komu? Czemu?” to pytania **celownika**. ✗ dopełniacza, biernika, miejscownika
  - pytania przypadków: Pomagam komu? Babci. To celownik. / Komu? czemu? = to whom? to what? That’s the dative.
- `prz-81` „Kogo? Czego?” to pytania **dopełniacza**. ✗ biernika, celownika, mianownika
  - pytania przypadków: Nie ma kogo? czego? Mamy, kawy. „Czego” odróżnia dopełniacz od biernika. / Kogo appears in two cases. Paired with czego, it’s the genitive.
- `prz-82` „Kogo? Co?” to pytania **biernika**. ✗ dopełniacza, mianownika, celownika
  - pytania przypadków: Widzę kogo? co? Mamę, kawę. Mianownik pyta: kto? co? / Kogo with co is the accusative. The nominative pair is kto? co?
- `prz-83` „Z kim? Czym?” to pytania **narzędnika**. ✗ miejscownika, celownika, dopełniacza
  - pytania przypadków: Idę z kim? Jadę czym? To narzędnik. Miejscownik pyta: o kim? o czym? / With whom? With what? Instrumental. The locative uses the same words after o, w or na.

### Dlaczego tak?

- `prz-45` [Na spacerze] Widzę kota. „Kota” wygląda jak dopełniacz. Skąd wiesz, że to biernik? **Pytasz: widzę kogo? co? To pytania biernika.** ✗ Po każdym czasowniku jest biernik. ✗ „Kot” ma tylko jedną formę.
  - biernik czy dopełniacz?: W słowach takich jak „kot”, „brat” i „lekarz” te formy są takie same. Sprawdź na innym słowie: widzę kawę, nie ma kawy. / For words like kot, brat and lekarz the two look the same. Swap in kawa to tell: widzę kawę, but nie ma kawy.
- `prz-46` [Gdy masz gości] Lubię kawę, ale nie lubię herbaty. Dlaczego „kawę” jest w bierniku, a „herbaty” w dopełniaczu? **„Nie” zmienia biernik na dopełniacz.** ✗ Herbata jest rodzaju męskiego. ✗ Po „ale” zawsze jest dopełniacz.
  - nie: biernik → dopełniacz: Lubię herbatę. Nie lubię herbaty. / Negation turns the accusative into the genitive.
- `prz-47` [O zwierzakach] Kot wskoczył na stół i śpi na stole. Dlaczego raz „na stół”, a raz „na stole”? **Najpierw jest ruch, a potem miejsce.** ✗ To dwa różne stoły. ✗ Po „i” zmienia się przypadek.
  - dokąd? czy gdzie?: Dokąd? Na stół, biernik. Gdzie? Na stole, miejscownik. / Onto the table: accusative. On the table: locative.

### Posortuj

- `prz-42` Które słowa zapowiadają który przypadek? **dopełniacz**: bez, nie ma, szukam; **celownik**: pomagam, dziękuję, ufam; **biernik**: widzę, lubię, kupuję
  - słowa, które rządzą: Bez kota, pomagam kotu, widzę kota. / Genitive: without, there’s no, looking for. Dative: help, thank, trust. Accusative: see, like, buy.
- `prz-43` Które pytanie należy do którego przypadka? **dopełniacz**: bez czego?, do kogo?; **celownik**: komu?, czemu?; **narzędnik**: z kim?, czym?
  - pytania przypadków: Bez cukru, do mamy; pomagam bratu; z kolegą, autobusem. / If you can ask the question, you’ve found the case.
- `prz-44` Jedna kawa, jedna szkoła, jedna książka. Jaki to przypadek? **biernik**: kawę, szkołę, książkę; **narzędnik**: kawą, szkołą, książką; **dopełniacz**: kawy, szkoły, książki
  - końcówki słów na -a: Piję kawę, pachnie kawą, nie ma kawy. / For words in -a: -ę is accusative, -ą instrumental, -y or -i genitive.
- `prz-84` Pytasz o osobę czy o rzecz? **osoba**: kto?, kogo?, komu?, kim?; **rzecz**: co?, czego?, czemu?, czym?
  - osoba czy rzecz?: Pary: kto i co, kogo i czego, komu i czemu, kim i czym. W bierniku para to: kogo i co. / Osoba = a person, rzecz = a thing. Words for people start with k; words for things start with c.

### Historia

- `prz-48` [W domu] **Dzień Szarlotki**: Rano Szarlotka pije **wodę**. Potem idzie do **sklepu**, bo w domu nie ma chleba. Wraca z ciężką **torbą** i odpoczywa na **kanapie**. Daje **bratu** kawałek sera. „**Mamo**, a gdzie jest ryba?”, pyta.
  - wodę ✗ woda, wody: Pije co? Wodę. To biernik. / Drinks what? Accusative.
  - sklepu ✗ sklepie, sklep: Do czego? Do sklepu. To dopełniacz. / Do takes the genitive.
  - torbą ✗ torbę, torby: Z czym? Z torbą. To narzędnik. / With what? Instrumental.
  - kanapie ✗ kanapę, kanapą: Odpoczywa na czym? Na kanapie. To miejscownik. / Resting on something: na + locative.
  - bratu ✗ brata, bratem: Daje komu? Bratu. To celownik. / Gives to whom? Dative.
  - Mamo ✗ Mamę, Mamy: Mówi prosto do mamy. To wołacz. / Speaking to mum: vocative.
  - wszystkie przypadki: A Szarlotka, która to wszystko robi, jest w mianowniku. / And Szarlotka, who does it all, is nominative. That’s all seven cases.

## Biernik · Accusative (Łatka, 37)

Mówisz „mam kota”, ale „mam dom”. W bierniku słowa na -a dostają -ę. Męskie żywe istoty dostają -a, a męskie rzeczy i słowa nijakie zostają bez zmian.

*You say “mam kota” but “mam dom”. Words in -a change to -ę. Living masculine nouns add -a. Masculine things and neuter words don’t change.*

Imię: Łatka, Łatki, Łatce, Łatkę, Łatką, Łatce, Łatko!

| Słowo | Biernik | Przykład |
|---|---|---|
| żeńskie na -a | -ę | ryba → rybę |
| męskie żywotne | -a | kot → kota, pies → psa |
| męskie rzeczy | bez zmian | dom → dom |
| nijakie | bez zmian | mleko → mleko |
| przymiotnik | -ą / -ego / bez zmian | nową, czarnego, świeży, małe |

- Łatka je rybę.
- Mam czarnego kota.
- Widzę Łatkę na drzewie.

### Kiedy tego używamy?

- **W kawiarni** (At a café): „Poproszę kawę i ciasto.” Po „poproszę” mówisz, co zamawiasz. / After “poproszę”, what you order is accusative.
- **W sklepie** (At the shop): „Biorę tę czerwoną kurtkę.” Kupujesz, bierzesz albo wybierasz coś. / Buying, taking or choosing something.
- **Gdy mówisz, co masz** (Saying what you have): „Mam brata, siostrę i psa.” Tak opowiadasz o rodzinie i zwierzakach. / Handy for talking about family and pets.
- **Gdy mówisz, co lubisz** (Saying what you like): „Lubię zieloną herbatę.” Po „lubię”, „kocham” i „wolę” jest biernik. / Lubić, kochać and woleć all take the accusative.
- **Gdy na kogoś czekasz** (Waiting for someone): „Czekam na siostrę.” „Czekać na” i „prosić o” też łączą się z biernikiem. / Czekać na and prosić o take it too.

### English guide

**What it’s for.** The accusative marks what the action lands on: the thing you see, have, want, eat, buy or like. English shows this with word order (“the cat sees the dog”). Polish shows it with the ending, so you can move the words around without changing who does what.

- Kot widzi psa. = The cat sees the dog.
- Psa widzi kot. = It’s the cat that sees the dog.

**Three endings to know.** Words in -a change to -ę. Living masculine words (people and animals) add -a. Everything else stays as it is: masculine objects and neuter words.

- kawa → Piję kawę. = I’m drinking coffee.
- kot → Mam kota. = I have a cat.
- chleb, mleko → Kupuję chleb i mleko. = I’m buying bread and milk.

**Adjectives and “my”.** They change with the noun. Feminine: -ą on the adjective, -ę on the noun. Living masculine: -ego on the adjective, -a on the noun.

- Lubię twoją siostrę. = I like your sister.
- Widzę czarnego kota. = I see a black cat.
- Kupuję świeży chleb. = I’m buying fresh bread.

**Him, her, it.** Pronouns have their own forms: go for “him”, ją for “her”. After a preposition they start with n: niego, nią.

- Widzę go. Widzę ją. = I see him. I see her.
- Czekam na niego. = I’m waiting for him.

**Small words that ask for it.** Some verbs come with a preposition plus the accusative. It’s easiest to learn each as a whole phrase.

- Czekam na siostrę. = I’m waiting for my sister.
- Proszę o rachunek. = I’d like the bill, please.
- Dziękuję za kolację. = Thank you for dinner.

**Two things that switch it off.** With “nie”, the accusative becomes the genitive. And from 5 up, the number takes over and asks for the genitive as well. 2, 3 and 4 keep the ordinary plural.

- Mam kota. Nie mam kota. = I have a cat. I don’t have a cat.
- Piję kawę. Nie piję kawy. = I drink coffee. I don’t drink coffee.
- Mam dwa koty. Mam pięć kotów. = I have two cats. I have five cats.


### Wybierz formę

- `bie-01` [O zwierzakach] Kot je **rybę**. (ryba) ✗ ryba, rybą, rybie
  - biernik: -a → -ę: Kot je co? Rybę. Słowa na -a dostają w bierniku -ę. / What does he eat? Words in -a take -ę.
- `bie-02` [O zwierzakach] Mam **kota**. (kot) ✗ kot, kotem, kotu
  - biernik: męskie żywotne: Kot żyje, więc jako męski żywotny dostaje -a: mam kota. / Living masculine nouns add -a.
- `bie-03` [O zwierzakach] Mój brat ma **psa**. (pies) ✗ pies, piesa, psem
  - biernik: męskie żywotne: „Pies” gubi „ie”, kiedy się odmienia: psa, psem, psy. / The “ie” in pies drops out in other forms.
- `bie-04` [Gdy czegoś szukasz] Widzę **Łatkę** na drzewie. (Łatka) ✗ Łatka, Łatką, Łatce
  - biernik: -a → -ę: Imiona też się odmieniają: Łatka, ale widzę Łatkę. / Names change too.
- `bie-05` [W kawiarni] Poproszę **kawę** z mlekiem. (kawa) ✗ kawa, kawą, kawie
  - biernik: -a → -ę: Prosisz o co? O kawę. Po „poproszę” to, co zamawiasz, stoi w bierniku. / What you order goes in the accusative.
- `bie-06` [O zwierzakach] Łatka pije **mleko**. (mleko) ✗ mlekę, mlekiem, mleku
  - biernik: nijakie bez zmian: Słowa nijakie nie zmieniają się w bierniku: pije mleko. / Neuter words stay the same.
- `bie-07` [Na spacerze] Widzę **czarnego** kota. (czarny) ✗ czarny, czarną, czarnym
  - biernik: przymiotnik: Przy męskim żywotnym słowie przymiotnik ma -ego: czarnego kota. / With a living masculine noun the adjective ends in -ego.
- `bie-08` [W sklepie] Kupuję **świeży** chleb. (świeży) ✗ świeżego, świeżą, świeżym
  - biernik: rzecz bez zmian: Chleb to rzecz, więc nic się nie zmienia: świeży chleb. / Bread isn’t alive, so nothing changes.
- `bie-09` [O zwierzakach] Łatka ma **nową** obrożę. (nowy) ✗ nowa, nowe, nowego
  - biernik: przymiotnik: Rzeczownik ma -ę, ale przymiotnik ma -ą: nową obrożę. / Noun in -ę, adjective in -ą. Obroża = a collar.
- `bie-10` [W domu] Czytam **tę** książkę o kotach. (ta) ✗ ta, te, to
  - biernik: tę: W piśmie: tę książkę. W rozmowie często słychać też „tą książkę”. / Write “tę”. You’ll often hear “tą” in speech.
- `bie-11` [W kawiarni] Chciałbym prosić o **rachunek**. (rachunek) ✗ rachunku, rachunkiem, rachunka
  - prosić o + biernik: „Prosić o” łączy się z biernikiem, a rachunek to rzecz, więc bez zmian. / Prosić o takes the accusative; things don’t change.
- `bie-12` [Na mieście] Znam **sąsiada** z parteru. (sąsiad) ✗ sąsiad, sąsiadem, sąsiadowi
  - biernik: męskie żywotne: Sąsiad to osoba, więc dostaje -a. Parter to najniższe piętro. / A person, so -a. Parter = the ground floor.
- `bie-13` [W domu] Łatka czeka na **kolację**. (kolacja) ✗ kolacja, kolacji, kolacją
  - czekać na + biernik: „Czekać na” łączy się z biernikiem: na kolację. / Czekać na takes the accusative.
- `bie-14` [Gdy czegoś szukasz] Gdzie jest Mruczek? Nie wiem, ale słyszę **go**. (on) ✗ mu, nim, on
  - biernik: on → go: Słyszę kogo? Go. „Mu” znaczy „jemu” i pasuje do „daję mu”. / Accusative of on is go; mu is for giving to him.
- `bie-15` [Gdy czegoś szukasz] Gdzie jest Łatka? Widzę **ją** pod łóżkiem. (ona) ✗ jej, ona, nią
  - biernik: ona → ją: Widzę ją, ale nie widzę jej. „Jej” pojawia się dopiero po „nie”. / Widzę ją, but nie widzę jej.
- `bie-16` [O rodzinie] W niedzielę odwiedzam **tatę**. (tata) ✗ tata, tatą, taty
  - biernik: -a → -ę: „Tata” jest męski, ale odmienia się jak słowa na -a: tatę. / Tata is masculine but declines like other -a words.
- `bie-17` [U lekarza] Kot musi wziąć **lekarstwo**. (lekarstwo) ✗ lekarstwę, lekarstwem, lekarstwu
  - biernik: nijakie bez zmian: „Lekarstwo” jest nijakie, więc się nie zmienia. / Neuter, so no change.
- `bie-18` [O zwierzakach] Łatka goni jedną **muchę**. (mucha) ✗ mucha, muchą, muchy
  - biernik: -a → -ę: Goni kogo? Muchę. „Gonić” to biec za kimś. / Gonić = to chase. Words in -a take -ę.
- `bie-19` [W kawiarni] Poproszę jedną **herbatę**. (herbata) ✗ herbatą, herbata, herbaty
  - biernik: -a → -ę: Zamawiasz co? Herbatę. / What you order takes -ę if it ends in -a.
- `bie-20` [O zwierzakach] Sąsiedzi mają małego **psa**. (pies) ✗ pies, piesa, psem
  - biernik: męskie żywotne: Pies żyje, więc dostaje -a: psa. / Living masculine noun: -a.
- `bie-21` [O rodzinie] Bardzo lubię **twoją** siostrę. (twoja) ✗ twoja, twoję, twojej
  - biernik: przymiotnik: Słowa opisujące mają -ą, a rzeczownik ma -ę: twoją siostrę. / Describing word in -ą, noun in -ę.
- `bie-22` [U lekarza] Znam tego **lekarza**. (lekarz) ✗ lekarz, lekarzem, lekarzowi
  - biernik: męskie żywotne: Lekarz to osoba, więc dostaje -a: lekarza. / A person, so -a.
- `bie-23` [W sklepie] Kupiłam drapak i **białą** miskę. (biały) ✗ biała, białę, białej
  - biernik: przymiotnik: Białą miskę: przymiotnik -ą, rzeczownik -ę. Drapak jest do drapania. / Drapak = a scratching post.
- `bie-24` [Na spacerze] Widzę jakiegoś **mężczyznę** z kotem. (mężczyzna) ✗ mężczyzna, mężczyzny, mężczyzną
  - biernik: -a → -ę: „Mężczyzna” kończy się na -a, więc dostaje -ę, ale mówimy „jakiegoś”. / The noun takes -ę, while the describing word stays masculine.

### Znajdź błąd

- `bie-25` [O zwierzakach] ✗ Mam czarnego kot. → kot → **kota**
  - biernik: męskie żywotne: Oba słowa się zmieniają: czarnego kota. / Both words have to change.
- `bie-26` [W kawiarni] ✗ Poproszę kawa i ciasto. → kawa → **kawę**
  - biernik: -a → -ę: Prosisz o kawę. „Ciasto” jest nijakie, więc zostaje bez zmian. / Kawa changes; ciasto is neuter and doesn’t.
- `bie-27` [O pracy] ✗ Widzę jej codziennie w pracy. → jej → **ją**
  - biernik: ona → ją: Widzę ją, ale: nie widzę jej. / Jej only appears here after “nie”.
- `bie-28` [O rodzinie] ✗ Lubię twoja siostrę. → twoja → **twoją**
  - biernik: przymiotnik: „Twoja” też się odmienia: twoją siostrę. / The possessive has to change as well.
- `bie-29` [Na mieście] ✗ Znam ten sąsiada od dawna. → ten → **tego**
  - biernik: ten → tego: Przy osobie „ten” zmienia się w „tego”: znam tego sąsiada. / With a living masculine noun, ten becomes tego.
- `bie-30` [W kuchni] ✗ Łatka je mięsę z miski. → mięsę → **mięso**
  - biernik: nijakie bez zmian: -ę dostają słowa na -a. „Mięso” kończy się na -o, więc się nie zmienia. / Only -a words take -ę.

### Dlaczego tak?

- `bie-31` Mam kota i mam dom. Dlaczego „kota”, ale „dom”? **Kot żyje, a dom to rzecz.** ✗ „Dom” jest rodzaju nijakiego. ✗ „Kota” to liczba mnoga.
  - żywotne i nieżywotne: W bierniku męskie żywe istoty dostają -a, a nazwy rzeczy zwykle się nie zmieniają. / Living masculine nouns add -a; things usually don’t change.
- `bie-32` Łatka czeka na kolację. Dlaczego „kolację”? **„Czekać na” łączy się z biernikiem.** ✗ „Na” nigdy nie zmienia słowa. ✗ „Kolację” to liczba mnoga.
  - czekać na + biernik: Czekać na kogo? na co? Na mamę, na autobus, na kolację. / Learn the verb and its preposition together.

### Posortuj

- `bie-35` Powiedz „Mam…”. Jak zmieni się słowo? **-ę**: kawa, ryba, miska; **-a**: kot, pies, brat; **bez zmian**: dom, mleko, okno
  - biernik: końcówki: Mam kawę, mam kota, mam dom. / Say each one after “mam” and listen.

### Ile kotów?

- `bie-33` [O zwierzakach] Mam 22 **koty**. (kot) ✗ kotów, kota
  - 22, 23, 24 → jak 2: Liczy się końcówka liczby: 22 kończy się na 2, więc koty, tak jak dwa koty. / 22 ends in 2, so it works like 2.
  - Mam jednego kota.
  - Mam dwa koty.
  - Mam trzy koty.
  - Mam cztery koty.
  - Mam pięć kotów.
  - Mam sześć kotów.
  - Mam siedem kotów.
  - Mam osiem kotów.
  - Mam dziewięć kotów.
- `bie-34` [Na spacerze] Widzę 14 **kotów**. (kot) ✗ koty, kota
  - 12, 13, 14 → jak 5: 12, 13 i 14 to wyjątki: czternaście kotów, choć 24 koty. / 12, 13 and 14 work like 5, not like 2-4.
  - Widzę jednego kota.
  - Widzę dwa koty.
  - Widzę trzy koty.
  - Widzę cztery koty.
  - Widzę pięć kotów.
  - Widzę sześć kotów.
  - Widzę siedem kotów.
  - Widzę osiem kotów.
  - Widzę dziewięć kotów.

### Historia

- `bie-36` [W kuchni] **Obiad Łatki**: Łatka jest głodna. Otwiera **lodówkę** i widzi **rybę**. Obok stoi mleko. Nagle do kuchni wchodzi pies. Łatka patrzy na **psa** i szybko zjada **całą** rybę. Na koniec wypija **mleko** i idzie spać.
  - lodówkę ✗ lodówka, lodówką: Otwiera co? Lodówkę. / Opens what? Accusative.
  - rybę ✗ ryba, rybą: Widzi co? Rybę. / Sees what? Accusative.
  - psa ✗ pies, psem: „Patrzeć na” łączy się z biernikiem. / Patrzeć na takes the accusative.
  - całą ✗ cała, cały: Przymiotnik ma -ą: całą rybę. / The adjective takes -ą.
  - mleko ✗ mlekę, mlekiem: Słowa nijakie się nie zmieniają. / Neuter words don’t change.
  - biernik: Kto? Łatka. Co je, widzi i otwiera? To stoi w bierniku. / What she eats, sees and opens is accusative.
- `bie-37` [W kawiarni] **Łatka w kawiarni**: Łatka ma **wolną** sobotę. Idzie do kawiarni i zamawia **herbatę**. Kelner przynosi też **ciasto** z kremem. Przy oknie siedzi Mruczek. Łatka dobrze **go** zna, więc macha łapą. Na koniec prosi o **rachunek**.
  - wolną ✗ wolna, wolny: Ma jaką sobotę? Wolną. Przymiotnik ma -ą. / The adjective takes -ą.
  - herbatę ✗ herbata, herbatą: Zamawia co? Herbatę. / Orders what? Accusative.
  - ciasto ✗ ciastę, ciastem: Słowa nijakie się nie zmieniają. / Neuter words don’t change.
  - go ✗ mu, nim: Zna kogo? Go. / Knows whom? Go.
  - rachunek ✗ rachunku, rachunkiem: „Prosić o” łączy się z biernikiem, a rzecz się nie zmienia. / Accusative, but things don’t change.
  - biernik: Zamawianie, kupowanie i proszenie o coś to prawie zawsze biernik. / Ordering, buying and asking for things is nearly always accusative.

## Dopełniacz · Genitive (Filemon, 40)

Mówisz „mam rybę”, ale „nie mam ryby”. Dopełniacz pojawia się po „nie”, po słowach takich jak „dużo” i „kawałek”, po przyimkach do, od, bez, dla, u, z (skąd?) oraz gdy mówisz, czyje coś jest.

*You say “mam rybę” but “nie mam ryby”. Use the genitive after “nie”, after amounts, after do, od, bez, dla, u, z (from), and to say whose something is.*

Imię: Filemon, Filemona, Filemonowi, Filemona, Filemonem, Filemonie, Filemonie!

| Słowo | Końcówka | Przykład |
|---|---|---|
| męskie żywotne | -a | kot → kota |
| męskie rzeczy | -u albo -a | cukier → cukru, ser → sera |
| żeńskie | -y, -i | ryba → ryby, Łatka → Łatki |
| nijakie | -a | mleko → mleka |
| liczba mnoga | -ów albo nic | kotów, ryb, jabłek |

- Nie ma Filemona w domu.
- To jest miska Filemona.
- Filemon zjadł kawałek sera.

### Kiedy tego używamy?

- **Gdy czegoś brakuje** (When something is missing): „Nie ma już mleka.” W sklepie i w domu: nie ma, brakuje, nie mam. / At the shop or at home: there isn’t any, we’ve run out.
- **Na zakupach** (Shopping): „Poproszę kilogram jabłek.” Po kilogramie, butelce, kawałku i „dużo”. / After a kilo, a bottle, a piece, or “a lot”.
- **Gdy dokądś idziesz** (Going somewhere): „Idę do lekarza, a potem do babci.” „Do” działa z miejscami i z ludźmi. / “Do” works with places and with people.
- **Życzenia** (Good wishes): „Miłego dnia! Smacznego!” To skrót od „życzę ci miłego dnia”. / Short for “I wish you…”, which takes the genitive.
- **Gdy mówisz, czyje to jest** (Saying whose it is): „To jest samochód mojego brata.” Po polsku nie ma „’s”. Wystarczy dopełniacz. / Where English uses ’s, Polish uses the genitive.

### English guide

**What it’s for.** The genitive is the “of” and “none” case, and the one you’ll use most after the dictionary form. Think of three ideas: something is missing, something belongs to someone, or you’re giving an amount.

- Nie ma mleka. = There’s no milk.
- dom Mruczka = Mruczek’s house
- szklanka wody = a glass of water

**After “nie”.** If a verb normally takes the accusative, adding “nie” switches it to the genitive. Verbs that take another case stay the same.

- Lubię wodę. Nie lubię wody. = I like water. I don’t like water.
- Mam czas. Nie mam czasu. = I have time. I don’t have time.
- Nie pomagam bratu. = I’m not helping my brother. (still dative)

**After these prepositions.** Do (to), z (from), bez (without), dla (for), od (from, since) and u (at someone’s place) take the genitive. Z meaning “with” is different: it takes the instrumental.

- Idę do lekarza. = I’m going to the doctor.
- herbata bez cukru = tea without sugar
- prezent dla mamy = a present for Mum
- Mieszkam u babci. = I’m staying at Grandma’s.

**Amounts and numbers.** Use it after measures, after words like dużo (a lot), mało (little) and kilka (a few), and after numbers from 5 up. Watch the last word of a big number: 22, 23 and 24 go back to the ordinary plural, but 12, 13 and 14 don’t.

- kilogram jabłek = a kilo of apples
- pięć kotów, dwanaście kotów = five cats, twelve cats
- dwadzieścia dwa koty = twenty-two cats

**The endings.** Words in -a take -y or -i. Neuter words take -a. Living masculine words take -a, and masculine objects take -a or -u. There’s no perfect rule for that last group, so trust your ear. In the plural, many masculine words take -ów and words in -a often just lose the -a.

- woda → wody, babcia → babci = water, grandma
- kot → kota, chleb → chleba, cukier → cukru = cat, bread, sugar
- psy → psów, ryby → ryb = dogs, fish

**Verbs and wishes that use it.** A few verbs always take the genitive: szukać (look for), bać się (be afraid of), słuchać (listen to), potrzebować (need). So do good wishes, because życzę (I wish) is understood.

- Szukam kluczy. = I’m looking for my keys.
- Boję się psa. = I’m afraid of the dog.
- Miłego dnia! = Have a nice day!


### Wybierz formę

- `dop-01` [O zwierzakach] Nie mam **kota**. (kot) ✗ kot, kotem, kocie
  - przeczenie → dopełniacz: Po „nie mam” jest dopełniacz: nie mam kota. / “Nie” turns what you’d have into the genitive.
- `dop-02` [W kuchni] W lodówce nie ma **ryby**. (ryba) ✗ rybę, ryba, rybą
  - przeczenie → dopełniacz: Jest ryba, ale nie ma ryby. Po „nie ma” zawsze jest dopełniacz. / “Nie ma” always takes the genitive.
- `dop-03` [O zwierzakach] To jest miska mojego **kota**. (kot) ✗ kot, kotu, kotem
  - czyje? → dopełniacz: Czyja miska? Kota. Właściciel stoi w dopełniaczu. / The owner goes in the genitive.
- `dop-04` [O zwierzakach] To jest zabawka **Filemona**. (Filemon) ✗ Filemon, Filemonu, Filemonem
  - czyje? → dopełniacz: Czyja zabawka? Filemona. Imiona męskie dostają -a. / Men’s and tomcats’ names add -a.
- `dop-05` [Na spacerze] Na dachu śpi dużo **kotów**. (kot) ✗ koty, kotami, kot
  - ilość → dopełniacz: Po „dużo” jest dopełniacz liczby mnogiej: dużo kotów. / “A lot of” takes the genitive plural.
- `dop-06` [W sklepie] Poproszę kawałek **sera**. (ser) ✗ ser, seru, serem
  - ilość → dopełniacz: Kawałek czego? Sera. Tak samo: kawałek chleba. / A piece of what? Ser and chleb take -a.
- `dop-07` [U lekarza] Jutro idę do **lekarza**. (lekarz) ✗ lekarz, lekarzowi, lekarzem
  - do + dopełniacz: „Do” zawsze łączy się z dopełniaczem: do lekarza. / “Do” always takes the genitive.
- `dop-08` [O pracy] Wracam z **pracy** o piątej. (praca) ✗ pracę, pracu, praca
  - z (skąd?) + dopełniacz: Skąd wracasz? Z pracy. „Z” w znaczeniu „skąd” to dopełniacz. / Z meaning “from” takes the genitive.
- `dop-09` [W kawiarni] Poproszę herbatę bez **cukru**. (cukier) ✗ cukier, cukra, cukrem
  - bez + dopełniacz: „Bez” łączy się z dopełniaczem. „Cukier” dostaje -u: cukru. / Bez takes the genitive; cukier becomes cukru.
- `dop-10` [O rodzinie] To prezent dla **mamy**. (mama) ✗ mamie, mamę, mamą
  - dla + dopełniacz: Dajesz mamie, ale prezent jest dla mamy. Po „dla” jest dopełniacz. / You give it mamie, but it’s a gift dla mamy.
- `dop-11` [O zwierzakach] Filemon nie lubi **wody**. (woda) ✗ wodę, woda, wodą
  - przeczenie → dopełniacz: Lubi wodę, ale nie lubi wody. „Nie” zmienia biernik na dopełniacz. / Negation switches the accusative to the genitive.
- `dop-12` [Gdy czegoś szukasz] Nie widzę **twojego** samochodu. (twój) ✗ twój, twojemu, twoim
  - przeczenie → dopełniacz: „Twój” też się odmienia: nie widzę twojego samochodu. / The describing word changes too.
- `dop-13` [Gdy czegoś szukasz] Szukam **Łatki**. (Łatka) ✗ Łatkę, Łatką, Łatka
  - szukać + dopełniacz: „Szukać” łączy się z dopełniaczem, nawet bez „nie”: szukam Łatki. / Szukać always takes the genitive.
- `dop-14` [W sklepie] Poproszę kilogram **jabłek**. (jabłka) ✗ jabłków, jabłkami, jabłko
  - ilość → dopełniacz: Słowa nijakie zwykle tracą końcówkę w liczbie mnogiej: jabłka → jabłek. / Neuter plurals usually drop the ending.
- `dop-15` [W sklepie] Kupiłem pięć **ryb**. (ryba) ✗ ryby, rybów, rybę
  - 5 i więcej → dopełniacz: Dwie ryby, ale pięć ryb. Słowa żeńskie tracą -a. / From 5 up use the genitive plural. Feminine words just drop -a.
- `dop-16` [O rodzinie] W wakacje mieszkam u **babci**. (babcia) ✗ babcię, babcią, babcia
  - u + dopełniacz: „U” znaczy „w czyimś domu” i łączy się z dopełniaczem: u babci. / “U” means “at someone’s place”.
- `dop-17` [Życzenia] Miłego **dnia**! (dzień) ✗ dzień, dniu, dniem
  - życzyć + dopełniacz: To skrót od „życzę ci miłego dnia”. „Życzyć” łączy się z dopełniaczem. / Short for “I wish you a nice day”.
- `dop-18` [O zwierzakach] Filemon boi się **psa**. (pies) ✗ pies, psem, psu
  - bać się + dopełniacz: Bać się kogo? czego? Psa, burzy, dentysty. / Bać się always takes the genitive.
- `dop-19` [Przez telefon] Teraz nie mam **czasu**. (czas) ✗ czas, czasa, czasem
  - przeczenie → dopełniacz: „Czas” dostaje w dopełniaczu -u: nie mam czasu. / Many abstract masculine nouns take -u.
- `dop-20` [W sklepie] Przepraszam, nie ma już **mleka**. (mleko) ✗ mleko, mleku, mlekiem
  - przeczenie → dopełniacz: Słowa nijakie dostają -a: nie ma mleka. / Neuter nouns take -a.
- `dop-21` To jest dom **Mruczka**. (Mruczek) ✗ Mruczek, Mruczeka, Mruczkowi
  - czyje? → dopełniacz: Czyj dom? Mruczka. „E” wypada: Mruczek → Mruczka. / The “e” drops out: Mruczek → Mruczka.
- `dop-22` [W kawiarni] Poproszę szklankę **wody**. (woda) ✗ wodę, woda, wodą
  - ilość → dopełniacz: Szklankę czego? Wody. / A glass of what? Genitive.
- `dop-23` [W sklepie] Idę do **sklepu** po chleb. (sklep) ✗ sklep, sklepa, sklepie
  - do + dopełniacz: Nazwy miejsc często mają -u: do sklepu, do domu, do parku. / Many places take -u after do.
- `dop-24` [O rodzinie] To kocyk mojej **siostry**. (siostra) ✗ siostrze, siostrę, siostra
  - czyje? → dopełniacz: Czyj kocyk? Mojej siostry. Kocyk to mały koc. / Kocyk = a small blanket.
- `dop-25` [Na spacerze] W parku jest wiele **psów**. (pies) ✗ psy, piesów, psuw
  - ilość → dopełniacz: Po „wiele” jest dopełniacz liczby mnogiej: psów, z „ó”. / The plural ending -ów is always spelled with ó.
- `dop-26` [W domu] Filemon wyszedł z **kuchni**. (kuchnia) ✗ kuchnii, kuchnię, kuchnia
  - z (skąd?) + dopełniacz: Skąd wyszedł? Z kuchni. Tu piszemy jedno „i”. / From where? Kuchnia → kuchni, with a single i.

### Znajdź błąd

- `dop-27` [Przez telefon] ✗ Nie mam czas na kawę. → czas → **czasu**
  - przeczenie → dopełniacz: Mam czas, ale nie mam czasu. / Negation needs the genitive.
- `dop-28` [Gdy masz gości] ✗ Dziękuję, nie piję kawę. → kawę → **kawy**
  - przeczenie → dopełniacz: Piję kawę, ale nie piję kawy. / Accusative becomes genitive after “nie”.
- `dop-29` [W kuchni] ✗ W domu nie ma mleko. → mleko → **mleka**
  - przeczenie → dopełniacz: Jest mleko, ale nie ma mleka. / “Nie ma” always takes the genitive.
- `dop-30` [O rodzinie] ✗ Idę do babcię na obiad. → babcię → **babci**
  - do + dopełniacz: Odwiedzam babcię, ale idę do babci. / “Do” takes the genitive.
- `dop-31` [O rodzinie] ✗ Kupiłam kwiaty dla mamie. → mamie → **mamy**
  - dla + dopełniacz: Kupiłam mamie kwiaty albo kupiłam kwiaty dla mamy. / Either “mamie” without dla, or “dla mamy”.
- `dop-32` [O zwierzakach] ✗ Moja ciocia ma pięć koty. → koty → **kotów**
  - 5 i więcej → dopełniacz: Cztery koty, ale pięć kotów. / 2-4 koty, 5 and up kotów.

### Dlaczego tak?

- `dop-33` [Gdy masz gości] Nie jem ryby. Dlaczego „ryby”, a nie „rybę”? **Jest przeczenie, więc biernik zmienia się w dopełniacz.** ✗ „Jeść” zawsze łączy się z dopełniaczem. ✗ Chodzi o kilka ryb.
  - przeczenie → dopełniacz: Jem rybę, ale nie jem ryby. / It’s the “nie” that changes the case.
- `dop-34` [Gdy masz gości] Do Filemona przyszło sześć kotów. Dlaczego „kotów”? **Po „sześć” jest dopełniacz liczby mnogiej.** ✗ „Kotów” zależy od „do”. ✗ W zdaniu jest przeczenie.
  - 5 i więcej → dopełniacz: „Do” łączy się z „Filemona”, a „kotów” zależy od liczby sześć. / Do goes with Filemona; the number decides kotów.

### Posortuj

- `dop-37` Powiedz „Nie ma…”. Jaka będzie końcówka? **-a**: chleb, ser, kot; **-u**: cukier, czas, dom; **-y / -i**: woda, babcia, sól
  - dopełniacz: końcówki: Chleba, sera, kota; cukru, czasu, domu; wody, babci, soli. / Masculine things split between -a and -u, so learn them by ear.
- `dop-38` Które przyimki łączą się z dopełniaczem? **dopełniacz**: do, bez, dla, u; **inny przypadek**: przy, nad, pod, o
  - przyimki: Do domu, bez cukru, dla mamy, u babci, a także: od brata. / Do, bez, dla, u and od always take the genitive.

### Ile kotów?

- `dop-35` [Na spacerze] Na dachu siedzi 25 **kotów**. (kot) ✗ koty, kota
  - 5 i więcej → dopełniacz: 25 kończy się na 5, więc kotów. Czasownik też się zmienia: siedzą dwa, siedzi pięć. / From 5 up, the verb is singular too: siedzi pięć kotów.
  - Na dachu siedzi jeden kot.
  - Na dachu siedzą dwa koty.
  - Na dachu siedzą trzy koty.
  - Na dachu siedzą cztery koty.
  - Na dachu siedzi pięć kotów.
  - Na dachu siedzi sześć kotów.
  - Na dachu siedzi siedem kotów.
  - Na dachu siedzi osiem kotów.
  - Na dachu siedzi dziewięć kotów.
- `dop-36` [Na spacerze] Za Filemonem idzie 12 **kotów**. (kot) ✗ koty, kota
  - 12, 13, 14 → jak 5: 12, 13 i 14 działają jak 5: dwanaście kotów, choć 22 koty. / 12-14 are the exception: they work like 5.
  - Za Filemonem idzie jeden kot.
  - Za Filemonem idą dwa koty.
  - Za Filemonem idą trzy koty.
  - Za Filemonem idą cztery koty.
  - Za Filemonem idzie pięć kotów.
  - Za Filemonem idzie sześć kotów.
  - Za Filemonem idzie siedem kotów.
  - Za Filemonem idzie osiem kotów.
  - Za Filemonem idzie dziewięć kotów.

### Historia

- `dop-39` [W sklepie] **Zakupy Filemona**: Filemon idzie do **sklepu**. W domu nie ma już **mleka**. Kupuje też duży kawałek **sera**. Nie bierze **wody**, bo jej nie lubi. Wraca do **domu** i robi kolację dla **Łatki**.
  - sklepu ✗ sklep, sklepa: „Do” łączy się z dopełniaczem. / Do takes the genitive.
  - mleka ✗ mleko, mlekiem: Po „nie ma” jest dopełniacz. / Genitive after “nie ma”.
  - sera ✗ ser, seru: Kawałek czego? Sera. / A piece of what?
  - wody ✗ wodę, woda: Po „nie” biernik zmienia się w dopełniacz. / Negation needs the genitive.
  - domu ✗ dom, doma: Do domu: „dom” dostaje -u. / Dom takes -u.
  - Łatki ✗ Łatce, Łatkę: „Dla” łączy się z dopełniaczem. / Dla takes the genitive.
  - dopełniacz: Szukaj wskazówek: do, nie ma, kawałek, nie, dla. / Look for the clues: do, nie ma, kawałek, nie, dla.
- `dop-40` [Życzenia] **Urodziny babci**: Dziś są urodziny **babci**. Filemon jedzie do niej bez **prezentu**! Po drodze kupuje bukiet **kwiatów**. Babcia ma pięć **kotów**, więc w domu jest głośno. „Wszystkiego **najlepszego**!”, woła Filemon.
  - babci ✗ babcię, babcią: Czyje urodziny? Babci. / Whose birthday? Genitive.
  - prezentu ✗ prezent, prezentem: „Bez” łączy się z dopełniaczem. / Bez takes the genitive.
  - kwiatów ✗ kwiaty, kwiatami: Bukiet czego? Kwiatów. / A bunch of what?
  - kotów ✗ koty, kota: Od pięciu w górę: kotów. / From 5 up: kotów.
  - najlepszego ✗ najlepsze, najlepszym: Życzę ci czego? Wszystkiego najlepszego. / Wishes take the genitive.
  - dopełniacz: Dopełniacz jest wszędzie tam, gdzie po angielsku byłoby „of”, „’s” albo „without”. / It often matches English “of”, “’s” and “without”.

## Miejscownik · Locative (Śnieżka, 38)

Mówisz „kot śpi na kanapie” i „myślę o kocie”. Miejscownik stoi zawsze po przyimku: w, na, przy, po albo o. Przed końcówką -e spółgłoska często się zmienia: kot → kocie, noga → nodze, ręka → ręce.

*You say “na kanapie” and “o kocie”. The locative always follows w, na, przy, po or o. Before the ending -e the consonant often changes.*

Imię: Śnieżka, Śnieżki, Śnieżce, Śnieżkę, Śnieżką, Śnieżce, Śnieżko!

| Słowo | Końcówka | Przykład |
|---|---|---|
| większość słów | -e ze zmianą | kot → kocie, stół → stole |
| męskie i nijakie na k, g, ch | -u | dach → dachu, pudełko → pudełku |
| żeńskie na -ka, -ga | -ce, -dze | ręka → ręce, noga → nodze |
| żeńskie miękkie | -i, -y | kuchnia → kuchni, praca → pracy |
| liczba mnoga | -ach | góry → górach |

- Śnieżka śpi w pudełku.
- Śnieżka siedzi na oknie.
- Wszyscy mówią o Śnieżce.

### Kiedy tego używamy?

- **Przez telefon** (On the phone): „Jestem w pracy, a potem będę w domu.” Mówisz, gdzie jesteś. / Saying where you are.
- **Gdy czegoś szukasz** (Looking for something): „Klucze leżą na stole w kuchni.” Mówisz, gdzie coś leży, stoi albo wisi. / Saying where something is lying, standing or hanging.
- **Gdy kogoś poznajesz** (Meeting someone): „Mieszkam w Krakowie, pracuję w szkole.” Miasto i miejsce pracy stoją w miejscowniku. / Where you live and work.
- **W rozmowie** (In conversation): „Myślę o wakacjach.” Mówić, myśleć, marzyć i czytać „o” czymś. / Talking, thinking, dreaming or reading about something.
- **Gdy się umawiasz** (Making plans): „Spotkajmy się po obiedzie.” „Po” w znaczeniu „później niż”. / “Po” meaning “after”.

### English guide

**What it’s for.** The locative says where something is or what you’re talking about. It’s the only case that never appears without a preposition, so the small word in front is your signal.

- Mieszkam w Krakowie. = I live in Kraków.
- Rozmawiamy o pracy. = We’re talking about work.

**The prepositions.** W (in), na (on, at), o (about), po (after) and przy (by, next to). Learn them as the locative set.

- Klucze są na stole. = The keys are on the table.
- Spotkajmy się po obiedzie. = Let’s meet after lunch.
- Stoję przy drzwiach. = I’m standing by the door.

**Being there or going there.** W and na also work with the accusative when something moves to a place. Ask yourself whether you’re saying where it is (gdzie?) or where it’s going (dokąd?).

- Kot śpi na stole. = The cat is sleeping on the table. (locative)
- Kot wskoczył na stół. = The cat jumped onto the table. (accusative)

**Three endings.** Most words take -e. Masculine and neuter words after k, g, ch or a soft sound take -u. Feminine words after c or a soft sound take -y or -i. In the plural, almost everything takes -ach.

- w szkole, w oknie = at school, in the window
- na dachu, w pudełku, w pokoju = on the roof, in the box, in the room
- w pracy, w kuchni = at work, in the kitchen
- w górach = in the mountains

**Why the middle of the word changes.** The ending -e softens the consonant before it, in fixed pairs. This looks like a lot on paper, but you probably say most of these already.

- t → ci: kot → o kocie = about the cat
- d → dzi: woda → w wodzie = in the water
- k → c: ręka → w ręce = in the hand
- g → dz: noga → na nodze = on the leg
- ł → l: szkoła → w szkole = at school

**Words around the noun.** With masculine and neuter nouns, adjectives and “my” end in -ym or -im. With feminine nouns they end in -ej. In the plural it’s -ych or -ich.

- w moim pokoju = in my room
- w naszej lodówce = in our fridge
- w moich butach = in my shoes


### Wybierz formę

- `mie-01` [O zwierzakach] Kot śpi w **pudełku**. (pudełko) ✗ pudełko, pudełkiem, pudełce
  - miejscownik: -u po k: Słowa nijakie na -ko dostają -u: w pudełku. / Neuter words in -ko take -u.
- `mie-02` [W domu] Śnieżka leży na **kanapie**. (kanapa) ✗ kanapę, kanapa, kanapą
  - gdzie? na + miejscownik: Leży gdzie? Na kanapie. Wskakuje dokąd? Na kanapę. / Where = na kanapie. Where to = na kanapę.
- `mie-03` [O zwierzakach] Opowiem ci o moim **kocie**. (kot) ✗ kotu, kota, kotem
  - t → ci: Przed -e „t” zmienia się w „ci”: kot → o kocie. / T softens to ci before -e.
- `mie-04` [U lekarza] Mam siniaka na **nodze**. (noga) ✗ nogie, nogę, nogą
  - g → dz: „G” zmienia się w „dz”: noga → na nodze. / G becomes dz. Siniak = a bruise.
- `mie-05` [Na spacerze] Trzymam smycz w **ręce**. (ręka) ✗ ręki, rękę, ręką
  - k → c: „K” zmienia się w „c”: ręka → w ręce. / K becomes c. Smycz = a lead.
- `mie-06` [Gdy kogoś poznajesz] Mieszkam w **Krakowie**. (Kraków) ✗ Krakowu, Kraków, Krakowem
  - miejscownik: -ie: Kraków → w Krakowie. „Ó” zmienia się w „o”. / The ó turns into o when an ending is added.
- `mie-07` [Przez telefon] Jestem jeszcze w **pracy**. (praca) ✗ pracę, pracą, pracie
  - żeńskie na -ca → -y: Słowa żeńskie na -ca dostają -y: w pracy. / Feminine words in -ca take -y.
- `mie-08` [W domu] Buty stoją przy **drzwiach**. (drzwi) ✗ drzwi, drzwiom, drzwiami
  - liczba mnoga: -ach: „Drzwi” są zawsze w liczbie mnogiej, więc przy drzwiach. / Drzwi is always plural, so it takes -ach.
- `mie-09` [Gdy czegoś szukasz] Klucze leżą na **stole**. (stół) ✗ stołu, stół, stołem
  - ł → l: „Ł” zmienia się w „l”, a „ó” w „o”: stół → na stole. / Two changes: ł → l and ó → o.
- `mie-10` [O zwierzakach] Rozmawiamy o **Śnieżce**. (Śnieżka) ✗ Śnieżkę, Śnieżki, Śnieżką
  - k → c: Imiona na -ka też zmieniają „k” w „c”: o Śnieżce. / Names in -ka change too.
- `mie-11` [O rodzinie] Dzieci są teraz w **szkole**. (szkoła) ✗ szkołę, szkoły, szkołą
  - ł → l: „Ł” zmienia się w „l”: szkoła → w szkole. / Ł becomes l before -e.
- `mie-12` [W podróży] W **górach** leży śnieg. (góry) ✗ góry, górami, górom
  - liczba mnoga: -ach: W liczbie mnogiej miejscownik ma prawie zawsze -ach: w górach. / Locative plurals nearly always end in -ach.
- `mie-13` [Na spacerze] Kot siedzi na **dachu**. (dach) ✗ dachie, dach, dachem
  - miejscownik: -u po ch: Po „ch” jest -u: na dachu. / Masculine words in -ch take -u.
- `mie-14` [Przez telefon] Jestem w **aptece**, kupuję syrop. (apteka) ✗ aptekę, apteki, apteką
  - k → c: Jak „ręka” i „ręce”: apteka → w aptece. / Same change as ręka → ręce.
- `mie-15` [O rodzinie] Opowiedz mi o swoim **bracie**. (brat) ✗ bratu, brata, bratem
  - t → ci: Jak „kot” i „kocie”: brat → o bracie. / Works just like kot → kocie.
- `mie-16` [Ze znajomymi] Spotkajmy się po **obiedzie**. (obiad) ✗ obiadu, obiadzie, obiad
  - d → dzi, a → e: Tu zmieniają się dwie rzeczy: obiad → po obiedzie. / Both the d and the vowel change.
- `mie-17` [Przez telefon] Często myślę o **tobie**. (ty) ✗ ciebie, cię, tobą
  - o + miejscownik: Myślę o kim? O tobie. „Ciebie” pasuje do „dla ciebie”. / After “o” you say tobie, not ciebie.
- `mie-18` [Gdy masz gości] Możesz spać w **moim** pokoju. (mój) ✗ mój, mojego, mojemu
  - miejscownik: moim: Słowo opisujące też się odmienia: w moim pokoju. / The describing word changes too.
- `mie-19` [W domu] Śnieżka siedzi w **oknie**. (okno) ✗ okne, oknu, okno
  - miejscownik: -ie: Okno → w oknie. „N” mięknie, dlatego piszemy „i”. / The n softens, so you write -ie.
- `mie-20` [W kuchni] Zupa jest w dużym **garnku**. (garnek) ✗ garnkiem, garnkie, garneku
  - miejscownik: -u po k: Po „k” jest -u: garnek → w garnku. / Masculine words in -k take -u.
- `mie-21` [W domu] Zabawki leżą na **podłodze**. (podłoga) ✗ podłogę, podłogie, podłodzie
  - g → dz: Jak „noga” i „nodze”: podłoga → na podłodze. / Same change as noga → nodze.
- `mie-22` [W domu] Mucha siedzi na **suficie**. (sufit) ✗ sufitie, sufitu, sufit
  - t → ci: „T” zmienia się w „ci”: sufit → na suficie. / Sufit = ceiling. T becomes ci.
- `mie-23` [Gdy kogoś poznajesz] Moja siostra mieszka w **Warszawie**. (Warszawa) ✗ Warszawy, Warszawę, Warszawe
  - miejscownik: -ie: Warszawa → w Warszawie. / Most feminine words take -e or -ie.
- `mie-24` [Przez telefon] Znowu rozmawiamy o **pogodzie**. (pogoda) ✗ pogodę, pogody, pogodze
  - d → dzi: „D” zmienia się w „dzi”: pogoda → o pogodzie. / D becomes dzi before -e.
- `mie-25` [W kuchni] Mleko stoi w naszej **lodówce**. (lodówka) ✗ lodówki, lodówkie, lodówkę
  - k → c: „K” zmienia się w „c”: lodówka → w lodówce. / K becomes c before -e.
- `mie-26` [W podróży] Jestem już na **lotnisku**. (lotnisko) ✗ lotnisko, lotniskie, lotniska
  - miejscownik: -u po k: Jestem gdzie? Na lotnisku. Słowa na -ko dostają -u. / Where are you? Words in -ko take -u.

### Znajdź błąd

- `mie-27` [W domu] ✗ Kot śpi na kanapę. → kanapę → **kanapie**
  - gdzie? czy dokąd?: Śpi gdzie? Na kanapie. „Na kanapę” można wskoczyć. / Na kanapę is where he jumps, not where he sleeps.
- `mie-28` [O zwierzakach] ✗ Mówimy o kotu sąsiadki. → kotu → **kocie**
  - t → ci: Daję kotu, ale mówię o kocie. / Kotu is for giving; after “o” say kocie.
- `mie-29` [U lekarza] ✗ Mam ranę na nogie. → nogie → **nodze**
  - g → dz: „G” zawsze zmienia się tu w „dz”: na nodze. / G has to become dz here.
- `mie-30` [Przez telefon] ✗ Jestem w pracę do piątej. → pracę → **pracy**
  - gdzie? w + miejscownik: Jestem gdzie? W pracy. „Pracę” się ma albo zmienia. / Where are you? W pracy.
- `mie-31` [W kuchni] ✗ Śnieżka siedzi na stołu. → stołu → **stole**
  - ł → l: Nie ma stołu, ale kot siedzi na stole. / Stołu is the genitive; the locative is stole.
- `mie-32` [Na mieście] ✗ Wczoraj byłam w kino. → kino → **kinie**
  - miejscownik: -ie: Byłam gdzie? W kinie. „Kino” też się odmienia. / Kino changes like okno → oknie.

### Dlaczego tak?

- `mie-33` Kot wskoczył na stół i leży na stole. Dlaczego raz „stół”, a raz „stole”? **„Wskoczył” mówi dokąd, a „leży” mówi gdzie.** ✗ „Na” można łączyć z każdym przypadkiem. ✗ „Stole” to liczba mnoga.
  - gdzie? czy dokąd?: Dokąd? Na stół (biernik). Gdzie? Na stole (miejscownik). / Movement to a place: accusative. Being there: locative.
- `mie-34` Śnieżka ma wstążkę na nodze. Skąd się wzięło „dz” w „nodze”? **Przed końcówką -e „g” zmienia się w „dz”.** ✗ „Nodze” to zdrobnienie od „noga”. ✗ „Noga” jest rodzaju męskiego.
  - g → dz: Tak samo: podłoga → podłodze, droga → drodze. / The same happens in podłoga and droga.

### Posortuj

- `mie-35` Powiedz „Myślę o…”. Jaka będzie końcówka? **-e**: kot, stół, kanapa; **-u**: dach, pudełko, pokój; **-i / -y**: praca, noc, kuchnia
  - miejscownik: końcówki: O kocie, stole, kanapie; o dachu, pudełku, pokoju; o pracy, nocy, kuchni. / Say each one after “myślę o” and listen.
- `mie-36` Co się stanie ze spółgłoską? **k → c**: ręka, apteka, lodówka; **g → dz**: noga, podłoga, droga; **t → ci**: kot, brat, sufit
  - zmiany spółgłosek: Ręce, aptece, lodówce; nodze, podłodze, drodze; kocie, bracie, suficie. / These three changes cover a huge number of words.

### Historia

- `mie-37` [Gdy czegoś szukasz] **Gdzie jest Śnieżka?**: Śnieżki nie ma na **kanapie**. Nie ma jej też w **kuchni**. Może siedzi na **parapecie**? Nie, tam stoi tylko kwiat. Nagle słychać mruczenie w **szafie**. Śnieżka śpi na moim nowym **swetrze**!
  - kanapie ✗ kanapę, kanapy: Gdzie? Na kanapie. / Where? Locative.
  - kuchni ✗ kuchnię, kuchnie: Gdzie? W kuchni. / Where? Locative.
  - parapecie ✗ parapetu, parapet: „T” zmienia się w „ci”. / Parapet = windowsill. T → ci.
  - szafie ✗ szafę, szafy: Gdzie? W szafie. / Where? Locative.
  - swetrze ✗ swetru, sweter: „R” zmienia się w „rz”: sweter → na swetrze. / R becomes rz before -e.
  - miejscownik: Na pytanie „gdzie?” odpowiada miejscownik po „w” i „na”. / Where something is: w or na plus the locative.
- `mie-38` [W podróży] **Wakacje Śnieżki**: Śnieżka jest na **wakacjach**. Mieszka w małym **hotelu** przy **plaży**. Rano spaceruje po **piasku**, a wieczorem siedzi w **restauracji** i marzy o **rybie**.
  - wakacjach ✗ wakacje, wakacjami: Liczba mnoga ma -ach. / Plural: -ach.
  - hotelu ✗ hotel, hotelem: Po „l” jest -u: w hotelu. / After l the ending is -u.
  - plaży ✗ plażę, plażą: Po „ż” jest -y: przy plaży. / After ż the ending is -y.
  - piasku ✗ piasek, piaskiem: Po „k” jest -u: po piasku. / After k the ending is -u.
  - restauracji ✗ restaurację, restauracją: Słowa na -cja mają -cji. / Words in -cja end in -cji.
  - rybie ✗ rybę, ryby: Marzy o czym? O rybie. / Dreams about what? Locative.
  - miejscownik: Każde słowo stoi tu po przyimku: na, w, przy, po, o. / Each blank follows na, w, przy, po or o.

## Narzędnik · Instrumental (Puszek, 37)

Mówisz „bawię się z kotem” i „jestem nauczycielem”. Narzędnik mówi: z kim, czym, kim ktoś jest oraz gdzie coś jest, gdy użyjesz pod, nad, za, przed lub między.

*You say “z kotem” and “jestem nauczycielem”. Use it for who you’re with, what you use, what someone is, and position with pod, nad, za, przed, między.*

Imię: Puszek, Puszka, Puszkowi, Puszka, Puszkiem, Puszku, Puszku!

| Słowo | Końcówka | Przykład |
|---|---|---|
| męskie i nijakie | -em | kot → kotem, okno → oknem |
| po k i g | -iem | Puszek → Puszkiem, pociąg → pociągiem |
| żeńskie i słowa na -a | -ą | mama → mamą, kolega → kolegą |
| liczba mnoga | -ami | koty → kotami |
| wyjątki | -mi | dzieci → dziećmi, przyjaciele → przyjaciółmi |

- Bawię się z Puszkiem.
- Puszek śpi pod łóżkiem.
- Puszek jest kotem domowym.

### Kiedy tego używamy?

- **Gdy mówisz o pracy** (Talking about work): „Jestem nauczycielką, a mój mąż jest kucharzem.” Po „jestem” zawód stoi w narzędniku. / After “jestem”, your job is instrumental.
- **W kawiarni** (At a café): „Poproszę kawę z mlekiem.” „Z” w znaczeniu „razem z”. / “Z” meaning “with”.
- **W podróży** (Travelling): „Jadę autobusem, a potem pociągiem.” Bez „z” i bez „w”. Sama końcówka wystarczy. / No word for “by”. The ending does the job.
- **Ze znajomymi** (With friends): „Idę do kina z siostrą i kolegą.” Mówisz, z kim coś robisz. / Saying who you’re doing something with.
- **Gdy czegoś szukasz** (Looking for something): „Kapcie są pod łóżkiem.” Pod, nad, za, przed i między mówią, gdzie coś jest. / Under, above, behind, in front of, between.

### English guide

**What it’s for.** The instrumental has four main jobs: who or what you’re with, what you use, what someone is, and certain positions such as “under” and “behind”.

- Bawię się z kotem. = I’m playing with the cat.
- Piszę długopisem. = I’m writing with a pen.
- Jestem lekarką. = I’m a doctor. (a woman speaking)
- Kot śpi pod łóżkiem. = The cat is sleeping under the bed.

**The endings.** This is one of the easiest cases. Masculine and neuter words take -em, spelled -iem after k and g. Every word in -a takes -ą, including men such as kolega. In the plural it’s nearly always -ami.

- brat → bratem, pociąg → pociągiem = brother, train
- mama → mamą, kolega → kolegą = mum, colleague
- koty → kotami, dzieci → dziećmi = cats, children (an exception)

**With: use z.** When you mean “together with” or “containing”, use z plus the instrumental. Careful: z can also mean “from”, and then it takes the genitive.

- kawa z mlekiem = coffee with milk
- Wracam z kolegą. = I’m coming back with a friend.
- Wracam z pracy. = I’m coming back from work. (genitive)

**By and with a tool: no z.** For transport, tools and payment, the ending does the whole job. Don’t add a preposition.

- Jadę autobusem. = I’m going by bus.
- Jem łyżką. = I’m eating with a spoon.
- Płacę kartą. = I’m paying by card.

**Saying what someone is.** After “to be” and “to become”, a job or role goes in the instrumental. If you start with to jest, use the dictionary form. Adjectives on their own don’t change.

- Mój brat jest kucharzem. = My brother is a cook.
- To jest kucharz. = This is a cook.
- Jestem zmęczony. = I’m tired. (a man speaking)

**Under, above, in front, behind, between.** Pod, nad, przed, za and między take the instrumental for position. When something moves there, pod, nad, przed and za take the accusative.

- Samochód stoi przed domem. = The car is in front of the house.
- Puszek śpi za lodówką. = Puszek is sleeping behind the fridge.
- Kot wchodzi pod łóżko. = The cat is going under the bed. (accusative)


### Wybierz formę

- `nar-01` [O zwierzakach] Bawię się z **kotem**. (kot) ✗ kota, kotu, kot
  - z (z kim?) + narzędnik: Z kim się bawisz? Z kotem. / Z meaning “with” takes the instrumental.
- `nar-02` [O pracy] Jestem **nauczycielem**. (nauczyciel) ✗ nauczyciel, nauczyciela, nauczycielowi
  - być + narzędnik: Kim jesteś? Nauczycielem. Po „być” rzeczownik jest w narzędniku. / What you are goes in the instrumental.
- `nar-03` [W domu] Kot siedzi pod **stołem**. (stół) ✗ stół, stole, stołu
  - gdzie? pod + narzędnik: Siedzi gdzie? Pod stołem. Wchodzi dokąd? Pod stół. / Where it is: pod stołem. Where it goes: pod stół.
- `nar-04` [O pracy] Moja siostra jest **lekarką**. (lekarka) ✗ lekarka, lekarkę, lekarce
  - być + narzędnik: Kim jest? Lekarką. Słowa na -a dostają -ą. / Words in -a take -ą.
- `nar-05` [W podróży] Jadę do pracy **autobusem**. (autobus) ✗ z autobusem, autobusie, autobus
  - czym? narzędnik bez „z”: Czym jedziesz? Autobusem. Bez żadnego przyimka. / For transport, no preposition at all.
- `nar-06` [W kawiarni] Poproszę kawę z **mlekiem**. (mleko) ✗ mlekem, mleku, mleko
  - po k: -iem: Po „k” piszemy -iem: z mlekiem. / After k you need the i: -iem.
- `nar-07` [O pracy] Zwykle piszę **długopisem**. (długopis) ✗ z długopisem, długopisie, długopisowi
  - czym? narzędnik bez „z”: Czym piszesz? Długopisem. „Z” mówi o towarzystwie, nie o narzędziu. / Tools go without “z”. Z is for company.
- `nar-08` [Gdy kogoś poznajesz] Interesuję się **historią**. (historia) ✗ historię, historii, historia
  - interesować się + narzędnik: Interesować się kim? czym? Historią, muzyką, kotami. / Interesować się always takes the instrumental.
- `nar-09` [O zwierzakach] Puszek opiekuje się **małym** kotkiem. (mały) ✗ mały, małego, małemu
  - narzędnik: przymiotnik: Opiekować się kim? Małym kotkiem. Przymiotnik ma -ym albo -im. / Opiekować się = to look after. Adjectives take -ym or -im.
- `nar-10` [O zwierzakach] Rozmawiam z **Puszkiem**. (Puszek) ✗ Puszkem, Puszka, Puszkowi
  - po k: -iem: Puszek → z Puszkiem. „E” wypada, a po „k” jest -iem. / The e drops out, and after k the ending is -iem.
- `nar-11` [Przez telefon] Samochód stoi przed **domem**. (dom) ✗ domu, dom, domie
  - gdzie? przed + narzędnik: Stoi gdzie? Przed domem. / Position with przed takes the instrumental.
- `nar-12` [Na spacerze] Idę na spacer z **mamą**. (mama) ✗ mamę, mamie, mama
  - z (z kim?) + narzędnik: Z kim idziesz? Z mamą. Pisz -ą, nie -om. / It sounds like “-om”, but it’s spelled -ą.
- `nar-13` [W kawiarni] Poproszę kanapkę z **serem**. (ser) ✗ seru, ser, serze
  - z (z czym?) + narzędnik: Z czym? Z serem. Ale bez sera. / Z serem (with), but bez sera (without).
- `nar-14` [Ze znajomymi] Pójdziesz ze **mną** do weterynarza? (ja) ✗ mnie, mi, ja
  - z (z kim?) + narzędnik: Z kim? Ze mną. „Ze” ułatwia wymowę. / Z becomes ze to make it easier to say.
- `nar-15` [Gdy kogoś poznajesz] Kiedyś chcę zostać **weterynarzem**. (weterynarz) ✗ weterynarz, weterynarza, weterynarzowi
  - zostać + narzędnik: „Zostać kimś” działa jak „być kimś”: weterynarzem. / Zostać (to become) works like być.
- `nar-16` [O rodzinie] Puszek bawi się z **dziećmi**. (dzieci) ✗ dzieciami, dzieci, dzieciom
  - wyjątek: -mi: To wyjątek: z dziećmi, z ludźmi, z przyjaciółmi. / A few words take -mi, not -ami.
- `nar-17` [Gdy czegoś szukasz] Piłka jest między **szafą** a ścianą. (szafa) ✗ szafę, szafie, szafy
  - gdzie? między + narzędnik: Gdzie? Między szafą a ścianą. Oba słowa mają -ą. / Both things you’re between take the instrumental.
- `nar-18` [W kuchni] Jem zupę dużą **łyżką**. (łyżka) ✗ łyżkę, łyżki, łyżce
  - czym? narzędnik bez „z”: Czym jem? Łyżką, nie „z łyżką”. / A tool, so no “z”.
- `nar-19` [Gdy czegoś szukasz] Puszek śpi za **lodówką**. (lodówka) ✗ lodówkę, lodówki, lodówce
  - gdzie? za + narzędnik: Śpi gdzie? Za lodówką. / Behind what? Instrumental.
- `nar-20` [Gdy kogoś poznajesz] Dzień dobry, jestem pana **sąsiadem**. (sąsiad) ✗ sąsiad, sąsiada, sąsiadu
  - być + narzędnik: Kim jestem? Sąsiadem. / What you are: instrumental.
- `nar-21` [W podróży] Jadę do babci **pociągiem**. (pociąg) ✗ pociągem, pociągu, pociąg
  - po g: -iem: Po „g” piszemy -iem: pociągiem. / After g you need the i: -iem.
- `nar-22` [Przez telefon] Rozmawiam teraz z **bratem**. (brat) ✗ brata, bratu, bracie
  - z (z kim?) + narzędnik: Z kim? Z bratem. / With whom? Instrumental.
- `nar-23` [O zwierzakach] Kot bawi się małą **piłką**. (piłka) ✗ piłkę, piłka, piłce
  - czym? narzędnik bez „z”: Bawi się czym? Piłką. Tutaj oba słowa mają -ą: małą piłką. / In this case both the adjective and noun end in -ą.
- `nar-24` [Na spacerze] Nad naszym **domem** lata ptak. (dom) ✗ domu, domie, dom
  - gdzie? nad + narzędnik: Gdzie lata? Nad domem. / Above what? Instrumental.
- `nar-25` [W kuchni] Lubię chleb z **masłem**. (masło) ✗ masło, masłom, maśle
  - z (z czym?) + narzędnik: Z czym? Z masłem. / With what? Neuter words take -em.

### Znajdź błąd

- `nar-26` [O pracy] ✗ Jestem nauczyciel w tej szkole. → nauczyciel → **nauczycielem**
  - być + narzędnik: Kim jestem? Nauczycielem. Bardzo częsta pomyłka. / A very common slip: your job needs the instrumental.
- `nar-27` [Gdy czegoś szukasz] ✗ Kot śpi pod łóżko. → łóżko → **łóżkiem**
  - gdzie? pod + narzędnik: Śpi gdzie? Pod łóżkiem. „Pod łóżko” można wejść. / Pod łóżko is where he goes; pod łóżkiem is where he is.
- `nar-28` [Ze znajomymi] ✗ Idę do kina z kolegem. → kolegem → **kolegą**
  - słowa na -a → -ą: „Kolega” kończy się na -a, więc odmienia się tak: z kolegą. / Kolega is a man, but it declines like other -a words.
- `nar-29` [O pracy] ✗ Moja mama jest lekarka. → lekarka → **lekarką**
  - być + narzędnik: Kim jest mama? Lekarką. Ale: „To jest lekarka”. / Mama jest lekarką, but “To jest lekarka”.
- `nar-30` [Przez telefon] ✗ Rozmawiam z moja siostrą. → moja → **moją**
  - narzędnik: przymiotnik: „Moja” też się odmienia: z moją siostrą. / The possessive takes -ą as well.
- `nar-31` [Gdy kogoś poznajesz] ✗ Od dziecka interesuję się muzykę. → muzykę → **muzyką**
  - interesować się + narzędnik: Lubię muzykę, ale interesuję się muzyką. / Lubić takes the accusative, interesować się the instrumental.

### Dlaczego tak?

- `nar-32` Puszek jest kotem. To jest kot. Dlaczego raz „kotem”, a raz „kot”? **Po „ktoś jest” jest narzędnik, a po „to jest” mianownik.** ✗ „Kotem” to biernik. ✗ Drugie zdanie jest błędne.
  - być czy to jest?: Jestem Polakiem, ale: to jest Polak. / “To jest…” keeps the dictionary form.
- `nar-33` [O pracy] Wracam z pracy z kolegą. Dlaczego „z pracy”, ale „z kolegą”? **Pierwsze „z” znaczy „skąd”, a drugie „z kim”.** ✗ Po „z” można wybrać dowolny przypadek. ✗ „Z kolegą” to dopełniacz.
  - dwa znaczenia „z”: Z = skąd? Dopełniacz. Z = z kim? Narzędnik. / Z = from takes the genitive; z = with takes the instrumental.

### Posortuj

- `nar-34` Powiedz „Idę z…”. Jaka będzie końcówka? **-em**: kot, brat, syn; **-iem**: Puszek, wujek, Mruczek; **-ą**: mama, kolega, Łatka
  - narzędnik: końcówki: Po „k” i „g” jest -iem, a każde słowo na -a dostaje -ą, także „kolega”. / K and g take -iem; anything in -a takes -ą.
- `nar-35` Co znaczy „z”? **razem z**: z kotem, z mlekiem, z bratem; **skąd?**: z pracy, z Krakowa, ze szkoły
  - dwa znaczenia „z”: Razem z kimś: narzędnik. Skąd: dopełniacz. / With: instrumental. From: genitive.

### Historia

- `nar-36` [O pracy] **Puszek w pracy**: Puszek jest **kelnerem**. Codziennie jeździ do pracy **tramwajem**. Najczęściej podaje kawę z **mlekiem**. Kiedy nikt nie patrzy, śpi pod **stołem**. Po pracy spotyka się z **Łatką**.
  - kelnerem ✗ kelner, kelnera: Kim jest? Kelnerem. / What he is: instrumental.
  - tramwajem ✗ z tramwajem, tramwaju: Czym jeździ? Tramwajem, bez „z”. / Transport goes without “z”.
  - mlekiem ✗ mleku, mlekem: Z czym? Z mlekiem. / With what? After k: -iem.
  - stołem ✗ stół, stole: Śpi gdzie? Pod stołem. / Where? Under the table.
  - Łatką ✗ Łatkę, Łatki: Z kim? Z Łatką. / With whom? Instrumental.
  - narzędnik: Kim? Czym? Z kim? Pod czym? Na te pytania odpowiada narzędnik. / What he is, how he travels, who he’s with: all instrumental.
- `nar-37` [Ze znajomymi] **Piknik**: Puszek idzie na piknik z **przyjaciółmi**. Siadają pod **drzewem**. Łatka kroi chleb **nożem**. Jedzą kanapki z **serem**. Nad **nimi** lata motyl. Puszek jest bardzo **szczęśliwy**.
  - przyjaciółmi ✗ przyjacielami, przyjaciół: To wyjątek: z przyjaciółmi. / An exception with -mi.
  - drzewem ✗ drzewie, drzewa: Pod czym? Pod drzewem. / Under what? Instrumental.
  - nożem ✗ z nożem, nożu: Czym kroi? Nożem. „Ó” zmienia się w „o”. / A tool, so no “z”. The ó becomes o.
  - serem ✗ seru, serze: Z czym? Z serem. / With what? Instrumental.
  - nimi ✗ nich, im: Nad kim? Nad nimi. / Above whom? Nimi.
  - szczęśliwy ✗ szczęśliwym, szczęśliwego: Sam przymiotnik po „jest” zostaje w mianowniku. / An adjective alone after jest keeps its basic form.
  - narzędnik: Jest kelnerem, ale jest szczęśliwy: odmienia się rzeczownik, nie sam przymiotnik. / After być, nouns change but a lone adjective doesn’t.

## Posiadanie · Possession (Kluska, 37)

„Mój, twój, nasz, wasz” i „swój” odmieniają się jak przymiotniki. „Jego, jej, ich” nigdy się nie zmieniają. Gdy rzecz należy do podmiotu, mówimy „swój”: Kluska je ze swojej miski.

*Mój, twój, nasz, wasz and swój change like adjectives. Jego, jej and ich never change. When the thing belongs to the subject of the sentence, use swój.*

Imię: Kluska, Kluski, Klusce, Kluskę, Kluską, Klusce, Klusko!

| Kto? | ten / ta / to | Kilka: osoby / inne |
|---|---|---|
| ja | mój / moja / moje | moi / moje |
| ty | twój / twoja / twoje | twoi / twoje |
| my | nasz / nasza / nasze | nasi / nasze |
| wy | wasz / wasza / wasze | wasi / wasze |
| on, ona, oni | jego, jej, ich | zawsze tak samo |

- Czyja to miska? Kluski.
- Kluska śpi na swoim kocu.
- Lubię Kluskę i jej ogon.

### Kiedy tego używamy?

- **Gdy masz gości** (When you have guests): „Czyja to kurtka?” „Czyj”, „czyja” i „czyje” pasują do rzeczy, nie do właściciela. / Whose: it matches the thing, not the owner.
- **Gdy mówisz o rodzinie** (Talking about family): „Moi rodzice i moja siostra mieszkają w Gdańsku.” Dla grupy z mężczyzną: moi, twoi, nasi. / Groups with a man in them take moi, twoi, nasi.
- **Gdy opowiadasz o kimś** (Telling a story about someone): „Tomek spotkał swoją żonę w pracy.” „Jego żonę” znaczyłoby żonę innego mężczyzny! / “Jego żonę” would mean another man’s wife!
- **Gdy czegoś szukasz** (Looking for something): „Nie mogę znaleźć swoich kluczy.” Klucze są twoje, więc „swoich”. / They’re your own keys, so swoich.

### English guide

**Mój, twój, nasz, wasz.** My, your, our and your (plural) match the thing that’s owned, not the owner. A man says moja kotka and a woman says mój kot.

- mój kot, moja kotka, moje łóżko = my cat, my female cat, my bed
- nasz dom, nasza kuchnia, nasze mieszkanie = our house, our kitchen, our flat

**Jego, jej, ich.** His, her and their never change. That makes them the easiest ones to use.

- jego kot, jego siostra = his cat, his sister
- Rozmawiam z jej bratem. = I’m talking with her brother.
- To jest ich samochód. = This is their car.

**Swój: one’s own.** Use swój when the thing belongs to whoever is doing the action. It works for I, you, he, she, we and they. English often can’t show this difference, but in Polish it changes the meaning.

- Kluska je ze swojej miski. = Kluska is eating from her own bowl.
- Kluska je z jej miski. = Kluska is eating from her bowl. (another cat’s)
- Lubię swoją pracę. = I like my job.

**Where swój can’t go.** Swój points back to the subject, so it can’t describe the subject itself. If the owned thing is the one doing the action, use mój, jego and so on.

- Moja siostra mieszka w Poznaniu. = My sister lives in Poznań.
- Odwiedzam swoją siostrę. = I’m visiting my sister.

**They change case too.** Mój, twój, nasz, wasz and swój take adjective endings to match the noun. Work out the noun’s case first.

- Nie widzę mojej torby. = I can’t see my bag. (genitive)
- Idę z moim bratem. = I’m going with my brother. (instrumental)
- w naszym domu = in our house (locative)

**Whose, and groups of people.** Whose is czyj, czyja or czyje, again matching the thing. In the plural, groups of people that include a man get a special form: moi, nasi, wasi. Everything else is moje, nasze, wasze.

- Czyja jest ta miska? = Whose bowl is this?
- Nasi rodzice lubią koty. = Our parents like cats.
- Nasze koty lubią ryby. = Our cats like fish.


### Wybierz formę

- `pos-01` [O zwierzakach] **Czyja** jest ta miska? ✗ Czyj, Czyje
  - czyj + rodzaj: Ta miska, więc „czyja”. Pytanie pasuje do rzeczy, nie do właściciela. / It matches the thing, not the owner.
- `pos-02` [Na spacerze] **Czyj** jest ten kot? ✗ Czyja, Czyje
  - czyj + rodzaj: Ten kot, więc „czyj”. / Kot is masculine, so czyj.
- `pos-03` [Gdy masz gości] **Czyje** jest to krzesło? ✗ Czyj, Czyja
  - czyj + rodzaj: To krzesło, więc „czyje”. / Krzesło is neuter, so czyje.
- `pos-04` [O zwierzakach] To jest **moja** kotka. (ja) ✗ mój, moje
  - mój + rodzaj: Ta kotka, więc „moja”. / Kotka is feminine, so moja.
- `pos-05` [O zwierzakach] Kluska je ze **swojej** miski. (swój) {To miska Kluski.} ✗ swoją, swoja, swoim
  - swój + przypadek: Miska jest jej własna, a po „z” (skąd?) jest dopełniacz: ze swojej. / Her own bowl, and z meaning “from” takes the genitive.
- `pos-06` [O zwierzakach] Mruczek ma własną miskę i je tylko **ze swojej** miski. ✗ z jego, z niego, ze swoją
  - swój czy jego?: Własna miska to „swoja”. „Z jego miski” znaczyłoby: z miski innego kota. / “Z jego miski” is correct only if the bowl belongs to another cat.
- `pos-07` [O zwierzakach] To jest Mruczek, a to **jego** kocyk. (on) ✗ swój, jej, ich
  - swój czy jego?: Kocyk jest tu podmiotem, a „swój” nie opisuje podmiotu. Mówimy „jego kocyk”. / Swój can’t describe the subject itself.
- `pos-08` [O zwierzakach] To jest Kluska, a to **jej** zabawki. (ona) ✗ swoje, jego, ją
  - jego, jej, ich: Zabawki Kluski to „jej zabawki”. „Jej” nigdy się nie zmienia. / Jej never changes, even with a plural.
- `pos-09` [O rodzinie] To są moi rodzice, a to **ich** dom. (oni) ✗ im, swój, nich
  - jego, jej, ich: Dom rodziców to „ich dom”. / Their = ich.
- `pos-10` [Gdy masz gości] Dzieci, gdzie są **wasze** buty? (wy) ✗ wasi, wasz, swoje
  - nasi czy nasze?: Buty to rzeczy, więc „wasze”. „Wasi” jest dla osób, np. wasi koledzy. / Wasi is only for groups of people that include a man.
- `pos-11` [O pracy] Lubię **swoją** pracę. (swój) ✗ swoja, swój, swojej
  - swój + przypadek: Lubię co? Swoją pracę. „Moją pracę” też jest poprawne. / With “I”, both swoją and moją are fine.
- `pos-12` [O zwierzakach] **Nasze** koty śpią cały dzień. (my) ✗ Nasi, Nasz, Swoje
  - nasi czy nasze?: Koty to nie osoby, więc „nasze”. / Cats aren’t people, grammatically at least, so nasze.
- `pos-13` [O rodzinie] **Nasi** rodzice mieszkają w Gdańsku. (my) ✗ Nasze, Nasz, Swoi
  - nasi czy nasze?: Rodzice to osoby, a wśród nich jest mężczyzna, więc „nasi”. / A group of people with a man in it takes nasi.
- `pos-14` [Gdy czegoś szukasz] Nie widzę **mojej** torby. (moja) ✗ moją, moja, mój
  - mój + przypadek: Po „nie” jest dopełniacz: nie widzę mojej torby. / Negation needs the genitive, and mój changes with it.
- `pos-15` [O rodzinie] Idę do kina z **moim** bratem. (mój) ✗ mój, mojego, mojemu
  - mój + przypadek: Z kim? Z moim bratem. To narzędnik. / With whom? Instrumental: moim.
- `pos-16` [Gdy masz gości] Przepraszam, czy to **twoja** kurtka? (ty) ✗ twój, twoje, ciebie
  - mój + rodzaj: Ta kurtka, więc „twoja”. / Kurtka is feminine, so twoja.
- `pos-17` [O rodzinie] Znasz Kluskę? To pokój **jej** siostry. (ona) ✗ swojej, ją, jego
  - jego, jej, ich: Siostra Kluski to „jej siostra”. „Jej” zostaje takie samo w każdym przypadku. / Jej stays the same in every case.
- `pos-18` [O zwierzakach] Kluska czeka na **swoją** panią. (swój) ✗ swoja, swojej, swoję
  - swój + przypadek: Czeka na kogo? Na swoją panią. To biernik. / Waiting for her own human: accusative.
- `pos-19` [Gdy masz gości] To jest **nasze** mieszkanie. (nasz) ✗ nasz, nasza, naszego
  - mój + rodzaj: To mieszkanie, więc „nasze”. / Mieszkanie is neuter, so nasze.
- `pos-20` [Gdy czegoś szukasz] **Czyja** jest ta książka? (czyj) ✗ Czyj, Czyje, Czyją
  - czyj + rodzaj: Ta książka, więc „czyja”. / Książka is feminine, so czyja.
- `pos-21` [O zwierzakach] Opowiadam o **moim** kocie. (mój) ✗ mojim, mojego, mojemu
  - mój + przypadek: O kim? O moim kocie. To miejscownik. / About whom? Locative: moim.
- `pos-22` [O rodzinie] Jeszcze nie znam **twojego** brata. (twój) ✗ twój, twojemu, twoim
  - mój + przypadek: Nie znam kogo? Twojego brata. / Masculine genitive: -ego.
- `pos-23` [Na spacerze] Idę na spacer z **naszym** psem. (nasz) ✗ naszim, naszem, naszego
  - mój + przypadek: Z kim? Z naszym psem. Po „sz” piszemy -ym. / Instrumental. After sz it’s -ym, not -im.
- `pos-24` [Gdy masz gości] Jaka ładna jest **wasza** kuchnia! (wasz) ✗ wasz, wasze, waszą
  - mój + rodzaj: Ta kuchnia, więc „wasza”. / Kuchnia is feminine, so wasza.

### Znajdź błąd

- `pos-25` [O zwierzakach] ✗ Mruczek ma własne łóżko i śpi tylko w jego łóżku. → jego → **swoim**
  - swój czy jego?: Łóżko jest Mruczka, więc „w swoim”. „W jego łóżku” znaczy: w łóżku kogoś innego. / His own bed is swoim. “Jego” would be another cat’s bed.
- `pos-26` [O zwierzakach] ✗ To jest mój kotka. → mój → **moja**
  - mój + rodzaj: Ta kotka, więc „moja kotka”. Nieważne, kto mówi. / It follows the cat’s gender, not the speaker’s.
- `pos-27` [Na mieście] ✗ To jest ichni samochód. → ichni → **ich**
  - jego, jej, ich: „Ichni” słychać czasem w domu, ale w starannej polszczyźnie mówimy „ich”. / You may have heard “ichni” at home, but the standard form is ich.
- `pos-28` [O zwierzakach] ✗ Kluska myje jej łapki przed snem. {Kluska myje własne łapki.} → jej → **swoje**
  - swój czy jego?: Myje własne łapki, więc „swoje”. „Jej łapki” to łapki innej kotki. / Her own paws: swoje. “Jej” points to another cat.
- `pos-29` [O rodzinie] ✗ Nasze rodzice lubią koty. → Nasze → **Nasi**
  - nasi czy nasze?: Rodzice to osoby, a wśród nich jest mężczyzna: nasi rodzice. / People including a man: nasi, moi, twoi, wasi.
- `pos-30` [O rodzinie] ✗ Swoja siostra mieszka w Poznaniu. {Mówisz o własnej siostrze.} → Swoja → **Moja**
  - swój nie opisuje podmiotu: Siostra jest tu podmiotem, a „swój” nie może opisywać podmiotu. / Swój can’t go with the subject, so say moja.
- `pos-31` [Ze znajomymi] ✗ Idę na koncert z mój kolegą. → mój → **moim**
  - mój + przypadek: „Mój” też się odmienia: z moim kolegą. / The possessive takes the instrumental too.

### Dlaczego tak?

- `pos-32` Łatka lubi Kluskę i jej miskę. Czyja to miska? **Kluski, bo o własnej misce Łatki powiemy „swoją”.** ✗ Łatki, bo Łatka jest podmiotem. ✗ Obu kotek, bo „jej” to liczba mnoga.
  - swój czy jego?: Łatka lubi swoją miskę = własną. Łatka lubi jej miskę = miskę Kluski. / Swoją would mean Łatka’s own bowl.
- `pos-33` [O rodzinie] Rozmawiam z jego siostrą. Dlaczego „jego” się nie zmienia? **„Jego”, „jej” i „ich” nigdy się nie odmieniają.** ✗ „Siostra” jest rodzaju męskiego. ✗ Po „z” nic się nie odmienia.
  - jego, jej, ich: Jego siostra, jego siostrę, z jego siostrą. Zawsze „jego”. / It’s the same in every case.

### Posortuj

- `pos-34` [Gdy czegoś szukasz] Czyj, czyja czy czyje? **czyj**: kot, pokój, szalik; **czyja**: miska, torba, mysz; **czyje**: dziecko, łóżko, imię
  - czyj + rodzaj: Czyj kot, czyja miska, czyje dziecko. Uwaga: czyja mysz. / It follows gender. Watch out for mysz: feminine.
- `pos-35` Które słowa się odmieniają? **odmienia się**: mój, nasz, swój, twój; **nigdy**: jego, jej, ich
  - jego, jej, ich: O moim, o naszym, o swoim, ale zawsze: jego, jej, ich. / Only jego, jej and ich stay the same.

### Historia

- `pos-36` [O zwierzakach] **Miska Kluski**: Kluska je tylko ze **swojej** miski. Mruczek jest łakomy. Zjadł już **swój** obiad i patrzy na jedzenie Kluski. „To **moja** miska!”, krzyczy Kluska. „A gdzie jest **twoja**?” Mruczek pokazuje łapą. No tak, **jego** miska jest pusta.
  - swojej ✗ swoją, swoja: Skąd je? Ze swojej miski. To dopełniacz. / From her own bowl: genitive.
  - swój ✗ swojego, swoim: Zjadł co? Swój obiad. Obiad to rzecz, więc bez zmian. / Accusative, and a thing doesn’t change.
  - moja ✗ mój, moje: Ta miska, więc „moja”. / Miska is feminine.
  - twoja ✗ twój, twoje: Nadal chodzi o miskę: twoja. / Still about the bowl, so feminine.
  - jego ✗ swoja, jej: Miska jest podmiotem, więc nie „swoja”, tylko „jego”. / Swój can’t describe the subject.
  - swój czy jego?: „Swój” wskazuje na podmiot zdania, ale nigdy go nie opisuje. / Swój points back to the subject but never describes it.
- `pos-37` [Gdy czegoś szukasz] **Zgubiony szalik**: Kluska znalazła szalik. „**Czyj** jest ten szalik?”, pyta. „Może Łatki? Nie, **jej** szalik jest czerwony.” „To szalik **naszych** sąsiadów!”, mówi Puszek. Sąsiedzi bardzo się cieszą, bo lubią **swój** szalik. Dają Klusce rybę za **jej** pomoc.
  - Czyj ✗ Czyja, Czyje: Ten szalik, więc „czyj”. / Szalik is masculine.
  - jej ✗ swój, ją: Szalik Łatki to „jej szalik”. / Łatka’s scarf: jej.
  - naszych ✗ nasi, naszymi: Szalik kogo? Naszych sąsiadów. To dopełniacz. / Genitive plural: naszych.
  - swój ✗ swoim, swojego: Lubią co? Swój szalik. To rzecz, więc bez zmian. / Accusative, and a thing doesn’t change.
  - jej ✗ swoją, ją: Pomaga Kluska, a podmiotem są sąsiedzi, więc „jej”. / The neighbours are the subject, but the help is Kluska’s.
  - czyj?: Zawsze pytaj: kto jest podmiotem i do kogo należy ta rzecz? / Ask who the subject is, and who owns the thing.

## Liczebniki · Numbers (Cyferka, 84)

Liczba zależy od dwóch rzeczy: co liczysz i jaki to przypadek. Dwa koty, dwie kawy, dwaj panowie, ale dwoje dzieci. „Dwoje, troje, czworo” to liczebniki zbiorowe: dla dzieci, grup mieszanych, młodych zwierząt i słów takich jak „drzwi”.

*A number depends on what you’re counting and on the case. The dwoje, troje, czworo set (collective numerals) is for children, mixed groups of men and women, baby animals, and plural-only words like drzwi.*

Imię: Cyferka, Cyferki, Cyferce, Cyferkę, Cyferką, Cyferce, Cyferko!

| Pytanie | 2 koty, 2 kawy | 2 dzieci | 5 kotów |
|---|---|---|---|
| kto? co? | dwa, dwie | dwoje | pięć |
| kogo? czego? | dwóch | dwojga | pięciu |
| komu? czemu? | dwóm | dwojgu | pięciu |
| widzę co? | dwa, dwie | dwoje | pięć |
| z kim? czym? | dwoma, dwiema | dwojgiem | pięcioma |
| o kim? o czym? | dwóch | dwojgu | pięciu |

- Cyferka ma dwoje kociąt.
- Cyferka bawi się z dwojgiem kociąt.
- Cyferka daje rybę dwojgu kociętom.

### Kiedy tego używamy?

- **Gdy mówisz o dzieciach** (Talking about children): „Mam dwoje dzieci.” Dzieci liczymy tak: dwoje, troje, czworo, pięcioro. / Children always go with this special set.
- **Gdy rezerwujesz stolik** (Booking a table): „Poproszę stolik dla czterech osób.” Po „dla” jest dopełniacz: dwóch, trzech, czterech, pięciu. / After dla, the number is genitive too.
- **Gdy mówisz, od kiedy coś trwa** (Saying how long it’s been): „Kaszlę od trzech dni.” Po „od” liczba też się zmienia: od pięciu dni, od dwudziestu minut. / After od: trzech, pięciu, dwudziestu.
- **Gdy umawiasz spotkanie** (Making plans): „Spotkajmy się drugiego maja o piątej.” Data: drugiego. Godzina: o piątej. / Dates and times use “second” and “fifth”, not “two” and “five”.
- **Gdy liczysz mężczyzn** (Counting men): „Mam dwóch braci.” Dwóch braci, pięciu kolegów, ale dwie siostry i pięć koleżanek. / Groups of men have their own forms.
- **Na zakupach** (Shopping): „Poproszę półtora kilograma jabłek.” Półtora kilograma, ale półtorej godziny. / One and a half depends on gender.

### English guide

**Two questions to ask.** Polish numbers change more than English ones. First ask what you’re counting: things, men, or children. Then ask which case the sentence needs, just as you would with a noun.

- dwa koty, dwie kawy = two cats, two coffees
- dwaj panowie, dwoje dzieci = two gentlemen, two children
- dla dwóch osób, dla dwojga dzieci = for two people, for two children

**When to use dwoje, troje, czworo.** This set, called collective, is for children, for men and women together, for baby animals in -ę, and for words with no singular. Eyes and ears use it as well. The noun after it is genitive, and the verb is singular.

- Mam troje dzieci. = I have three children.
- Przyszło dwoje studentów: Ola i Tomek. = Two students came: Ola and Tomek.
- pięcioro kociąt = five kittens
- dwoje drzwi, dwoje oczu = two doors, two eyes

**Dwoje in every case.** Learn the four forms of dwoje and you have them all. Troje and czworo take the same endings, and so do pięcioro, sześcioro and the rest.

- Dwoje dzieci śpi. = Two children are asleep. (nominative)
- Nie ma dwojga dzieci. = Two children are missing. (genitive)
- Czytam dwojgu dzieciom. = I’m reading to two children. (dative)
- Idę z dwojgiem dzieci. = I’m going with two children. (instrumental, but dzieci stays genitive)
- Mówię o dwojgu dzieciach. = I’m talking about two children. (locative)

**Counting men.** For 2 to 4 men there are two correct ways to say it, and the noun and verb follow your choice. From 5 up there’s only the -u form.

- Dwaj panowie czekają. Dwóch panów czeka. = Two gentlemen are waiting. (both are right)
- Mam trzech braci. = I have three brothers.
- pięciu lekarzy, pięć lekarek = five male doctors, five female doctors

**Ordinary numbers in other cases.** From 5 up, one form in -u covers the genitive, dative and locative. 2, 3 and 4 have a few more forms. The instrumental ends in -ma.

- od dwóch dni, od pięciu dni = for two days, for five days
- Pomagam dwóm, trzem, pięciu osobom. = I’m helping two, three, five people.
- z dwoma kotami, z dwiema kotkami = with two tomcats, with two female cats
- w trzech pokojach, w pięciu pokojach = in three rooms, in five rooms

**Bigger numbers.** Teens, tens and hundreds change too, and in a number like 25 both parts do. Two things to remember: jeden is frozen at the end of 21 or 31, and tysiąc is counted like a noun.

- dla dwunastu osób, od dwudziestu minut = for twelve people, for twenty minutes
- dla dwudziestu pięciu osób = for twenty-five people
- dla dwudziestu jeden osób = for twenty-one people
- Brakuje mi stu, dwustu, pięciuset złotych. = I’m short by 100, 200, 500 złoty.
- dwa tysiące, pięć tysięcy = two thousand, five thousand

**Both, one and a half, a few.** Oba (both) copies dwa, and kilka (a few) copies pięć. Półtora has only two forms, one of them for feminine words.

- oba koty, obie książki, oboje rodzice = both cats, both books, both parents
- półtora roku, półtorej godziny = a year and a half, an hour and a half
- kilka kobiet, kilku panów, kilkoro dzieci = a few women, a few gentlemen, a few children

**Dates, times and years.** These use “second” and “fifth” rather than “two” and “five”. Dates are genitive, and times after o end in -ej. In a year, only the tens and ones change.

- Dzisiaj jest drugiego maja. = Today is the second of May.
- Spotkajmy się o piątej. = Let’s meet at five.
- w dwa tysiące dwudziestym szóstym roku = in 2026


### Wybierz formę

- `lic-01` [W kawiarni] Poproszę **jedną** kawę. (1) ✗ jedna, jedno, jednej
  - jeden, jedna, jedno: Proszę o co? O jedną kawę. „Jeden” odmienia się jak przymiotnik. / Jeden behaves like an adjective: feminine accusative is -ą.
- `lic-02` [Gdy czegoś szukasz] Nie mogę znaleźć **jednego** buta. (1) ✗ jeden, jednemu, jednym
  - jeden, jedna, jedno: Nie mogę znaleźć czego? Jednego buta. To dopełniacz. / After “nie” it’s genitive, so both words change.
- `lic-03` [O rodzinie] W domu jest tylko **jedno** dziecko. (1) ✗ jeden, jedna, jednego
  - jeden, jedna, jedno: To dziecko, więc „jedno”. Dopiero od dwóch mówimy „dwoje dzieci”. / Dziecko is neuter, so jedno. The special set starts at two.
- `lic-04` [W kawiarni] Poproszę **dwie** herbaty. (2) ✗ dwa, dwoje, dwóch
  - dwa czy dwie?: Ta herbata, więc „dwie herbaty”. / Feminine words take dwie.
- `lic-05` [O zwierzakach] Na kanapie śpią **dwa** koty. (2) ✗ dwie, dwaj, dwoje
  - dwa czy dwie?: Ten kot, więc „dwa koty”. „Dwaj” jest tylko dla mężczyzn. / Masculine animals take dwa. Dwaj is only for men.
- `lic-06` [O pracy] **Dwaj** lekarze rozmawiają na korytarzu. (2) ✗ Dwa, Dwóch, Dwoje
  - mężczyźni: dwaj albo dwóch: Dwaj lekarze rozmawiają albo dwóch lekarzy rozmawia. Tu jest „lekarze”, więc „dwaj”. / Dwaj goes with lekarze, dwóch with lekarzy.
- `lic-07` [Na mieście] **Dwóch** panów czeka w kolejce. (2) ✗ Dwaj, Dwa, Dwie
  - mężczyźni: dwaj albo dwóch: Dwóch panów czeka, ale dwaj panowie czekają. Po „dwóch” jest dopełniacz. / Panów is genitive, so it needs dwóch.
- `lic-08` [Gdy masz gości] **Trzech** kolegów przyszło na kawę. (3) ✗ Trzej, Trzy, Trzema
  - mężczyźni: dwaj albo dwóch: Trzech kolegów przyszło, ale trzej koledzy przyszli. / Trzech kolegów or trzej koledzy, never a mix.
- `lic-09` [O rodzinie] Mam **dwóch** braci. (2) ✗ dwa, dwaj, dwie
  - mężczyźni: dwaj albo dwóch: Mam kogo? Dwóch braci. W bierniku dla mężczyzn jest tylko „dwóch”. / After mam, men are always dwóch: dwaj can’t be an object.
- `lic-10` [O pracy] W zespole jest **pięciu** mężczyzn. (5) ✗ pięć, pięciorgu, pięcioma
  - mężczyźni od 5: pięciu: Pięć kobiet, ale pięciu mężczyzn. / Five women: pięć. Five men: pięciu.
- `lic-11` [Na dyżurze] Na dyżurze jest dziś **sześciu** lekarzy. (6) {Sami mężczyźni.} ✗ sześć, sześcioma, sześciorgu
  - mężczyźni od 5: pięciu: Sami mężczyźni: sześciu lekarzy. Grupa mieszana: sześcioro lekarzy. / All men: sześciu. A mixed group can be sześcioro.
- `lic-12` [O rodzinie] Moja siostra ma **dwoje** dzieci. (2) ✗ dwa, dwie, dwóch
  - dzieci i grupy mieszane → dwoje: Jedno dziecko, dwoje dzieci, troje dzieci. / Children always take the dwoje, troje set.
- `lic-13` [Na dyżurze] W poczekalni siedzi **troje** dzieci. (3) ✗ trzy, trzej, trojgu
  - dzieci i grupy mieszane → dwoje: Troje dzieci siedzi. Czasownik jest w liczbie pojedynczej. / The verb is singular after troje: siedzi, not siedzą.
- `lic-14` [O pracy] **Troje** studentów czeka na egzamin: Ania, Ola i Tomek. (3) ✗ Trzy, Trzej, Trojga
  - dzieci i grupy mieszane → dwoje: Dwie kobiety i mężczyzna to grupa mieszana, więc „troje”. / Women and men together: troje.
- `lic-15` [O zwierzakach] Nasza kotka ma **czworo** kociąt. (4) ✗ cztery, czterej, czworgu
  - młode zwierzęta → dwoje: To kocię, więc czworo kociąt. Ale: cztery koty. / Kittens (kocię, kocięta) take czworo. Grown cats take cztery.
- `lic-16` [O zwierzakach] W koszyku śpi **pięcioro** szczeniąt. (5) ✗ pięciu, pięciorga, pięciorgiem
  - młode zwierzęta → dwoje: Szczenię to młody pies. Kto śpi? Pięcioro szczeniąt. / Szczenię = a puppy. As the subject, it’s pięcioro.
- `lic-17` [W domu] W tym pokoju jest **dwoje** drzwi. (2) ✗ dwa, dwie, dwóch
  - drzwi, nożyczki, oczy → dwoje: „Drzwi” nie mają liczby pojedynczej, dlatego „dwoje drzwi”. / Drzwi has no singular, so it takes dwoje.
- `lic-18` [W sklepie] Kupiłam **troje** nożyczek. (3) ✗ trzy, trzech, trojgu
  - drzwi, nożyczki, oczy → dwoje: „Nożyczki” też nie mają liczby pojedynczej. Można też powiedzieć: trzy pary nożyczek. / Three pairs of scissors. Trzy pary nożyczek works too.
- `lic-19` [Gdy coś opisujesz] Każdy kot ma **dwoje** oczu. (2) ✗ dwa, dwie, dwóch
  - drzwi, nożyczki, oczy → dwoje: Dwoje oczu i dwoje uszu. Tak liczymy oczy i uszy. / Eyes and ears take dwoje: dwoje oczu, dwoje uszu.
- `lic-20` [W sklepie] Szukam prezentu dla **dwojga** dzieci. (2) ✗ dwoje, dwojgu, dwojgiem
  - dopełniacz: dwojga, trojga: Dla kogo? Dla dwojga dzieci. Po „dla” jest dopełniacz. / Dla takes the genitive: dwoje → dwojga.
- `lic-21` [O pracy] Nie ma dziś **dwojga** uczniów: Ani i Tomka. (2) ✗ dwoje, dwojgu, dwojgiem
  - dopełniacz: dwojga, trojga: Nie ma kogo? Dwojga uczniów. Dziewczyna i chłopak to grupa mieszana. / “Nie ma” needs the genitive, and a girl plus a boy is a mixed pair.
- `lic-22` [W domu] To jest pokój **trojga** dzieci. (3) ✗ troje, trojgu, trojgiem
  - dopełniacz: dwojga, trojga: Czyj pokój? Trojga dzieci. Właściciel stoi w dopełniaczu. / The owners are genitive: troje → trojga.
- `lic-23` [O rodzinie] Babcia upiekła ciasto dla **pięciorga** wnucząt. (5) ✗ pięcioro, pięciorgu, pięciorgiem
  - dopełniacz: dwojga, trojga: Dla kogo? Dla pięciorga wnucząt. Tak samo: dla dwojga, dla trojga. / The same -ga ending works all the way up the set.
- `lic-24` [W domu] Czytam bajkę **dwojgu** dzieciom. (2) ✗ dwoje, dwojga, dwojgiem
  - celownik i miejscownik: dwojgu: Czytam komu? Dwojgu dzieciom. To celownik. / You read “to” them, so it’s dative: dwojgu dzieciom.
- `lic-25` [Na spacerze] Kupiłem lody **trojgu** dzieciom. (3) ✗ troje, trojga, trojgiem
  - celownik i miejscownik: dwojgu: Kupiłem lody komu? Trojgu dzieciom. / The ones who get the ice cream are dative.
- `lic-26` [O rodzinie] Rozmawiamy o **dwojgu** dzieciach. (2) ✗ dwoje, dwojga, dwojgiem
  - celownik i miejscownik: dwojgu: O kim? O dwojgu dzieciach. Miejscownik brzmi tak samo jak celownik. / After “o” it’s locative, which looks just like the dative.
- `lic-27` [O zwierzakach] Opowiem ci o **czworgu** kociętach. (4) ✗ czworo, czworga, czworgiem
  - celownik i miejscownik: dwojgu: O kim? O czworgu kociętach. / About four kittens: o + locative.
- `lic-28` [W podróży] Jadę na wakacje z **dwojgiem** dzieci. (2) ✗ dwoje, dwojga, dwojgu
  - narzędnik: dwojgiem: Z kim? Z dwojgiem dzieci. Zmienia się liczba, a „dzieci” zostaje w dopełniaczu. / Only the number is instrumental. It’s z dwojgiem dzieci, not dziećmi.
- `lic-29` [Na spacerze] Mama idzie do parku z **trojgiem** dzieci. (3) ✗ troje, trojga, trojgu
  - narzędnik: dwojgiem: Z kim idzie? Z trojgiem dzieci. / With three children: trojgiem, and dzieci stays genitive.
- `lic-30` [O zwierzakach] Kotka leży na kocu z **pięciorgiem** kociąt. (5) ✗ pięcioro, pięciorga, pięciorgu
  - narzędnik: dwojgiem: Z kim leży? Z pięciorgiem kociąt. / With five kittens: the -giem ending again.
- `lic-31` [Gdy czegoś szukasz] Nie mam **dwóch** kluczy. (2) ✗ dwa, dwóm, dwoma
  - dopełniacz: dwóch, pięciu: Mam dwa klucze, ale nie mam dwóch kluczy. / After “nie” the number becomes genitive too.
- `lic-32` [U lekarza] Kaszlę od **trzech** dni. (3) ✗ trzy, trzem, trzema
  - dopełniacz: dwóch, pięciu: „Od” łączy się z dopełniaczem: od trzech dni. / Od takes the genitive: trzy → trzech.
- `lic-33` [W kawiarni] Poproszę stolik dla **pięciu** osób. (5) ✗ pięć, pięcioma, pięciorgu
  - dopełniacz: dwóch, pięciu: Pięć osób, ale stolik dla pięciu osób. / Osób looks the same, but after dla the number changes.
- `lic-34` [Gdy masz gości] Gotuję obiad dla **czterech** osób. (4) ✗ cztery, czterem, czterema
  - dopełniacz: dwóch, pięciu: Cztery osoby, ale obiad dla czterech osób. / Dla takes the genitive: cztery → czterech.
- `lic-35` [O rodzinie] Pomagam **dwóm** sąsiadkom. (2) ✗ dwie, dwóch, dwiema
  - celownik: dwóm, trzem, pięciu: Pomagam komu? Dwóm sąsiadkom. / Pomagać takes the dative: dwóm. You may also see dwom.
- `lic-36` [O zwierzakach] Daję jeść **trzem** kotom. (3) ✗ trzy, trzech, trzema
  - celownik: dwóm, trzem, pięciu: Daję komu? Trzem kotom. Końcówki się rymują: trzem, kotom. / Dative numbers 2-4 end in -m, like the noun.
- `lic-37` [O pracy] Wysłałam wiadomość **pięciu** osobom. (5) ✗ pięć, pięciom, pięcioma
  - celownik: dwóm, trzem, pięciu: Komu? Pięciu osobom. Od pięciu w górę celownik ma -u, nie -om. / From 5 up, the dative is -u: pięciu, not pięciom.
- `lic-38` [Na spacerze] Idę na spacer z **dwoma** psami. (2) ✗ dwiema, dwóch, dwa
  - narzędnik: dwoma, pięcioma: Ten pies, więc „z dwoma psami”. „Dwiema” pasuje tylko do słów żeńskich. / Dwoma for masculine words. Dwiema is only for feminine ones.
- `lic-39` [O rodzinie] Mieszkam z **dwiema** siostrami. (2) ✗ dwie, dwóch, dwojgiem
  - narzędnik: dwoma, pięcioma: Z kim? Z dwiema siostrami. „Z dwoma siostrami” też jest poprawne. / Feminine: dwiema. Dwoma is also accepted.
- `lic-40` [Raport dla zespołu] Rozmawiałam z **trzema** pacjentami. (3) ✗ trzy, trzech, trzem
  - narzędnik: dwoma, pięcioma: Z kim? Z trzema pacjentami. / Together with: instrumental, ending in -ma.
- `lic-41` [W sklepie] Wracam ze sklepu z **pięcioma** torbami. (5) ✗ pięć, pięciom, pięcioro
  - narzędnik: dwoma, pięcioma: Z czym? Z pięcioma torbami. / With five bags: pięć → pięcioma.
- `lic-42` [Ze znajomymi] Rozmawiamy o **dwóch** filmach. (2) ✗ dwa, dwóm, dwoma
  - miejscownik: dwóch, pięciu: O czym? O dwóch filmach. Miejscownik brzmi tu jak dopełniacz. / The locative of 2 looks like the genitive: dwóch.
- `lic-43` [W podróży] Byłam już w **sześciu** krajach. (6) ✗ sześć, sześcioma, sześciorgu
  - miejscownik: dwóch, pięciu: Gdzie? W sześciu krajach. / After “w” for a place: locative, sześć → sześciu.
- `lic-44` [W podróży] Wysiądź po **czterech** przystankach. (4) ✗ cztery, czterem, czterema
  - miejscownik: dwóch, pięciu: Po czym? Po czterech przystankach. „Po” znaczy tu „później” i łączy się z miejscownikiem. / Get off after four stops. Po (after) takes the locative.
- `lic-45` [Przez telefon] Czekam już od **dwudziestu** minut. (20) ✗ dwadzieścia, dwudziestoma, dwudziestym
  - 11-90: dwunastu, dwudziestu: Dwadzieścia minut, ale od dwudziestu minut. / The middle changes as well: dwadzieścia → dwudziestu.
- `lic-46` [O pracy] Pracuję z **dwunastoma** osobami. (12) ✗ dwanaście, dwunastom, dwunaście
  - 11-90: dwunastu, dwudziestu: Z kim? Z dwunastoma osobami. „Dwa-” zmienia się w „dwu-”. / Instrumental -oma, and dwa- turns into dwu-.
- `lic-47` [Gdy masz gości] Przygotowałam jedzenie dla **dwudziestu pięciu** osób. (25) ✗ dwadzieścia pięciu, dwudziestu pięć, dwadzieścia pięć
  - liczby złożone: obie części: Zmieniają się obie części: dwudziestu pięciu. / Both the tens and the ones change.
- `lic-48` [W podróży] W autobusie jest miejsce dla **dwudziestu jeden** osób. (21) ✗ dwadzieścia jeden, dwudziestu jednej, dwudziestu jednego
  - 21, 31: „jeden” się nie zmienia: W liczbach takich jak 21 i 31 „jeden” nigdy się nie odmienia. Zmienia się tylko „dwadzieścia”. / At the end of 21, 31 and so on, jeden is frozen.
- `lic-49` [W podróży] Ten hotel ma miejsce dla **stu** gości. (100) ✗ sto, stoma, stem
  - setki: stu, dwustu, pięciuset: Sto osób, ale dla stu osób. / Sto becomes stu after dla.
- `lic-50` [W sklepie] Brakuje mi **dwustu** złotych. (200) ✗ dwieście, dwustoma, dwóchset
  - setki: stu, dwustu, pięciuset: Brakuje czego? Dwustu złotych. „Brakuje” łączy się z dopełniaczem. / Brakuje (to be short of) takes the genitive: dwieście → dwustu.
- `lic-51` [W sklepie] Nie mam przy sobie **pięciuset** złotych. (500) ✗ pięćset, pięciustu, pięćsetu
  - setki: stu, dwustu, pięciuset: W „pięćset” zmienia się początek: pięciuset, sześciuset. / From 500 to 900 the first half changes and -set stays.
- `lic-52` [W sklepie] Ten telewizor kosztuje dwa **tysiące** złotych. (tysiąc) ✗ tysiąc, tysięcy, tysiąca
  - tysiąc i milion: Dwa koty, dwa tysiące. „Tysiąc” zachowuje się jak rzeczownik. / Tysiąc is counted like a noun: 2-4 tysiące.
- `lic-53` [Na mieście] W tym mieście mieszka pięć **tysięcy** osób. (tysiąc) ✗ tysiące, tysiąc, tysiąców
  - tysiąc i milion: Pięć kotów, pięć tysięcy. Od pięciu jest dopełniacz. / From 5 up, tysiąc goes into the genitive plural.
- `lic-54` [Na mieście] Warszawa ma prawie dwa **miliony** mieszkańców. (milion) ✗ milionów, milion, milionami
  - tysiąc i milion: Dwa miliony, ale pięć milionów. / 2-4 miliony, 5 and up milionów.
- `lic-55` [Ze znajomymi] Przeczytałam **obie** książki. (oba) {Jedną i drugą.} ✗ oba, obaj, oboje
  - oba, obie, oboje: Dwie książki, więc „obie książki”. / Both follows two: dwie → obie.
- `lic-56` [O rodzinie] **Oboje** rodzice pracują. (oba) {Mama i tata.} ✗ Oba, Obaj, Obie
  - oba, obie, oboje: Mama i tata to kobieta i mężczyzna, więc „oboje”. / A woman and a man together: oboje, like dwoje.
- `lic-57` [W kuchni] Trzymaj miskę **obiema** rękami. (obie) ✗ obie, oboje, obaj
  - oba, obie, oboje: Czym? Obiema rękami, tak jak dwiema rękami. / What you use is instrumental: dwiema → obiema.
- `lic-58` [W sklepie] Poproszę **półtora** kilograma jabłek. (1,5) ✗ półtorej, półtorego, półtory
  - półtora czy półtorej?: Ten kilogram, więc „półtora kilograma”. / Masculine and neuter words take półtora.
- `lic-59` [U lekarza] Czekałam **półtorej** godziny. (1,5) ✗ półtora, półtory, półtorą
  - półtora czy półtorej?: Ta godzina, więc „półtorej godziny”. / Feminine words take półtorej.
- `lic-60` [Na spacerze] Na ławce siedzi **kilku** panów. (kilka) ✗ kilka, kilkoro, kilkoma
  - kilka, kilku, kilkoro: Kilka pań, ale kilku panów. Tak jak pięć pań i pięciu panów. / Kilka copies pięć: for men it’s kilku.
- `lic-61` [Na spacerze] Na placu zabaw bawi się **kilkoro** dzieci. (kilka) ✗ kilku, kilkorga, kilkoma
  - kilka, kilku, kilkoro: Pięcioro dzieci, kilkoro dzieci. / Kilka has a children’s form too: kilkoro.
- `lic-62` [W podróży] Wracam do domu **drugiego** maja. (2) ✗ drugi, druga, dwa
  - data: pierwszego, drugiego: Którego? Drugiego maja. Data jest w dopełniaczu. / On the second of May: genitive, with no word for “on”.
- `lic-63` [Gdy kogoś poznajesz] Mam urodziny **pierwszego** marca. (1) ✗ pierwszy, pierwsza, jeden
  - data: pierwszego, drugiego: Kiedy? Pierwszego marca. / Dates use “first”, not “one”, and end in -ego.
- `lic-64` [Ze znajomymi] Spotkajmy się o **piątej**. (5:00) ✗ pięć, piąta, piątą
  - godzina: o piątej: Jest piąta, ale spotykamy się o piątej. / It’s five: piąta. At five: o piątej.
- `lic-65` [O pracy] Dzisiaj pracuję do **piętnastej**. (15:00) ✗ piętnaście, piętnasta, piętnastą
  - godzina: o piątej: Do której? Do piętnastej. Chodzi o godzinę piętnastą. / Until 3 pm. The word godzina is understood, so it’s feminine.
- `lic-66` [Gdy kogoś poznajesz] Urodziłam się w tysiąc dziewięćset **dziewięćdziesiątym** roku. (90) ✗ dziewięćdziesiąt, dziewięćdziesiąty, dziewięćdziesiątego
  - rok: zmienia się końcówka: W którym roku? W dziewięćdziesiątym. „Tysiąc dziewięćset” się nie zmienia. / Only the last part of a year changes: in the ninetieth.

### Znajdź błąd

- `lic-67` [O rodzinie] ✗ Mój brat ma dwa dzieci. → dwa → **dwoje**
  - dzieci i grupy mieszane → dwoje: Dwa koty, ale dwoje dzieci. / Children take dwoje.
- `lic-68` [Ze znajomymi] ✗ Idę do kina z troje dzieci. → troje → **trojgiem**
  - narzędnik: dwojgiem: Z kim? Z trojgiem dzieci. / Together with: troje → trojgiem.
- `lic-69` [Przez telefon] ✗ Chcę zarezerwować stolik dla sześć osób. → sześć → **sześciu**
  - dopełniacz: dwóch, pięciu: Po „dla” zmienia się też liczba: dla sześciu osób. / Dla changes the number as well as the noun.
- `lic-70` [Na mieście] ✗ Stoję tu od trzydzieści minut. → trzydzieści → **trzydziestu**
  - 11-90: dwunastu, dwudziestu: Trzydzieści minut, ale od trzydziestu minut. / After od: trzydzieści → trzydziestu.
- `lic-71` [O pracy] ✗ Dzisiaj jest trzeci maja. → trzeci → **trzeciego**
  - data: pierwszego, drugiego: To trzeci dzień maja, ale mówimy: jest trzeciego maja. / Dates are genitive even after jest. This is a very common slip.
- `lic-72` [Na mieście] ✗ Dwa panowie czekają na autobus. → Dwa → **Dwaj**
  - mężczyźni: dwaj albo dwóch: Dwa psy, ale dwaj panowie. / Dwa is for things and animals. Men need dwaj.
- `lic-73` [W podróży] ✗ Jechaliśmy półtora godziny. → półtora → **półtorej**
  - półtora czy półtorej?: Półtora roku, ale półtorej godziny. / Godzina is feminine, so półtorej.

### Dlaczego tak?

- `lic-74` [O pracy] Znam dwoje lekarzy: Annę i Piotra. Dlaczego „dwoje”? **To kobieta i mężczyzna.** ✗ To dwaj mężczyźni. ✗ Wszystkie zawody liczymy „dwoje”.
  - dzieci i grupy mieszane → dwoje: Dwóch lekarzy, dwie lekarki, a razem kobieta i mężczyzna: dwoje lekarzy. / Dwoje tells you it’s a woman and a man.
- `lic-75` [Na spacerze] Pięciu chłopców gra w piłkę. Dlaczego „pięciu”, a nie „pięć”? **Liczymy samych chłopców.** ✗ Chłopców jest więcej niż pięciu. ✗ Tego wymaga słowo „gra”.
  - mężczyźni od 5: pięciu: Pięciu chłopców, ale pięć dziewczyn. Chłopcy liczą się tak jak mężczyźni. / Boys count as men here, so pięciu.

### Posortuj

- `lic-79` Dwa, dwie czy dwoje? **dwa**: koty, okna, telefony; **dwie**: kawy, siostry, książki; **dwoje**: dzieci, drzwi, kociąt
  - dwa, dwie czy dwoje?: Dwa koty, dwie kawy, dwoje dzieci. Po „dwoje” jest dopełniacz: kociąt. / Dwoje for children, baby animals and plural-only words.
- `lic-80` Dwaj czy dwóch? Spójrz na końcówkę. **dwaj**: bracia, koledzy, lekarze; **dwóch**: braci, kolegów, lekarzy
  - mężczyźni: dwaj albo dwóch: Dwaj bracia są, ale dwóch braci jest. / Dwaj + nominative, dwóch + genitive.
- `lic-81` Mówisz o dzieciach. Dokąd pasuje liczba? **dla…**: dwojga, trojga, czworga; **razem z…**: dwojgiem, trojgiem, czworgiem; **myślę o…**: dwojgu, trojgu, czworgu
  - dwoje: odmiana: Dla dwojga dzieci, razem z dwojgiem dzieci, myślę o dwojgu dzieciach. / Three endings cover the whole set: -ga, -giem, -gu.

### Ile kotów?

- `lic-76` [O zwierzakach] Kotka ma **dziesięcioro** kociąt. (10) ✗ dziesięciu, dziesięciorga
  - młode zwierzęta → dwoje: Od czterech w górę jest „-oro”: czworo, pięcioro, dziesięcioro. / After dwoje and troje, every number in the set ends in -oro.
  - Kotka ma jedno kocię.
  - Kotka ma dwoje kociąt.
  - Kotka ma troje kociąt.
  - Kotka ma czworo kociąt.
  - Kotka ma pięcioro kociąt.
  - Kotka ma sześcioro kociąt.
  - Kotka ma siedmioro kociąt.
  - Kotka ma ośmioro kociąt.
  - Kotka ma dziewięcioro kociąt.
- `lic-77` [Na spacerze] Idę na spacer z **dziesięcioma** kotami. (10) ✗ dziesięć, dziesięciom
  - narzędnik: dwoma, pięcioma: Od dwóch w górę słychać „-ma”: dwoma, trzema, dziesięcioma. / In the instrumental, listen for -ma from two up.
  - Idę na spacer z jednym kotem.
  - Idę na spacer z dwoma kotami.
  - Idę na spacer z trzema kotami.
  - Idę na spacer z czterema kotami.
  - Idę na spacer z pięcioma kotami.
  - Idę na spacer z sześcioma kotami.
  - Idę na spacer z siedmioma kotami.
  - Idę na spacer z ośmioma kotami.
  - Idę na spacer z dziewięcioma kotami.
- `lic-78` [Gdy czegoś szukasz] Szukam **dwudziestu** kotów. (20) ✗ dwadzieścia, dwudziestoma
  - 11-90: dwunastu, dwudziestu: Szukam czego? Dwudziestu kotów. Od pięciu w górę dopełniacz ma -u. / Szukać takes the genitive, and from 5 up that means -u.
  - Szukam jednego kota.
  - Szukam dwóch kotów.
  - Szukam trzech kotów.
  - Szukam czterech kotów.
  - Szukam pięciu kotów.
  - Szukam sześciu kotów.
  - Szukam siedmiu kotów.
  - Szukam ośmiu kotów.
  - Szukam dziewięciu kotów.

### Historia

- `lic-82` [O zwierzakach] **Kocięta Cyferki**: Cyferka ma **pięcioro** kociąt. Z **pięciorgiem** kociąt nigdy nie jest nudno! Dziś szuka **dwojga**, bo schowały się pod łóżkiem. Potem daje rybę wszystkim **pięciorgu** i opowiada bajkę o **dwóch** myszach.
  - pięcioro ✗ pięciorga, pięciorgu: Ma ile kociąt? Pięcioro. / Baby animals take pięcioro.
  - pięciorgiem ✗ pięcioro, pięciorgu: Z kim? Z pięciorgiem kociąt. / With them: instrumental, -giem.
  - dwojga ✗ dwoje, dwojgiem: Szuka kogo? Dwojga. „Szukać” łączy się z dopełniaczem. / Szukać takes the genitive, -ga.
  - pięciorgu ✗ pięcioro, pięciorgiem: Daje komu? Wszystkim pięciorgu. / The ones who get the fish are dative, -gu.
  - dwóch ✗ dwie, dwiema: O czym? O dwóch myszach. Myszy nie są tu młodymi zwierzętami. / Ordinary mice take the ordinary number, here locative.
  - dwoje: odmiana: Pytaj: ile? z kim? kogo? komu? o kim? Liczba odpowiada na to samo pytanie co słowo obok. / Ask the case question first, then pick the ending of the number.
- `lic-83` [Gdy masz gości] **Urodziny Tomka**: Tomek kończy **dziesięć** lat. Przyjęcie jest **trzeciego** maja o **szesnastej**. Przyjdzie **sześcioro** dzieci i **dwóch** wujków. Mama piecze tort dla **dwunastu** osób.
  - dziesięć ✗ dziesięciu, dziesięcioro: Kończy ile lat? Dziesięć. Biernik wygląda jak mianownik. / Years are things, so it’s the plain number.
  - trzeciego ✗ trzeci, trzy: Kiedy? Trzeciego maja. / Dates are genitive.
  - szesnastej ✗ szesnaście, szesnasta: O której? O szesnastej. / At four in the afternoon: o + -ej.
  - sześcioro ✗ sześciu, sześciorga: Dzieci, więc „sześcioro”. / Children take the -oro set.
  - dwóch ✗ dwaj, dwa: Dwóch wujków, ale dwaj wujkowie. / Wujków is genitive, so dwóch.
  - dwunastu ✗ dwanaście, dwunastoma: Dla ilu osób? Dla dwunastu. / Dla takes the genitive.
  - liczby w zdaniu: Najpierw sprawdź, co liczysz, a potem, jaki to przypadek. / First what you’re counting, then which case.
- `lic-84` [Na dyżurze] **Spokojny dyżur**: Na oddziale jest dziś **dwoje** lekarzy: Anna i Piotr. Mają pod opieką **pięć** pacjentek. Rano rozmawiali z **trzema** rodzinami. Pani Ewa ma gorączkę od **dwóch** dni. Obchód zaczyna się o **jedenastej**.
  - dwoje ✗ dwaj, dwie: Kobieta i mężczyzna: dwoje lekarzy. / A woman and a man: dwoje.
  - pięć ✗ pięciu, pięcioro: Pięć pacjentek, ale pięciu pacjentów. / All women, so the plain pięć.
  - trzema ✗ trzy, trzech: Z kim? Z trzema rodzinami. / With three families: instrumental.
  - dwóch ✗ dwa, dwoma: „Od” łączy się z dopełniaczem: od dwóch dni. / Od takes the genitive.
  - jedenastej ✗ jedenaście, jedenasta: O której? O jedenastej. / Clock times use “eleventh”: o jedenastej.
  - liczby w zdaniu: Szukaj wskazówek: kto to jest, a potem: z, od, o. / Look at who is being counted, then at the small words: z, od, o. Obchód = ward round.

## Slang · Slang (Ziomek, 37)

Slang to język kolegów. Słowa są luźne, ale gramatyka zostaje ta sama: nie mam kasy, gadam z ziomkiem, mówię bez ściemy.

*Slang is for friends. The words are casual, but the grammar still works the same way: nie mam kasy, z ziomkiem, bez ściemy.*

Imię: Ziomek, Ziomka, Ziomkowi, Ziomka, Ziomkiem, Ziomku, Ziomku!

| Kiedy? | Słowa | Po angielsku |
|---|---|---|
| cześć i pa | siema, siemka, elo, nara | hi, hey, yo, see ya |
| w porządku | spoko, luz, git | cool, no stress, all good |
| super | sztos, ekstra | amazing, great |
| słabo | lipa, żenada, obciach | lame, cringey, embarrassing |
| ojej | masakra, przypał | what a nightmare, an awkward mess |
| śmieszne | beka | a good laugh |
| ludzie i kasa | ziomek, kasa, hajs | mate, money, cash |
| rozumieć, myśleć | kumać, ogarniać, kminić | to get it, to handle it, to puzzle over |
| nabierać | ściema, wkręcać | a fib, to wind someone up |
| inne | spina, zajawka, wbijać, na maksa | tension, a passion, to come over, to the max |
| nowe (grudzień 2026) | essa, szponcić, brokuł, kukiriniarz | yes!, to get up to mischief, broccoli haircut, e-scooter rider |

- Siema, Ziomek!
- Ziomek ma zajawkę na ryby.
- Z Ziomkiem zawsze jest beka.

### Kiedy tego używamy?

- **Na czacie** (Texting): „Siema, wbijasz wieczorem?” Do znajomych, w luźnych wiadomościach. / Casual messages to friends.
- **Ze znajomymi** (With friends): „Spoko, ogarnę bilety.” Gdy się umawiacie i coś załatwiacie. / Making plans and sorting things out.
- **Gdy coś cię zachwyca albo złości** (When something’s great or awful): „Ten film to sztos, ale kolejka to masakra.” „Sztos” chwali, „masakra” zwykle narzeka. / Sztos praises; masakra usually complains.
- **Kiedy lepiej nie** (When not to use it): „Dzień dobry, mam pytanie.” W urzędzie, u lekarza, w pracy z szefem i do starszych, których nie znasz. / Offices, doctors, your boss, and older people you don’t know.
- **Z nastolatkami** (With teenagers): „Essa!” Najnowsze słowa brzmią dziwnie u dorosłych i szybko znikają. / The newest words sound odd from adults and fade fast.

### English guide

**Who you can use it with.** Slang works with friends, siblings and people your age. With strangers, older people, teachers, doctors and offices, use dzień dobry and pan or pani. If you’re unsure, start politely and follow the other person.

- Siema, co tam? = Hey, what’s up? (to a friend)
- Dzień dobry, mam pytanie. = Good morning, I have a question. (to anyone)

**Hello, bye, okay.** These are the safest slang words. They’ve been around for years, and people of many ages use them.

- siema, siemka, elo = hi
- nara, na razie = bye, see you
- spoko, luz, git = okay, no worries, fine

**Good and bad.** Many of these are said on their own after ale, which means “what a…” or “how…”.

- Ale sztos! = That’s brilliant!
- Ale lipa. = What a let-down.
- Masakra! = What a nightmare!
- Ale przypał. = How embarrassing. / We’re in trouble.

**Everyday verbs.** These behave like normal verbs. After “nie”, the thing you don’t understand goes in the genitive.

- Nie ogarniam tego. = I don’t get this.
- Kumasz? = Do you get it?
- Wbijaj do mnie! = Come over to mine!
- Nie wkręcaj mnie. = Don’t mess with me.

**Slang still follows the grammar.** Slang nouns change case like any other word. Getting the ending right is what makes you sound natural.

- Nie mam kasy. = I have no money. (genitive)
- bez spiny = no stress (genitive)
- Idę z ziomkiem. = I’m going with a mate. (instrumental)

**The newest words.** Words like szponcić (to be up to something), essa (a cry of triumph) and brokuł (a haircut) belong mostly to teenagers and may fade fast. It’s good to recognise them, but you don’t need to use them.

- Co ty szponcisz? = What are you up to?
- Essa! = Yes! Nailed it!


### Wybierz formę

- `sla-01` [Ze znajomymi] „Siema!” znaczy: **Cześć!** ✗ Dziękuję!, Przepraszam!, Smacznego!
  - powitania: „Siema” to skrót od „jak się masz”. Mówimy tak do kolegów, nie do nauczycielki. / Hi! Short for “jak się masz”. For friends only.
- `sla-02` [Na czacie] „Spoko” znaczy: **W porządku, nie ma sprawy.** ✗ Jestem na ciebie zły., Musisz się pospieszyć., Nie mam ochoty.
  - zgoda: „Spoko” pochodzi od „spokojnie”. Mówią tak ludzie w różnym wieku. / Cool, no problem. Used by most ages.
- `sla-03` [Przez telefon] „Dobra, muszę lecieć. Nara!” Co znaczy „nara”? **Na razie, do zobaczenia.** ✗ Na zdrowie., Na pomoc., Na pewno.
  - pożegnania: „Nara” to skrót od „na razie”. Bywa oschłe, gdy ktoś jest zły. / See ya. It can sound curt if someone’s annoyed.
- `sla-04` [Ze znajomymi] „To jakaś ściema” znaczy: **To nieprawda, ktoś kłamie.** ✗ Tu jest za ciemno., To świetny pomysł., To bardzo drogie.
  - nabieranie: „Ściema” to kłamstwo albo oszustwo. „Ściemniać” to zmyślać. / A fib or a scam. Ściemniać = to make things up.
- `sla-05` [Ze znajomymi] „Hajs” to: **pieniądze** ✗ hałas, jedzenie, dom
  - pieniądze: „Hajs” i „kasa” to pieniądze. „Kasa” jest bardziej neutralna. / Cash. Kasa is milder and more common.
- `sla-06` [Ze znajomymi] „Ale przypał!” Co się stało? **Wpadka, która przyniesie kłopoty.** ✗ Wielki upał., Wygrana na loterii., Nagła burza.
  - wpadki: „Przypał” to wstydliwa albo kłopotliwa sytuacja, na przykład gdy ktoś cię przyłapie. / Getting caught or an awkward mess.
- `sla-07` [Gdy kogoś poznajesz] „Mam zajawkę na szachy” znaczy: **Szachy to teraz moja pasja.** ✗ Szachy mnie nudzą., Zgubiłem szachy., Boję się grać w szachy.
  - zainteresowania: „Zajawka” to świeży zapał do czegoś. Łączy się z „na” i biernikiem. / To be really into something: zajawka na + accusative.
- `sla-08` [Na czacie] „Ale beka!” znaczy: **Ale śmieszne!** ✗ Ale nudno!, Ale drogo!, Ale zimno!
  - śmiech: „Beka” to coś bardzo śmiesznego. „Mieć z kogoś bekę” to się z niego śmiać. / What a laugh! Mieć bekę z kogoś = to laugh at someone.
- `sla-09` [Ze znajomymi] „Kminię, jak to zrobić” znaczy: **Zastanawiam się, jak to zrobić.** ✗ Wiem, jak to zrobić., Zapomniałem, jak to zrobić., Nie chcę tego robić.
  - myślenie: „Kminić” to intensywnie myśleć nad czymś. / To puzzle over something.
- `sla-10` [Ze znajomymi] „Ale lipa!” znaczy: **Ale słabo!** ✗ Ale ładnie!, Ale szybko!, Ale dużo!
  - narzekanie: Lipa to drzewo, ale w slangu coś słabego albo fałszywego. / What a letdown! Literally a linden tree.
- `sla-11` [Ze znajomymi] „Nie wkręcaj mnie!” znaczy: **Nie nabieraj mnie!** ✗ Nie budź mnie!, Nie dzwoń do mnie!, Nie czekaj na mnie!
  - nabieranie: „Wkręcać kogoś” to wmawiać mu dla żartu coś nieprawdziwego. / Stop winding me up!
- `sla-12` [Na mieście] „Kukiriniarz” to żartobliwie ktoś, kto: **jeździ hulajnogą elektryczną** ✗ gotuje w szkole, uwielbia kukurydzę, hoduje kury
  - nowe słowa: Młodzieżowe Słowo Roku 2026. Zwykle trochę złośliwe wobec tych, którzy jeżdżą bez uwagi. / An e-scooter rider. PWN’s youth word of 2026, and a bit teasing.
- `sla-13` [Na mieście] „Połowa klasy ma brokuła na głowie.” O co chodzi? **O fryzurę: krótkie boki i bujna góra.** ✗ O zieloną czapkę., O zdrowe śniadanie., O zabawę w kuchni.
  - nowe słowa: „Brokuł” to modna fryzura nastolatków. Mówi się o niej z uśmiechem. / The curly-on-top “broccoli” haircut.
- `sla-14` [Ze znajomymi] „Co ty znowu szponcisz?” znaczy: **Co ty znowu kombinujesz?** ✗ Co ty znowu jesz?, Co ty znowu czytasz?, Co ty znowu kupujesz?
  - nowe słowa: „Szponcić” to robić ryzykowne albo głupie rzeczy dla zabawy. Słowo Roku 2025. / To get up to mischief. PWN’s youth word of 2025.
- `sla-15` [Ze znajomymi] Ktoś wygrał mecz i krzyczy „Essa!”. Co czuje? **Radość: poszło świetnie.** ✗ Złość na sędziego., Strach przed rewanżem., Żal, że to koniec.
  - nowe słowa: „Essa” to okrzyk radości, gdy coś się udało. Mówią tak głównie młodzi. / A cheer when something went well. Mostly young people.
- `sla-16` [Na czacie] Kolega przegrał w grę, a ktoś pisze: „Płakał”. O co chodzi? **Naśmiewa się z przegranego.** ✗ Pyta, czy pada deszcz., Szczerze mu współczuje., Chce skończyć grę.
  - nowe słowa: To złośliwy komentarz o kimś, kto przegrał. Tylko między dobrymi kolegami. / A mocking comment about the loser. Close friends only.
- `sla-17` [Na mieście] Ten koncert był genialny. Po prostu **sztos**! ✗ lipa, żenada, przypał
  - chwalenie: „Sztos” to coś wspaniałego. Pozostałe słowa narzekają. / Amazing! The other three are complaints.
- `sla-18` [Ze znajomymi] Możesz powtórzyć? Nie **ogarniam** tej instrukcji. ✗ wbijam, szponcę, wkręcam
  - rozumienie: „Ogarniać” to rozumieć coś albo radzić sobie z czymś. / To get it, or to have things under control.
- `sla-19` [Na czacie] „Spóźnię się pięć minut.” „**Spoko**, poczekam.” ✗ Nara, Żenada, Elo
  - zgoda: „Spoko” mówi, że nie ma problemu. „Nara” i „elo” to powitania lub pożegnania. / No problem. The others don’t mean it’s fine.
- `sla-20` [Na czacie] **Wbijaj** do mnie wieczorem, zamówimy pizzę. ✗ Kminij, Wkręcaj, Ściemniaj
  - zapraszanie: „Wbijać do kogoś” to przyjść do niego, zwykle bez wielkich planów. / Come over to mine! Wbijać do + genitive.
- `sla-21` [Ze znajomymi] Wyluzuj, bez **spiny**! (spina) ✗ spinę, spina, spiną
  - slang + dopełniacz: „Spina” to napięcie albo kłótnia. Po „bez” jest dopełniacz: bez spiny. / Relax, no stress! Bez takes the genitive.
- `sla-22` [Ze znajomymi] Nie mam **kasy** na bilet. (kasa) ✗ kasę, kasa, kasą
  - slang + dopełniacz: Mam kasę, ale nie mam kasy. Slang też słucha „nie”. / Slang follows the same rule: negation takes the genitive.
- `sla-23` [Ze znajomymi] Mówię ci to serio, bez **ściemy**. (ściema) ✗ ściemę, ściema, ściemą
  - slang + dopełniacz: „Bez ściemy” znaczy „naprawdę”. „Bez” łączy się z dopełniaczem. / No kidding. Bez takes the genitive.
- `sla-24` [Na spacerze] Idę na rower z **ziomkiem**. (ziomek) ✗ ziomkem, ziomka, ziomek
  - slang + narzędnik: Z kim? Z ziomkiem. „Ziomek” to dobry kolega. / Ziomek = mate. After k the ending is -iem.
- `sla-25` [Oficjalnie] Wchodzisz do urzędu. Mówisz: **Dzień dobry!** ✗ Siema!, Elo!, Siemka!
  - kiedy nie używać: Do obcych dorosłych mówimy „dzień dobry”. „Siema” brzmiałoby niegrzecznie. / With adults you don’t know, slang sounds rude.
- `sla-26` [Ze znajomymi] Zupełnie nie **ogarniam** tej gry. (ogarniać, ja) ✗ ogarnię, ogarniem, ogarnia
  - slang: czasowniki: Ja ogarniam, ty ogarniasz, on ogarnia. Zwykła odmiana. / Regular verb: ogarniam, ogarniasz, ogarnia.
- `sla-27` [Na czacie] Nie **kumam** tego żartu. (kumać, ja) ✗ kumię, kumem, kuma
  - slang: czasowniki: „Kumać” to rozumieć: kumam, kumasz, kuma. / Kumać = to get it: kumam, kumasz, kuma.
- `sla-28` [Ze znajomymi] Zostało mi mało **hajsu**. (hajs) ✗ hajs, hajsa, hajsem
  - slang + dopełniacz: Po „mało” jest dopełniacz: mało hajsu. / Mało is an amount, so it takes the genitive.
- `sla-29` [Ze znajomymi] Bawiliśmy się na **maksa**! (maks) ✗ maksu, maksem, maksy
  - stałe zwroty: „Na maksa” znaczy „bardzo, najmocniej, jak się da”. / To the max. A fixed phrase.

### Znajdź błąd

- `sla-30` [Na czacie] ✗ Nie mam kasę na kino. → kasę → **kasy**
  - slang + dopełniacz: Po „nie mam” jest dopełniacz, także w slangu: kasy. / Still the genitive after “nie”.
- `sla-31` [Ze znajomymi] ✗ Gadam z ziomkem przez telefon. → ziomkem → **ziomkiem**
  - slang + narzędnik: Po „k” piszemy -iem: ziomkiem. „Gadać” to luźno rozmawiać. / After k it’s -iem. Gadać = to chat.
- `sla-32` [Oficjalnie] ✗ Siema, panie doktorze, mam pytanie o wyniki badań. → Siema → **Dzień dobry**
  - kiedy nie używać: „Panie doktorze” jest oficjalne, więc zaczynamy od „dzień dobry”. / Mixing slang with a formal title sounds rude or silly.
- `sla-33` [Na czacie] ✗ Wbijaj do mnie z Łatkę! → Łatkę → **Łatką**
  - slang + narzędnik: Z kim? Z Łatką. / With whom? Instrumental, slang or not.

### Posortuj

- `sla-34` Co powiesz ziomkowi, a co w urzędzie? **do kolegi**: siema, hajs, kumać, nara; **w urzędzie**: dzień dobry, pieniądze, rozumieć, do widzenia
  - slang czy oficjalnie?: Pary: siema i dzień dobry, hajs i pieniądze, kumać i rozumieć, nara i do widzenia. / Each slang word has a polite twin.
- `sla-35` Chwalisz czy narzekasz? **super!**: sztos, ekstra, git; **słabo!**: lipa, żenada, obciach
  - chwalenie i narzekanie: Żenada i obciach mówią, że ci wstyd. Lipa to zwykłe rozczarowanie. / Żenada and obciach are about embarrassment; lipa is a letdown.

### Historia

- `sla-36` [Na czacie] **Czat: piątek wieczór**: Łatka: **Siema**, Ziomek! Co robisz wieczorem? Ziomek: Nic. Nie mam **kasy** na kino. Łatka: **Spoko**, wbijaj do mnie. Mam świeżą rybę. Ziomek: Rybę? **Sztos**! Będę o szóstej. Łatka: To do szóstej. **Nara**!
  - Siema ✗ Lipa, Żenada: Rozmowę zaczynamy od powitania. / Start with a greeting.
  - kasy ✗ kasę, kasa: Po „nie mam” jest dopełniacz. / Genitive after “nie mam”.
  - Spoko ✗ Obciach, Przypał: „Spoko” uspokaja: nic nie szkodzi. / No worries.
  - Sztos ✗ Lipa, Żenada: Ziomek kocha ryby, więc jest zachwycony. / He loves fish, so he’s delighted.
  - Nara ✗ Beka, Ściema: Na koniec się żegnamy. / Finish with a goodbye.
  - slang na czacie: Tak naprawdę piszą do siebie znajomi: krótko i na luzie. / This is how friends really text: short and relaxed.
- `sla-37` [W kuchni] **Przypał w kuchni**: Ziomek chciał zrobić kolację, ale zupełnie nie **ogarniał** piekarnika. Ryba się spaliła. Ale **przypał**! Do drzwi zapukała starsza sąsiadka. „**Dzień dobry**, wszystko w porządku”, powiedział grzecznie Ziomek. Potem napisał do Łatki: „Ryba spalona. Zamawiamy pizzę, bez **spiny**.”
  - ogarniał ✗ wbijał, wkręcał: Nie ogarniał, czyli nie radził sobie. / He couldn’t handle it.
  - przypał ✗ sztos, zajawka: Spalona ryba i dym to przypał. / Burnt fish and smoke: an awkward mess.
  - Dzień dobry ✗ Siema, Elo: Do starszej sąsiadki mówimy oficjalnie. / Be formal with an older neighbour.
  - spiny ✗ spinę, spina: „Bez” łączy się z dopełniaczem: bez spiny. / Bez takes the genitive.
  - slang i grzeczność: Ziomek zmienia język zależnie od tego, z kim rozmawia. / He switches style depending on who he’s talking to.

## Delikatesy · At the deli (Pączek, 40)

Jedna rzecz po „poproszę” stoi w bierniku: kiełbasę. Po wadze, opakowaniu i liczbach od pięciu w górę jest dopełniacz: pół kilo kiełbasy, pięć kiełbas. „Deka” to 10 gramów i nigdy się nie zmienia.

*One thing after “poproszę” is accusative. After a weight, a container, or any number from 5 up, use the genitive. A “deka” is 10 grams, so 20 deka = 200 g.*

Imię: Pączek, Pączka, Pączkowi, Pączka, Pączkiem, Pączku, Pączku!

| 1 | 2, 3, 4 | 5 i więcej |
|---|---|---|
| jedną kiełbasę | dwie kiełbasy | pięć kiełbas |
| jedną bułkę | dwie bułki | pięć bułek |
| jedną parówkę | dwie parówki | pięć parówek |
| jeden kabanos | dwa kabanosy | pięć kabanosów |
| jedno jajko | dwa jajka | pięć jajek |

- Pączek prosi o dwadzieścia deka szynki.
- Pączek zjadł pięć kabanosów.
- To jest kiełbasa dla Pączka.

### Kiedy tego używamy?

- **Na wagę** (By weight): „Poproszę dwadzieścia deka szynki, w plasterkach.” Wędliny i ser zwykle zamawia się na „deka”. / Cold cuts and cheese are usually ordered in deka: 20 deka = 200 g.
- **Na sztuki** (By the piece): „Poproszę dwie kiełbasy i sześć kabanosów.” Liczba decyduje o końcówce. / The number decides the ending.
- **Gdy sprzedawca pyta** (When they ask you something): „To wszystko, dziękuję.” „Co podać?” to pytanie o zamówienie, a „coś jeszcze?” o resztę zakupów. / Co podać? = What can I get you? Coś jeszcze? = Anything else?
- **Gdy chcesz coś sprawdzić** (Checking before you buy): „Czy ta kiełbasa jest świeża? Mogę spróbować?” Można też poprosić „cienko” albo „grubo” pokrojone. / You can also ask for it sliced thin (cienko) or thick (grubo).
- **Przy kasie** (Paying): „Ile płacę? Zapłacę kartą.” Płacisz czym? Kartą albo gotówką, bez „z”. / By card or cash: just the ending, no “z”.

### English guide

**How to order.** Start with poproszę (“I’d like”). Then you either name the thing, or give an amount and then the thing. That choice decides the ending.

- Poproszę kiełbasę. = A sausage, please. (accusative)
- Poproszę pół kilo kiełbasy. = Half a kilo of sausage, please. (genitive)

**By weight.** Cold cuts and cheese are ordered in deka. One deka is 10 grams, so 10 deka is 100 g, a bit under a quarter of a pound. The word deka never changes, and the food goes in the genitive.

- 20 deka szynki = 200 g of ham
- 15 deka boczku = 150 g of bacon
- kilogram kapusty kiszonej = a kilo of sauerkraut

**By the piece.** One takes the accusative. 2, 3 and 4 take the ordinary plural. From 5 up you need the genitive plural. For “two”, use dwie with feminine words and dwa with the rest.

- jedną kiełbasę, dwie kiełbasy, pięć kiełbas = one, two, five sausages
- dwa kabanosy, dziesięć kabanosów = two, ten kabanosy (thin dried sausages)
- dwa jajka, dziesięć jajek = two, ten eggs

**By the container.** What’s inside goes in the genitive, just like “a jar of”.

- słoik ogórków = a jar of pickles
- kostka masła = a block of butter
- bochenek chleba = a loaf of bread

**What they’ll ask you.** The same few questions come up every time, often quickly. If you recognise them, you know what to answer.

- Co podać? = What can I get you?
- W kawałku czy w plasterkach? = In one piece or sliced?
- Coś jeszcze? = Anything else?

**Useful replies.** Paying uses the instrumental with no preposition: kartą, gotówką.

- Cienko pokrojoną, proszę. = Thinly sliced, please. (for szynka or kiełbasa)
- To wszystko, dziękuję. = That’s everything, thanks.
- Czy ta kiełbasa jest świeża? = Is this sausage fresh?
- Zapłacę kartą. = I’ll pay by card.


### Wybierz formę

- `del-01` [Przy ladzie] Poproszę dwadzieścia deka **szynki**. (szynka) ✗ szynkę, szynka, szynką
  - waga → dopełniacz: Dwadzieścia deka czego? Szynki. Po wadze jest dopełniacz. / 200 g of ham. Weights take the genitive.
- `del-02` [Przy ladzie] Poproszę pół kilo **kiełbasy**. (kiełbasa) ✗ kiełbasę, kiełbasa, kiełbasą
  - waga → dopełniacz: Poproszę kiełbasę, ale pół kilo kiełbasy. / Half a kilo of what? Genitive.
- `del-03` [Przy ladzie] Poproszę **dwie** kiełbasy. (2) ✗ dwa, dwoje, dwóch
  - dwa czy dwie?: Ta kiełbasa, więc „dwie”. „Dwa” pasuje do słów męskich i nijakich. / Feminine words take dwie.
- `del-04` [Przy ladzie] Poproszę **dwa** kabanosy. (2) ✗ dwie, dwoje, dwóch
  - dwa czy dwie?: Ten kabanos, więc „dwa”. Kabanosy to cienkie, suszone kiełbaski. / Masculine words take dwa. Kabanosy are thin dried sausages.
- `del-05` [Przy ladzie] Poproszę pięć **kiełbas**. (kiełbasa) ✗ kiełbasy, kiełbasów, kiełbasę
  - 5 i więcej → dopełniacz: Cztery kiełbasy, ale pięć kiełbas. Końcówka znika. / From 5 up, feminine words just drop the -a.
- `del-06` [Przy ladzie] Poproszę dziesięć **kabanosów**. (kabanos) ✗ kabanosy, kabanos, kabanosami
  - 5 i więcej → dopełniacz: Dwa kabanosy, ale dziesięć kabanosów. / Masculine words take -ów from 5 up.
- `del-07` [Przy ladzie] Poproszę dziesięć plasterków **sera**. (ser) ✗ ser, seru, serem
  - ilość → dopełniacz: Plasterków czego? Sera. Plasterek to cienki kawałek. / Plasterek = a slice. Slices of what? Genitive.
- `del-08` [Przy ladzie] Poproszę **dziesięć** jajek. ✗ dwa, trzy, cztery
  - 5 i więcej → dopełniacz: „Jajek” pasuje tylko do pięciu i więcej. Mówimy: dwa, trzy, cztery jajka. / 2-4 take jajka, so only 10 works with jajek.
- `del-09` [Przy ladzie] Ten ser poproszę w **plasterkach**. (plasterki) ✗ plasterki, plasterków, plasterkami
  - w + miejscownik: W czym? W plasterkach. Można też poprosić „w kawałku”. / Sliced = w plasterkach. In one piece = w kawałku.
- `del-10` [Przy ladzie] Sprzedawczyni pyta: „Co podać?”. O co pyta? **Co chcesz kupić.** ✗ Kto był ostatni., Ile masz pieniędzy., Czy masz torbę.
  - pytania w sklepie: „Co podać?” znaczy „co dla pani, co dla pana?”. Teraz twoja kolej. / What can I get you? It’s your turn to order.
- `del-11` [Przy ladzie] Dwadzieścia deka to **200 gramów**. ✗ 20 gramów, 2 gramy, 2 kilogramy
  - waga: Jedno deka to 10 gramów, więc dwadzieścia deka to 200 gramów. / 1 deka = 10 g, so 20 deka is a bit under half a pound.
- `del-12` [Przy ladzie] „Coś jeszcze?” „Nie, dziękuję, **to wszystko**.” ✗ smacznego, nie ma za co, na zdrowie
  - pytania w sklepie: Tak kończysz zamówienie: „to wszystko”. / That’s everything. The standard way to finish an order.
- `del-13` [Przy ladzie] Czy może pani cienko **pokroić** tę szynkę? ✗ pokroi, pokroiła, pokrojona
  - móc + bezokolicznik: Po „może” jest forma podstawowa: pokroić. „Cienko” to przeciwieństwo „grubo”. / Could you slice it thin? After może use the infinitive.
- `del-14` [W sklepie] Poproszę kostkę **masła**. (masło) ✗ masło, masłem, masłu
  - opakowanie → dopełniacz: Kostkę czego? Masła. Tak samo: kostka twarogu. / A block of butter. Containers take the genitive.
- `del-15` [W sklepie] Poproszę słoik **ogórków**. (ogórki) ✗ ogórki, ogórek, ogórkami
  - opakowanie → dopełniacz: Słoik czego? Ogórków, na przykład kiszonych. / A jar of pickles. Kiszone = fermented in brine.
- `del-16` [W sklepie] Zapłacę **kartą**. (karta) ✗ z kartą, kartę, karta
  - czym? narzędnik bez „z”: Czym zapłacisz? Kartą albo gotówką. Bez „z”. / By card. No preposition needed.
- `del-17` [W sklepie] Poproszę bochenek **chleba**. (chleb) ✗ chleb, chlebu, chlebem
  - ilość → dopełniacz: Bochenek czego? Chleba. Bochenek to cały chleb. / Bochenek = a loaf. A loaf of what? Genitive.
- `del-18` [W sklepie] Poproszę trzy **bułki**. (bułka) ✗ bułek, bułkę, bułka
  - 2, 3, 4 → liczba mnoga: Trzy bułki, ale pięć bułek. / 2-4 take the ordinary plural. Bułka = a bread roll.
- `del-19` [Przy ladzie] Poproszę piętnaście deka **boczku**. (boczek) ✗ boczek, boczka, boczeku
  - waga → dopełniacz: „Boczek” dostaje -u: boczku. Tak jak cukru. / Boczek = bacon. It takes -u.
- `del-20` [W sklepie] Poproszę pięć świeżych **bułek**. (bułka) ✗ bułki, bułków, bułk
  - 5 i więcej → dopełniacz: Pojawia się „e”, żeby łatwiej było wymówić: bułek, parówek. / An e slips in to make it easier to say: bułka → bułek.
- `del-21` [Przy ladzie] Poproszę jeszcze pół kilo **twarogu**. (twaróg) ✗ twaróg, twarógu, twarogiem
  - waga → dopełniacz: Twaróg → twarogu. „Ó” zmienia się w „o”. / Twaróg = farmer’s cheese. The ó becomes o.
- `del-22` [Przy ladzie] Poproszę sześć **kabanosów**. (kabanos) ✗ kabanosy, kabanosuw, kabanosa
  - 5 i więcej → dopełniacz: Sześć kabanosów. Końcówkę -ów piszemy zawsze przez „ó”. / The ending -ów is always spelled with ó.
- `del-23` [Przy ladzie] Poproszę dwie **kiełbasy**. (kiełbasa) ✗ kiełbas, kiełbasa, kiełbasę
  - 2, 3, 4 → liczba mnoga: Dwie, trzy, cztery kiełbasy. / The ordinary plural for 2, 3 and 4.
- `del-24` [Przy ladzie] Poproszę też jedną **kaszankę**. (kaszanka) ✗ kaszanką, kaszanka, kaszanki
  - poproszę + biernik: Jedna rzecz po „poproszę” stoi w bierniku: kaszankę. / Kaszanka = blood sausage with buckwheat. One item: accusative.
- `del-25` [Przy ladzie] Poproszę kilogram **kapusty** kiszonej. (kapusta) ✗ kapustę, kapuście, kapusta
  - waga → dopełniacz: Kilogram czego? Kapusty kiszonej. Oba słowa są w dopełniaczu. / A kilo of sauerkraut. Both words are genitive.

### Znajdź błąd

- `del-26` [Przy ladzie] ✗ Poproszę pół kilo szynkę. → szynkę → **szynki**
  - waga → dopełniacz: Poproszę szynkę, ale pół kilo szynki. / Once there’s a weight, switch to the genitive.
- `del-27` [Przy ladzie] ✗ Poproszę pięć kiełbasy. → kiełbasy → **kiełbas**
  - 5 i więcej → dopełniacz: Od pięciu w górę: kiełbas. / From 5 up: kiełbas.
- `del-28` [Przy ladzie] ✗ Poproszę dwa parówki. → dwa → **dwie**
  - dwa czy dwie?: Ta parówka, więc „dwie parówki”. / Parówka (a frankfurter) is feminine, so dwie.
- `del-29` [Przy ladzie] ✗ Poproszę osiem kabanosy. → kabanosy → **kabanosów**
  - 5 i więcej → dopełniacz: Cztery kabanosy, ale osiem kabanosów. / From 5 up: kabanosów.
- `del-30` [Przy ladzie] ✗ Czy jest świeża kaszankę? → kaszankę → **kaszanka**
  - jest + mianownik: Jest kto? co? Kaszanka. Ale: nie ma kaszanki. / After jest use the basic form; after nie ma, kaszanki.
- `del-31` [W sklepie] ✗ Poproszę duży słoik ogórki. → ogórki → **ogórków**
  - opakowanie → dopełniacz: Słoik czego? Ogórków. / A jar of what? Genitive.

### Dlaczego tak?

- `del-32` [Przy ladzie] Poproszę dwadzieścia deka szynki. Dlaczego „szynki”, a nie „szynkę”? **Podajesz wagę, a po niej jest dopełniacz.** ✗ „Szynki” to liczba mnoga. ✗ Po „poproszę” zawsze jest dopełniacz.
  - waga → dopełniacz: Poproszę szynkę. Poproszę dwadzieścia deka szynki. / The weight changes the case, not poproszę.
- `del-33` [Przy ladzie] Poproszę cztery kiełbasy i pięć kabanosów. Dlaczego „kiełbasy”, ale „kabanosów”? **Decyduje liczba: od pięciu jest dopełniacz.** ✗ Męskie słowa zawsze mają -ów. ✗ Kabanosów nie da się policzyć.
  - 5 i więcej → dopełniacz: Odwróć liczby, a zmienią się słowa: pięć kiełbas i cztery kabanosy. / Swap the numbers and the endings swap: pięć kiełbas, cztery kabanosy.

### Posortuj

- `del-37` [Przy ladzie] Zamawiasz po 2 sztuki. Dwa czy dwie? **dwa**: kabanosy, jajka, pierogi; **dwie**: kiełbasy, bułki, parówki
  - dwa czy dwie?: Dwie dla słów żeńskich, dwa dla męskich i nijakich. / Dwie for feminine words, dwa for everything else here.
- `del-38` [W sklepie] W czym to kupisz? **kostka**: masła, twarogu; **słoik**: ogórków, dżemu; **butelka**: wody, oleju
  - opakowanie → dopełniacz: Wszystkie te słowa są już w dopełniaczu: kostka masła, słoik dżemu, butelka oleju. / Notice that every word here is already in the genitive.

### Ile kotów?

- `del-34` [Przy ladzie] Poproszę 12 **kiełbas**. (kiełbasa) ✗ kiełbasy, kiełbasę
  - 12, 13, 14 → jak 5: 12 działa jak 5: dwanaście kiełbas, choć dwie kiełbasy. / 12-14 work like 5, not like 2-4.
  - Poproszę jedną kiełbasę.
  - Poproszę dwie kiełbasy.
  - Poproszę trzy kiełbasy.
  - Poproszę cztery kiełbasy.
  - Poproszę pięć kiełbas.
  - Poproszę sześć kiełbas.
  - Poproszę siedem kiełbas.
  - Poproszę osiem kiełbas.
  - Poproszę dziewięć kiełbas.
- `del-35` [Przy ladzie] W paczce są 24 **kabanosy**. (kabanos) ✗ kabanosów, kabanos
  - 22, 23, 24 → jak 2: 24 kończy się na 4, więc kabanosy, tak jak cztery kabanosy. / 24 ends in 4, so it works like 4.
  - W paczce jest jeden kabanos.
  - W paczce są dwa kabanosy.
  - W paczce są trzy kabanosy.
  - W paczce są cztery kabanosy.
  - W paczce jest pięć kabanosów.
  - W paczce jest sześć kabanosów.
  - W paczce jest siedem kabanosów.
  - W paczce jest osiem kabanosów.
  - W paczce jest dziewięć kabanosów.
- `del-36` [Przy ladzie] Poproszę 15 **pierogów**. (pieróg) ✗ pierogi, pieróg
  - 5 i więcej → dopełniacz: Piętnaście pierogów. Uwaga: „pieróg” ma „ó”, a „pierogi” i „pierogów” mają w środku „o”. / One pieróg has ó; pierogi and pierogów have o in the middle.
  - Na talerzu jest jeden pieróg.
  - Na talerzu są dwa pierogi.
  - Na talerzu są trzy pierogi.
  - Na talerzu są cztery pierogi.
  - Na talerzu jest pięć pierogów.
  - Na talerzu jest sześć pierogów.
  - Na talerzu jest siedem pierogów.
  - Na talerzu jest osiem pierogów.
  - Na talerzu jest dziewięć pierogów.

### Historia

- `del-39` [Przy ladzie] **Pączek przy ladzie**: Sprzedawczyni: Dzień dobry, co podać? Pączek: Poproszę dwadzieścia deka **szynki**. Sprzedawczyni: W kawałku czy w **plasterkach**? Pączek: Cienko pokrojoną. I jeszcze dziesięć **kabanosów**. Sprzedawczyni: Coś jeszcze? Pączek: Trzy białe **kiełbasy** i to **wszystko**.
  - szynki ✗ szynkę, szynka: Po wadze jest dopełniacz. / Weights take the genitive.
  - plasterkach ✗ plasterki, plasterków: W czym? W plasterkach. / Sliced: w plasterkach.
  - kabanosów ✗ kabanosy, kabanos: Od pięciu w górę: kabanosów. / From 5 up: kabanosów.
  - kiełbasy ✗ kiełbas, kiełbasę: Trzy kiełbasy. / 2-4 take the ordinary plural.
  - wszystko ✗ wszystkiego, wszystkim: „To wszystko” kończy zamówienie. / That’s everything.
  - zamawianie: Tę rozmowę możesz powtórzyć w każdym polskim sklepie. / You can use this conversation in any Polish deli.
- `del-40` [Gdy masz gości] **Przyjęcie Pączka**: Pączek robi przyjęcie, więc ma długą listę. Kupuje pół kilo **sera**, słoik **ogórków** i dwa bochenki **chleba**. Chce też osiem **parówek**, ale zostały tylko **cztery**. Płaci **gotówką** i wraca do domu.
  - sera ✗ ser, seru: Pół kilo czego? Sera. / Half a kilo of what?
  - ogórków ✗ ogórki, ogórkami: Słoik czego? Ogórków. / A jar of what?
  - chleba ✗ chleb, chlebu: Bochenki czego? Chleba. / Loaves of what?
  - parówek ✗ parówki, parówków: Osiem parówek: od pięciu jest dopełniacz. / From 5 up: parówek.
  - cztery ✗ pięć, sześć: Zostały cztery, ale zostało pięć. / The plural “zostały” only fits 2-4.
  - gotówką ✗ z gotówką, gotówkę: Czym płaci? Gotówką. / In cash, without “z”.
  - ilości: Waga, opakowanie i duże liczby: wszędzie dopełniacz. / Weights, containers and bigger numbers all take the genitive.

## Miesiące i pory roku · Months and seasons (Majka, 89)

Kiedy? Miesiąc: „w” i miejscownik, na przykład „w maju”. Pora roku: sama końcówka, na przykład „latem”. Po „od” i „do” oraz w dacie jest dopełniacz: od maja, pierwszego maja.

*For “in May”, use w and the locative: w maju. For “in summer”, the ending alone is enough: latem. After od (since) and do (until), and in dates, use the genitive: od maja, pierwszego maja. The numbers in the table match the months, so 1 is January.*

Imię: Majka, Majki, Majce, Majkę, Majką, Majce, Majko!

| Co? | Kiedy? | Od kiedy? |
|---|---|---|
| 1. styczeń | w styczniu | od stycznia |
| 2. luty | w lutym | od lutego |
| 3. marzec | w marcu | od marca |
| 4. kwiecień | w kwietniu | od kwietnia |
| 5. maj | w maju | od maja |
| 6. czerwiec | w czerwcu | od czerwca |
| 7. lipiec | w lipcu | od lipca |
| 8. sierpień | w sierpniu | od sierpnia |
| 9. wrzesień | we wrześniu | od września |
| 10. październik | w październiku | od października |
| 11. listopad | w listopadzie | od listopada |
| 12. grudzień | w grudniu | od grudnia |
| wiosna | wiosną | od wiosny |
| lato | latem | od lata |
| jesień | jesienią | od jesieni |
| zima | zimą | od zimy |

- Majka ma urodziny w maju.
- Od maja do września śpi na balkonie.
- Zimą nie wychodzi spod koca.

### Kiedy tego używamy?

- **Gdy mówisz o urodzinach** (Talking about birthdays): „Mam urodziny w lipcu, dziesiątego lipca.” Miesiąc: w lipcu. Dokładny dzień: dziesiątego lipca. / In July: w lipcu. On an exact day: lipca, with no word for “on”.
- **Gdy planujesz podróż** (Planning a trip): „Lecimy do Polski w czerwcu i zostajemy do sierpnia.” „W” łączy się tu z miejscownikiem, a „do” z dopełniaczem. / In June, until August: two small words, two different endings.
- **Gdy rozmawiasz o pogodzie** (Chatting about the weather): „Zimą jest zimno, ale latem nie ma czym oddychać!” Pora roku nie potrzebuje „w”: zimą, latem. / Seasons don’t need a word for “in”. Nie ma czym oddychać = it’s stifling.
- **W gabinecie** (In the exam room): „Od kiedy pana boli? Od marca czy od kwietnia?” Po „od” jest dopełniacz: od marca, od kwietnia. / Asking when a symptom began: od and the genitive.
- **Gdy umawiasz wizytę** (Booking an appointment): „Czy jest wolny termin we wrześniu?” Przed „wrześniu” mówimy „we”, bo tak jest łatwiej. / We instead of w, only because w wrześniu is hard to say.

### English guide

**The first six months.** Most Polish months don’t sound like the English ones, but many names tell a small story. Kwiecień comes from kwiat, a flower. Luty is an old word for harsh, like the weather.

- styczeń, luty = January, February
- marzec, kwiecień = March, April
- maj, czerwiec = May, June

**The last six months.** Lipiec is named after lipa, the linden tree, sierpień after sierp, the harvest sickle, and wrzesień after wrzos, heather. Listopad means “leaf fall”.

- lipiec, sierpień = July, August
- wrzesień, październik = September, October
- listopad, grudzień = November, December

**The seasons.** A season is pora roku, a time of the year. Wiosna, jesień and zima are feminine, and lato is neuter.

- wiosna, lato = spring, summer
- jesień, zima = autumn, winter
- Moja ulubiona pora roku to wiosna. = My favourite season is spring.

**In January, in May.** Use w and the locative, which is -u for ten of the twelve months. The exceptions are w lutym and w listopadzie. September is regular, but w becomes we.

- w styczniu, w maju = in January, in May
- w lutym, w listopadzie = in February, in November
- we wrześniu = in September

**In spring, in winter.** The easiest way is one word with no preposition. The versions with na or w mean the same, so choose whichever feels natural.

- wiosną = na wiosnę = in spring
- latem = w lecie = in summer
- jesienią = na jesieni = in autumn
- zimą = w zimie = in winter

**Since, until, and the end of.** After od and do, and wherever English says “of”, use the genitive. That’s -a for every month except luty, which has lutego.

- od marca do czerwca = from March to June
- do końca lutego = until the end of February
- od wiosny do jesieni = from spring to autumn

**Dates.** In a date the month is always genitive, because it’s the first day “of May”. You don’t need a word for “on”.

- Dzisiaj jest pierwszego maja. = Today is the first of May.
- Mam urodziny dziesiątego lipca. = My birthday is on the tenth of July.

**Before, after, next month.** Przed takes the instrumental and po takes the locative. The word miesiąc has an unusual plural: dwa miesiące, but pięć miesięcy.

- przed majem, po maju = before May, after May
- w przyszłym miesiącu = next month
- w zeszłym miesiącu = last month
- za dwa miesiące, za pięć miesięcy = in two months, in five months


### Wybierz formę

- `mpr-01` [Przy kalendarzu] Pierwszy miesiąc roku to **styczeń**. ✗ sierpień, czerwiec, grudzień
  - nazwy miesięcy: Styczeń to miesiąc numer 1. Potem jest luty. / Styczeń = January. Don’t mix it up with sierpień, August.
- `mpr-02` [Przy kalendarzu] Najkrótszy miesiąc to **luty**. ✗ lipiec, listopad, maj
  - nazwy miesięcy: Luty ma 28 albo 29 dni. / Luty = February, the shortest month.
- `mpr-03` [Przy kalendarzu] Styczeń, luty, **marzec**. ✗ maj, kwiecień, czerwiec
  - nazwy miesięcy: Styczeń, luty, marzec. / Marzec = March. Maj is May.
- `mpr-04` [Przy kalendarzu] Luty, marzec, **kwiecień**, maj. ✗ czerwiec, sierpień, październik
  - nazwy miesięcy: Kwiecień to czas kwiatów. Te słowa są podobne! / Kwiecień = April. Think of kwiat, a flower.
- `mpr-05` [Przy kalendarzu] Marzec, kwiecień, **maj**. ✗ sierpień, lipiec, czerwiec
  - nazwy miesięcy: Kwiecień, maj, czerwiec. / Maj = May, the easiest one.
- `mpr-06` [Przy kalendarzu] Szósty miesiąc roku to **czerwiec**. ✗ lipiec, sierpień, kwiecień
  - nazwy miesięcy: Czerwiec to miesiąc numer 6, a lipiec numer 7. / Czerwiec = June. It comes just before lipiec, July.
- `mpr-07` [Przy kalendarzu] Maj, czerwiec, **lipiec**. ✗ luty, listopad, wrzesień
  - nazwy miesięcy: Czerwiec, lipiec, sierpień. W lipcu kwitną lipy. / Lipiec = July, named after lipa, the linden tree.
- `mpr-08` [Przy kalendarzu] Drugi miesiąc wakacji to **sierpień**. {Pierwszy to lipiec.} ✗ styczeń, wrzesień, czerwiec
  - nazwy miesięcy: Wakacje trwają cały lipiec i cały sierpień. / Sierpień = August. It’s named after sierp, a sickle, for the harvest.
- `mpr-09` [Przy kalendarzu] Dziewiąty miesiąc roku to **wrzesień**. ✗ sierpień, październik, grudzień
  - nazwy miesięcy: Wrzesień to miesiąc numer 9. Kwitną wtedy wrzosy. / Wrzesień = September, when heather (wrzos) flowers.
- `mpr-10` [Przy kalendarzu] Sierpień, wrzesień, **październik**. ✗ listopad, luty, grudzień
  - nazwy miesięcy: Wrzesień, październik, listopad. / Październik = October, the longest name of all.
- `mpr-11` [Przy kalendarzu] Przedostatni miesiąc roku to **listopad**. {Miesiąc numer 11.} ✗ lipiec, październik, grudzień
  - nazwy miesięcy: Liście opadają, więc jest listopad. / Listopad = November. The name means “leaf fall”.
- `mpr-12` [Przy kalendarzu] Ostatni miesiąc roku to **grudzień**. ✗ styczeń, listopad, wrzesień
  - nazwy miesięcy: Grudzień kończy rok, a styczeń go zaczyna. / Grudzień = December.
- `mpr-13` [O pogodzie] Zima, **wiosna**, lato, jesień. ✗ pora, pogoda
  - pory roku: nazwy: Zima, wiosna, lato, jesień. / Wiosna = spring.
- `mpr-14` [O pogodzie] Najcieplejsza pora roku to **lato**. ✗ zima, wiosna, jesień
  - pory roku: nazwy: Lato jest ciepłe. To lato: rodzaj nijaki. / Lato = summer. It’s the only neuter season.
- `mpr-15` [O pogodzie] Kolorowe liście, deszcz i grzyby: to **jesień**. ✗ wiosna, zima, lato
  - pory roku: nazwy: Najpierw lato, potem jesień. Ta jesień: rodzaj żeński. / Jesień = autumn, and it’s feminine.
- `mpr-16` [O pogodzie] Najzimniejsza pora roku to **zima**. ✗ lato, jesień, wiosna
  - pory roku: nazwy: Zimą jest zimno. Te słowa są podobne! / Zima = winter. Think of zimno, cold.
- `mpr-17` [Przy kalendarzu] Rok ma cztery **pory** roku. (pora) ✗ pora, pór, porą
  - pory roku: nazwy: Jedna pora roku, cztery pory roku. / Pora roku = season, literally “time of the year”.
- `mpr-18` [Ze znajomymi] Sylwester jest w **grudniu**. {Ostatni dzień roku.} ✗ styczniu, lutym, listopadzie
  - kiedy? w styczniu: Sylwester jest trzydziestego pierwszego grudnia. / New Year’s Eve is in December: w grudniu.
- `mpr-19` [Ze znajomymi] Walentynki są w **lutym**. ✗ marcu, maju, styczniu
  - w lutym, w listopadzie: Walentynki są czternastego lutego, czyli w lutym. / Valentine’s Day is in February: w lutym.
- `mpr-20` [O rodzinie] W Polsce rok szkolny zaczyna się we **wrześniu**. ✗ sierpniu, październiku, styczniu
  - we wrześniu: Szkoła zaczyna się we wrześniu. Słowo „we” to wskazówka. / School starts in September. We is a clue: only wrześniu needs it.
- `mpr-21` [O rodzinie] Dzień Matki jest w **maju**. {Dwudziestego szóstego dnia miesiąca numer 5.} ✗ marcu, czerwcu, kwietniu
  - kiedy? w styczniu: W Polsce Dzień Matki jest zawsze dwudziestego szóstego maja. / In Poland it’s always the 26th of May.
- `mpr-22` [Gdy kogoś poznajesz] Mam urodziny w **styczniu**. (styczeń) ✗ styczeń, stycznia, styczniem
  - kiedy? w styczniu: Kiedy? W styczniu. Po „w” jest tu miejscownik. / In January: w and the locative, -u.
- `mpr-23` [W podróży] Byliśmy nad morzem w **lipcu**. (lipiec) ✗ lipiec, lipca, lipcem
  - marzec → marca: znika „e”: Lipiec, ale w lipcu. „Ie” znika. / The ie drops out: lipiec → w lipcu.
- `mpr-24` [Na spacerze] W parku najładniej jest w **maju**. (maj) ✗ maj, maja, majem
  - kiedy? w styczniu: Kiedy? W maju. / In May: w maju.
- `mpr-25` [O zwierzakach] Nasz kot urodził się w **marcu**. (marzec) ✗ marzec, marca, marzcu
  - marzec → marca: znika „e”: Marzec, ale w marcu. „Rz” zmienia się w „r”. / Marzec → w marcu: the e goes, and rz becomes r.
- `mpr-26` [O pogodzie] Czasem pada śnieg nawet w **kwietniu**. (kwiecień) ✗ kwiecień, kwietnia, kwietniem
  - marzec → marca: znika „e”: Kwiecień, ale w kwietniu. „Ć” zmienia się w „t”. / Kwiecień → w kwietniu. The ci turns into t.
- `mpr-27` [O rodzinie] Moja siostra bierze ślub w **sierpniu**. (sierpień) ✗ sierpień, sierpnia, sierpniem
  - kiedy? w styczniu: Kiedy jest ślub? W sierpniu. / In August: sierpień → w sierpniu.
- `mpr-28` [O pracy] Zaczynam nową pracę w **październiku**. (październik) ✗ październik, października, październikiem
  - kiedy? w styczniu: Październik jest długi, ale prosty: w październiku. / Long but regular: just add -u.
- `mpr-29` [O pracy] Egzaminy kończą się w **czerwcu**. (czerwiec) ✗ czerwiec, czerwca, czerwiecu
  - marzec → marca: znika „e”: Czerwiec, ale w czerwcu. / The ie drops out again, as in lipiec → w lipcu.
- `mpr-30` [O pogodzie] Szybko robi się ciemno w **listopadzie**. (listopad) ✗ listopad, listopada, listopadu
  - w lutym, w listopadzie: Tylko listopad ma „-dzie”: w listopadzie. / The odd one out: -dzie instead of -u.
- `mpr-31` [W podróży] Jadę na narty w **lutym**. (luty) ✗ luty, lutego, lutu
  - w lutym, w listopadzie: Luty odmienia się jak przymiotnik: w lutym, tak jak „w dobrym”. / Luty behaves like an adjective, so it’s -ym.
- `mpr-32` [W podróży] Wracamy z wakacji **we** wrześniu. ✗ w, na, o
  - we wrześniu: W sierpniu, ale we wrześniu. Tak łatwiej to powiedzieć. / We, because w wrześniu would be a tongue-twister.
- `mpr-33` [U lekarza] Boli mnie kolano od **marca**. (marzec) ✗ marzec, marcu, marcem
  - od maja do lipca: Od kiedy? Od marca. Po „od” jest dopełniacz. / Since March: od and the genitive, -a.
- `mpr-34` [O pracy] Pracuję tu od **stycznia**. (styczeń) ✗ styczeń, styczniu, styczniem
  - od maja do lipca: W styczniu, ale od stycznia. / In January: styczniu. Since January: stycznia.
- `mpr-35` [O pracy] Kurs trwa do **czerwca**. (czerwiec) ✗ czerwiec, czerwcu, czerwcem
  - od maja do lipca: Do kiedy? Do czerwca. Po „do” jest dopełniacz. / Until June: do and the genitive.
- `mpr-36` [Na mieście] Kawiarnia jest zamknięta do **lutego**. (luty) ✗ luty, lutym, luta
  - luty jak przymiotnik: Luty, do lutego, tak jak „dobry, do dobrego”. / Luty takes the adjective ending -ego.
- `mpr-37` [O rodzinie] To zdjęcie jest z **sierpnia**. (sierpień) ✗ sierpień, sierpniu, sierpniem
  - od maja do lipca: Z kiedy jest zdjęcie? Z sierpnia. To dopełniacz. / Here z means “from”, so it takes the genitive.
- `mpr-38` [O pogodzie] Nie lubię **listopada**, bo ciągle pada. (listopad) ✗ listopad, listopadzie, listopadem
  - od maja do lipca: Lubię listopad, ale nie lubię listopada. / After “nie”, the thing you don’t like is genitive.
- `mpr-39` [Przez telefon] Proszę zapłacić do końca **maja**. (maj) ✗ maj, maju, majem
  - od maja do lipca: Koniec czego? Maja. / The end “of May”: that “of” is the genitive.
- `mpr-40` [O pogodzie] Początek **października** był bardzo ciepły. (październik) ✗ październik, październiku, październikiem
  - od maja do lipca: Początek czego? Października. / The beginning “of October” is genitive too.
- `mpr-41` [Życzenia] Nowy Rok jest pierwszego **stycznia**. ✗ grudnia, sierpnia, marca
  - data: miesiąc w dopełniaczu: Rok zaczyna się pierwszego stycznia. / New Year’s Day is the 1st of January.
- `mpr-42` [Życzenia] Dzień Kobiet jest ósmego **marca**. {Miesiąc numer 3.} ✗ maja, czerwca, lutego
  - data: miesiąc w dopełniaczu: Dzień Kobiet: ósmy dzień marca, czyli ósmego marca. / International Women’s Day is the 8th of March.
- `mpr-43` [O rodzinie] Wigilia jest dwudziestego czwartego **grudnia**. ✗ stycznia, listopada, września
  - data: miesiąc w dopełniaczu: Wigilia to wieczór przed Bożym Narodzeniem. / Christmas Eve is the 24th of December.
- `mpr-44` [O pracy] Dzisiaj jest piątego **kwietnia**. (kwiecień) ✗ kwiecień, kwietniu, kwietniem
  - data: miesiąc w dopełniaczu: Piąty dzień czego? Kwietnia. / The fifth “of April”: always genitive in a date.
- `mpr-45` [W gabinecie] Następna wizyta jest dwunastego **września**. (wrzesień) ✗ wrzesień, wrześniu, wrześniem
  - data: miesiąc w dopełniaczu: We wrześniu, ale dwunastego września. / In September: we wrześniu. On the 12th: września.
- `mpr-46` [Gdy kogoś poznajesz] Urodziłam się dziesiątego **lipca**. (lipiec) ✗ lipiec, lipcu, lipcem
  - data: miesiąc w dopełniaczu: Kiedy? Dziesiątego lipca. / On the 10th of July. There’s no word for “on”.
- `mpr-47` [O pracy] Musimy to skończyć przed **majem**. (maj) ✗ maj, maja, maju
  - przed majem, po maju: „Przed” łączy się tu z narzędnikiem: przed majem. / Before May: przed takes the instrumental, -em.
- `mpr-48` [Przez telefon] Wrócimy do tego po **grudniu**. (grudzień) ✗ grudzień, grudnia, grudniem
  - przed majem, po maju: „Po” łączy się tu z miejscownikiem: po grudniu, tak jak „w grudniu”. / After December: the same form as in w grudniu.
- `mpr-49` [Przy kalendarzu] Między **czerwcem** a wrześniem są wakacje. (czerwiec) ✗ czerwiec, czerwca, czerwcu
  - przed majem, po maju: Między czym a czym? Między czerwcem a wrześniem. / Between takes the instrumental for both months.
- `mpr-50` [O pogodzie] Najkrótsze dni w roku są **zimą**. ✗ latem, wiosną, jesienią
  - latem, zimą: bez „w”: Zimą szybko robi się ciemno. / The shortest days are in winter: zimą.
- `mpr-51` [Na spacerze] Liście robią się żółte i spadają z drzew **jesienią**. ✗ wiosną, latem, zimą
  - latem, zimą: bez „w”: Liście spadają jesienią, na przykład w listopadzie. / Leaves turn and fall in autumn: jesienią.
- `mpr-52` [W podróży] Najwięcej ludzi opala się na plaży **latem**. ✗ zimą, jesienią, wiosną
  - latem, zimą: bez „w”: Latem jest ciepło i są wakacje. / People sunbathe in summer: latem.
- `mpr-53` [O zwierzakach] Bociany wracają do Polski **wiosną**. {Gdy kończy się zima.} ✗ jesienią, zimą, latem
  - latem, zimą: bez „w”: Bociany wracają wiosną, w marcu i w kwietniu. / Storks come back in spring: wiosną.
- `mpr-54` [Ze znajomymi] Lubię pływać w jeziorze **latem**. (lato) {Kiedy?} ✗ lato, lata, lecie
  - latem, zimą: bez „w”: Kiedy? Latem. Samo „lecie” potrzebuje „w”: w lecie. / In summer is one word: latem. W lecie works too, but only with w.
- `mpr-55` [W podróży] W górach **zimą** jest dużo śniegu. (zima) {Kiedy?} ✗ zima, zimę, zimie
  - latem, zimą: bez „w”: Kiedy? Zimą. To narzędnik. / In winter: the instrumental ending -ą does the job.
- `mpr-56` [O zwierzakach] Nasza kotka **jesienią** śpi przy kaloryferze. (jesień) {Kiedy?} ✗ jesień, jesieni, jesieniem
  - latem, zimą: bez „w”: Ta jesień, więc „jesienią”. / Jesień is feminine, so it ends in -ą like zimą. Kaloryfer = radiator.
- `mpr-57` [W podróży] Pojedziemy do Polski na **wiosnę**. (wiosna) ✗ wiosna, wiosną, wiosny
  - na wiosnę, w lecie: Na wiosnę albo wiosną. Jedno i drugie jest poprawne. / Na wiosnę means the same as wiosną: in spring.
- `mpr-58` [O rodzinie] Byłam u babci w **lecie**. (lato) ✗ latem, lata, latu
  - na wiosnę, w lecie: W lecie albo latem, ale nigdy „w latem”. / Either w lecie or latem, but never both at once.
- `mpr-59` [Na spacerze] Zbieramy grzyby na **jesieni**. (jesień) ✗ jesienią, jesieniu, jesienie
  - na wiosnę, w lecie: Na jesieni albo jesienią. Usłyszysz też „na jesień”. / Na jesieni = jesienią, in autumn. Na jesień is fine as well.
- `mpr-60` [Gdy coś opisujesz] Ogród śpi pod śniegiem w **zimie**. (zima) ✗ zima, zimą, zimy
  - na wiosnę, w lecie: W zimie albo zimą. / With w it’s the locative, zimie. Without it, zimą.
- `mpr-61` [W sklepie] Szukam ciepłych butów na **zimę**. (zima) ✗ zima, zimą, zimy
  - na wiosnę, w lecie: Buty na co? Na zimę. To biernik. / Boots “for winter”: na and the accusative.
- `mpr-62` [Ze znajomymi] Nie mogę się doczekać **lata**! (lato) ✗ lato, latem, lecie
  - od wiosny do jesieni: Nie mogę się doczekać czego? Lata. / I can’t wait for summer! This phrase takes the genitive.
- `mpr-63` [W gabinecie] Czy kaszle pan już od **wiosny**? (wiosna) ✗ wiosna, wiosnę, wiosną
  - od wiosny do jesieni: Od kiedy? Od wiosny. / Since spring: od and the genitive.
- `mpr-64` [Na mieście] Basen jest zamknięty do **jesieni**. (jesień) ✗ jesień, jesienią, jesienia
  - od wiosny do jesieni: Do kiedy? Do jesieni. / Until autumn: jesień → jesieni.
- `mpr-65` [O pogodzie] Mam już dość **zimy**. (zima) ✗ zima, zimę, zimą
  - od wiosny do jesieni: Dość czego? Zimy. / Mam dość (I’ve had enough of) takes the genitive.
- `mpr-66` [W sklepie] Szukam **zimowej** kurtki. (zima) ✗ zimowa, zimową, zimowe
  - zimowy, letni, jesienny: Szukam jakiej kurtki? Zimowej. / Zimowy = winter, as an adjective. It matches kurtki, genitive.
- `mpr-67` [Ze znajomymi] Zaczynają się **letnie** wakacje! (lato) ✗ letni, letnia, latowe
  - zimowy, letni, jesienny: Lato, ale letnie wakacje. / Lato becomes letni, with an e. Wakacje is plural: letnie.
- `mpr-68` [Na spacerze] Lubię długie **jesienne** spacery. (jesień) ✗ jesienny, jesienna, jesieniowe
  - zimowy, letni, jesienny: Jakie spacery? Długie i jesienne. / Autumn walks: jesienny, here plural, like długie.
- `mpr-69` [O pogodzie] Jaki piękny **wiosenny** dzień! (wiosna) ✗ wiosenna, wiosenne, wiosnowy
  - zimowy, letni, jesienny: Ten dzień, więc „wiosenny dzień”. / A spring day: wiosna → wiosenny.
- `mpr-70` [O zwierzakach] Ten kotek ma dopiero trzy **miesiące**. (miesiąc) ✗ miesiąc, miesięcy, miesiąców
  - miesiąc, miesiące, miesięcy: Dwa, trzy, cztery miesiące. / 2, 3 and 4 take miesiące.
- `mpr-71` [Przy kalendarzu] Rok ma dwanaście **miesięcy**. (miesiąc) ✗ miesiąc, miesiące, miesiąców
  - miesiąc, miesiące, miesięcy: Od pięciu w górę: miesięcy. „Ą” zmienia się w „ę”. / From 5 up it’s miesięcy, and ą turns into ę.
- `mpr-72` [U lekarza] Mam wizytę w przyszłym **miesiącu**. (miesiąc) ✗ miesiąc, miesiąca, miesiącem
  - miesiąc, miesiące, miesięcy: W przyszłym miesiącu, w zeszłym miesiącu. Końcówka jak w „maju”. / Next month: w przyszłym miesiącu, with -u as in w maju.

### Znajdź błąd

- `mpr-73` [Gdy kogoś poznajesz] ✗ Mój brat ma urodziny w maj. → maj → **maju**
  - kiedy? w styczniu: Kiedy? W maju. / After w the month needs its ending: maju.
- `mpr-74` [O pracy] ✗ Dzisiaj jest drugiego marzec. → marzec → **marca**
  - data: miesiąc w dopełniaczu: Drugi dzień czego? Marca. / The second “of March”: genitive.
- `mpr-75` [O pracy] ✗ Wracam do biura w wrześniu. → w → **we**
  - we wrześniu: W maju, ale we wrześniu. / September is the one month that needs we.
- `mpr-76` [Na mieście] ✗ Lodziarnia jest otwarta od maju do września. → maju → **maja**
  - od maja do lipca: W maju, ale od maja. / Both od and do take the genitive: od maja do września.
- `mpr-77` [O pogodzie] ✗ Często pada w listopadu. → listopadu → **listopadzie**
  - w lutym, w listopadzie: W październiku, ale w listopadzie. / Most months take -u, but November takes -dzie.
- `mpr-78` [Ze znajomymi] ✗ Lato jeździmy na rowerach nad jezioro. → Lato → **Latem**
  - latem, zimą: bez „w”: Kiedy jeździmy? Latem. / Lato is just “summer”. “In summer” is latem.
- `mpr-79` [W gabinecie] ✗ Proszę brać te tabletki przez sześć miesiące. → miesiące → **miesięcy**
  - miesiąc, miesiące, miesięcy: Cztery miesiące, ale sześć miesięcy. / From 5 up: miesięcy.

### Dlaczego tak?

- `mpr-80` [Na czacie] Do zobaczenia w lipcu! Dlaczego „lipcu” jest małą literą? **Tak piszemy po polsku wszystkie miesiące.** ✗ Małą literą piszemy tylko letnie miesiące. ✗ Na czacie nie ma wielkich liter.
  - miesiące małą literą: Lipiec, maj, wiosna: zawsze małą literą, chyba że zaczynają zdanie. / Unlike in English, months are written in lower case.
- `mpr-81` [O pogodzie] Zimą jemy dużo zupy. Dlaczego nie ma „w”? **Końcówka „-ą” już mówi, kiedy.** ✗ Zupa nie łączy się z „w”. ✗ Przed porą roku nigdy nie ma „w”.
  - latem, zimą: bez „w”: Zimą to narzędnik. Z „w” też można: w zimie. / The instrumental already means “in winter”. W zimie is the version with w.
- `mpr-82` [Przy kalendarzu] Pierwszego maja mamy wolne. Dlaczego „maja”, a nie „maj”? **To pierwszy dzień czego? Maja.** ✗ „Maja” to liczba mnoga. ✗ Maj jest rodzaju żeńskiego.
  - data: miesiąc w dopełniaczu: W dacie miesiąc zawsze jest w dopełniaczu. / In dates the month means “of May”, so it’s genitive.

### Posortuj

- `mpr-83` [O pogodzie] Jaka to pora roku? **wiosna**: kwiecień, maj; **lato**: lipiec, sierpień; **jesień**: październik, listopad; **zima**: styczeń, luty
  - pory roku: nazwy: W marcu, czerwcu, wrześniu i grudniu pory roku się zmieniają. / The four months left out are the ones when the season changes.
- `mpr-84` [Przy kalendarzu] Pierwsza czy druga połowa roku? **pierwsza (1–6)**: luty, marzec, czerwiec; **druga (7–12)**: lipiec, wrzesień, grudzień
  - nazwy miesięcy: Czerwiec kończy pierwszą połowę, a lipiec zaczyna drugą. / January to June, then July to December.
- `mpr-85` [Przy kalendarzu] Które słowo pasuje do „w”, a które do „od”? **w…**: maju, lutym, grudniu; **od…**: maja, lutego, grudnia
  - miesiące w zdaniu: W maju, w lutym, ale od maja, od lutego. / In: usually -u. Since: usually -a. Luty has -ym and -ego.
- `mpr-86` [O pogodzie] Kiedy? Od kiedy? **kiedy?**: wiosną, latem, zimą; **od…**: wiosny, lata, zimy
  - od wiosny do jesieni: Wiosną, latem, zimą, ale od wiosny, od lata, od zimy. / Instrumental for “in”, genitive after od.

### Historia

- `mpr-87` [O zwierzakach] **Rok Majki**: Majka lubi cały rok. Wącha kwiaty w **maju**, a **latem** leży w słońcu na balkonie. We **wrześniu** pilnuje dzieci, które wracają do szkoły. W **listopadzie** goni spadające liście. Potem przychodzi **zima** i Majka śpi pod kocem aż do **marca**.
  - maju ✗ maja, maj: Kiedy? W maju. / In May: w + -u.
  - latem ✗ lato, lecie: Bez „w” mówimy „latem”. / No w here, so latem.
  - wrześniu ✗ września, wrzesień: Kiedy? We wrześniu. / In September: we wrześniu.
  - listopadzie ✗ listopadu, listopada: Listopad jest inny: w listopadzie. / November is the odd one, with -dzie.
  - zima ✗ zimą, zimę: Co przychodzi? Zima. To mianownik. / Winter is the subject here, so it keeps its basic form.
  - marca ✗ marcu, marzec: Do kiedy? Do marca. / Until March: do and the genitive.
  - miesiące w zdaniu: Pytaj: co? kiedy? od kiedy? do kiedy? / Look for the small word first: w, od or do. If there isn’t one, ask what the word is doing.
- `mpr-88` [W podróży] **Urlop Marka**: Marek ma urlop w **sierpniu**. Leci do Krakowa piątego **sierpnia** i zostaje do końca miesiąca. Bilety musi kupić przed **lipcem**. W zeszłym roku był tam **jesienią** i bez przerwy padało. Teraz nie może się doczekać **lata**!
  - sierpniu ✗ sierpnia, sierpień: Kiedy? W sierpniu. / In August.
  - sierpnia ✗ sierpniu, sierpień: Piąty dzień czego? Sierpnia. / A date, so genitive.
  - lipcem ✗ lipca, lipcu: „Przed” łączy się tu z narzędnikiem. / Before July: instrumental.
  - jesienią ✗ jesień, jesieni: Kiedy był? Jesienią. / In autumn, with no small word: -ą.
  - lata ✗ lato, latem: Doczekać się czego? Lata. / Can’t wait for: genitive.
  - miesiące w zdaniu: Ten sam miesiąc, a trzy końcówki: w sierpniu, piątego sierpnia, przed sierpniem. / One month, several endings. The words around it tell you which.
- `mpr-89` [Raport dla zespołu] **Kaszel pani Anny**: Pani Anna kaszle od **jesieni**. Pierwsza wizyta była dziewiątego **listopada**. W **grudniu** zrobiliśmy rentgen płuc. Następna kontrola jest za dwa **miesiące**, jeszcze przed **wiosną**.
  - jesieni ✗ jesień, jesienią: Od kiedy? Od jesieni. / Since autumn: genitive.
  - listopada ✗ listopad, listopadzie: Dziewiąty dzień czego? Listopada. / On the 9th of November.
  - grudniu ✗ grudnia, grudzień: Kiedy? W grudniu. / In December.
  - miesiące ✗ miesięcy, miesiąc: Dwa miesiące, ale pięć miesięcy. / 2 to 4: miesiące.
  - wiosną ✗ wiosny, wiosna: „Przed” łączy się tu z narzędnikiem: przed wiosną. / Before spring: instrumental.
  - miesiące w zdaniu: Od jesieni, w grudniu, przed wiosną: każde małe słowo ma swój przypadek. / Each small word asks for its own case. Rentgen płuc = chest X-ray.

## Owoce · Fruit (Malinka, 20 words)

- `owo-jablko` **jabłko** = apple. Poland grows more apples than almost any other country in Europe.
- `owo-gruszka` **gruszka** = pear
- `owo-banan` **banan** = banana
- `owo-cytryna` **cytryna** = lemon. Lime is a separate word: limonka.
- `owo-truskawka` **truskawka** = strawberry. June is strawberry season in Poland.
- `owo-malina` **malina** = raspberry. Raspberry syrup in tea is a classic home remedy for a cold.
- `owo-jagoda` **jagoda** = wild blueberry. The small, dark forest berry, also called a bilberry. In southern Poland people often call it borówka.
- `owo-winogrona` **winogrona** = grapes. One grape is winogrono.
- `owo-pomarancza` **pomarańcza** = orange
- `owo-mandarynka` **mandarynka** = tangerine
- `owo-ananas` **ananas** = pineapple. Not a banana, whatever it sounds like!
- `owo-arbuz` **arbuz** = watermelon
- `owo-sliwka` **śliwka** = plum. Dried plums, prunes, are suszone śliwki.
- `owo-brzoskwinia` **brzoskwinia** = peach
- `owo-morela` **morela** = apricot
- `owo-wisnia` **wiśnia** = sour cherry. The dark, tart one, for cakes and juice. The sweet one is czereśnia.
- `owo-czeresnia` **czereśnia** = sweet cherry. The one you eat by the handful. The sour one is wiśnia.
- `owo-borowka` **borówka** = garden blueberry. The big, pale-fleshed kind from the shop. Its full name is borówka amerykańska.
- `owo-porzeczka` **porzeczka** = currant. It can be red, black or white: czerwona, czarna, biała.
- `owo-agrest` **agrest** = gooseberry

- `owo-sort-kolor` Jaki to kolor? (What colour is it?) **czerwony**: truskawka, malina, wiśnia; **żółty**: banan, cytryna; **niebieski**: jagoda, borówka
  - Owoce: Czerwona malina, żółty banan, niebieska borówka. / Red raspberry, yellow banana, blue blueberry.

## Warzywa · Vegetables (Groszek, 24 words)

- `war-marchewka` **marchewka** = carrot. You’ll also hear marchew.
- `war-ziemniak` **ziemniak** = potato. Also kartofel, and pyra around Poznań.
- `war-pomidor` **pomidor** = tomato
- `war-ogorek` **ogórek** = cucumber. Pickled in brine, it’s ogórek kiszony.
- `war-cebula` **cebula** = onion
- `war-czosnek` **czosnek** = garlic. One clove is ząbek, a “little tooth”.
- `war-papryka` **papryka** = bell pepper. The same word is used for paprika, the spice.
- `war-kapusta` **kapusta** = cabbage. Sauerkraut is kapusta kiszona.
- `war-burak` **burak** = beet. Beetroot in British English. It’s what makes barszcz red.
- `war-salata` **sałata** = lettuce. Careful: a salad is sałatka.
- `war-rzodkiewka` **rzodkiewka** = radish
- `war-kalafior` **kalafior** = cauliflower
- `war-brokul` **brokuł** = broccoli
- `war-kukurydza` **kukurydza** = corn
- `war-groszek` **groszek** = peas. Our teacher cat is named after them.
- `war-fasola` **fasola** = beans
- `war-por` **por** = leek
- `war-seler` **seler** = celery root. In Poland seler usually means the round root (celeriac). The stalks are seler naciowy.
- `war-pietruszka` **pietruszka** = parsley. Both the white root and the green leaves. The leaves alone are natka.
- `war-dynia` **dynia** = pumpkin
- `war-cukinia` **cukinia** = zucchini. Courgette in British English.
- `war-baklazan` **bakłażan** = eggplant. Aubergine in British English.
- `war-szpinak` **szpinak** = spinach
- `war-pieczarka` **pieczarka** = button mushroom. A wild mushroom from the forest is grzyb.

- `war-sort-owoc` Owoc czy warzywo? (Fruit or vegetable?) **owoc**: gruszka, śliwka, malina; **warzywo**: burak, cebula, por
  - Warzywa: Gruszka to owoc, a burak to warzywo. / A pear is a fruit and a beet is a vegetable.
- `war-sort-kolor` Jaki to kolor? (What colour is it?) **zielony**: ogórek, brokuł, szpinak; **pomarańczowy**: marchewka, dynia
  - Warzywa: Zielony ogórek, pomarańczowa dynia. / Green cucumber, orange pumpkin.

## Mięso i ryby · Meat and fish (Kabanos, 24 words)

- `mso-kurczak` **kurczak** = chicken
- `mso-wolowina` **wołowina** = beef. From wół, an ox.
- `mso-wieprzowina` **wieprzowina** = pork. From wieprz, a hog. A live pig is świnia.
- `mso-losos` **łosoś** = salmon
- `mso-szynka` **szynka** = ham
- `mso-kielbasa` **kiełbasa** = sausage
- `mso-boczek` **boczek** = bacon. Often sold as a thick smoked piece, not just thin slices.
- `mso-parowka` **parówka** = hot dog sausage. A frankfurter. Many Polish children have one for breakfast.
- `mso-indyk` **indyk** = turkey. Only the bird. The country is Turcja.
- `mso-kaczka` **kaczka** = duck. Roast duck with apples is a Polish classic.
- `mso-sledz` **śledź** = herring. Usually served cold, in oil or in cream.
- `mso-karp` **karp** = carp. The traditional fish for Christmas Eve.
- `mso-kabanos` **kabanos** = thin dried sausage. A good snack for the train.
- `mso-mielone` **mięso mielone** = ground meat. Minced meat in British English.
- `mso-zeberka` **żeberka** = ribs
- `mso-watrobka` **wątróbka** = liver. Only as food. The organ in the body is wątroba.
- `mso-dorsz` **dorsz** = cod. The usual choice for fish and chips by the Baltic.
- `mso-tunczyk` **tuńczyk** = tuna
- `mso-pstrag` **pstrąg** = trout
- `mso-ges` **gęś** = goose. Traditionally eaten around the 11th of November.
- `mso-cielecina` **cielęcina** = veal. From cielę, a calf.
- `mso-jagniecina` **jagnięcina** = lamb. From jagnię, a lamb.
- `mso-kaszanka` **kaszanka** = blood sausage. Made with kasza (groats), which gives it its name.
- `mso-pasztet` **pasztet** = pâté. Usually baked like a loaf and eaten on bread.

- `mso-sort-ryba` Mięso czy ryba? (Meat or fish?) **mięso**: wołowina, indyk, boczek; **ryba**: śledź, dorsz, pstrąg
  - Mięso i ryby: Indyk to mięso, a śledź to ryba. / Turkey is meat and herring is fish.

## Pieczywo · Bread (Rogalik, 16 words)

- `pie-chleb` **chleb** = bread
- `pie-bulka` **bułka** = bread roll
- `pie-bagietka` **bagietka** = baguette
- `pie-tost` **tost** = toast. On a menu, tosty are often hot toasted sandwiches with cheese.
- `pie-rogal` **rogal** = crescent roll. From róg, a horn.
- `pie-chalka` **chałka** = challah. A soft, slightly sweet braided loaf.
- `pie-precel` **precel** = pretzel
- `pie-kromka` **kromka** = slice of bread. Only for bread. A slice of ham or cheese is plasterek.
- `pie-zytni` **chleb żytni** = rye bread
- `pie-razowy` **chleb razowy** = wholegrain bread. Dark and dense, usually made from rye.
- `pie-kajzerka` **kajzerka** = kaiser roll. The round roll with a star pattern on top.
- `pie-drozdzowka` **drożdżówka** = sweet yeast bun. Often filled with sweet cheese or fruit.
- `pie-obwarzanek` **obwarzanek** = Kraków ring bread. A twisted ring with salt or seeds, sold from carts all over Kraków.
- `pie-sucharek` **sucharek** = rusk. Dry, crisp toast. A common food after an upset stomach.
- `pie-skorka` **skórka** = crust. It literally means “little skin”, and is used for fruit peel too.
- `pie-tarta` **bułka tarta** = breadcrumbs. Literally “grated roll”.

- `pie-sort-warzywo` Pieczywo czy warzywo? (Bread or vegetable?) **pieczywo**: bagietka, rogal, chałka; **warzywo**: burak, por, rzodkiewka
  - Pieczywo: Chałka to pieczywo, a rzodkiewka to warzywo. / Pieczywo covers everything a bakery makes from bread dough.

## Nabiał i jajka · Dairy and eggs (Śmietanka, 16 words)

- `nab-mleko` **mleko** = milk
- `nab-maslo` **masło** = butter
- `nab-ser` **ser** = cheese. Sliced yellow cheese is ser żółty.
- `nab-jajko` **jajko** = egg
- `nab-jogurt` **jogurt** = yogurt
- `nab-smietana` **śmietana** = sour cream. It goes into soups and onto pierogi.
- `nab-twarog` **twaróg** = farmer cheese. Fresh white curd cheese, also called biały ser.
- `nab-kefir` **kefir** = kefir. A sour, drinkable fermented milk.
- `nab-smietanka` **śmietanka** = sweet cream. For coffee or whipping. Sour cream is śmietana.
- `nab-wiejski` **serek wiejski** = cottage cheese. Literally “country cheese”.
- `nab-maslanka` **maślanka** = buttermilk. From masło, butter.
- `nab-oscypek` **oscypek** = smoked sheep’s cheese. From the Tatra mountains. Try it grilled, with cranberry.
- `nab-zoltko` **żółtko** = egg yolk. From żółty, yellow.
- `nab-bialko` **białko** = egg white. From biały, white. It also means protein.
- `nab-kozi` **ser kozi** = goat cheese
- `nab-plesniowy` **ser pleśniowy** = blue cheese. Literally “mould cheese”. It covers white-rind cheeses like brie too.

- `nab-sort-pieczywo` Nabiał czy pieczywo? (Dairy or bread?) **nabiał**: masło, twaróg, maślanka; **pieczywo**: chleb, bułka, kajzerka
  - Nabiał i jajka: Twaróg to nabiał, a kajzerka to pieczywo. / Farmer cheese is dairy and a kaiser roll is bread.

## Spiżarnia · The pantry (Cynamon, 24 words)

- `spi-ryz` **ryż** = rice
- `spi-makaron` **makaron** = pasta. All pasta, not just macaroni.
- `spi-cukier` **cukier** = sugar
- `spi-sol` **sól** = salt
- `spi-pieprz` **pieprz** = black pepper. Only the spice. The vegetable is papryka.
- `spi-maka` **mąka** = flour
- `spi-miod` **miód** = honey
- `spi-olej` **olej** = cooking oil. Olive oil has its own word: oliwa.
- `spi-kasza` **kasza** = groats. Cooked grains such as buckwheat, barley or millet. A very common side dish.
- `spi-dzem` **dżem** = jam
- `spi-musztarda` **musztarda** = mustard
- `spi-chrzan` **chrzan** = horseradish. Often served with ham and eggs at Easter.
- `spi-oliwa` **oliwa** = olive oil
- `spi-ocet` **ocet** = vinegar
- `spi-platki` **płatki owsiane** = oats. Literally “oat flakes”.
- `spi-gryczana` **kasza gryczana** = buckwheat
- `spi-koperek` **koperek** = dill. The most Polish herb of all. It goes on new potatoes.
- `spi-szczypiorek` **szczypiorek** = chives
- `spi-lisc` **liść laurowy** = bay leaf
- `spi-majeranek` **majeranek** = marjoram. It gives żurek its flavour.
- `spi-cynamon` **cynamon** = cinnamon
- `spi-orzech` **orzech włoski** = walnut. Literally “Italian nut”.
- `spi-soczewica` **soczewica** = lentils
- `spi-drozdze` **drożdże** = yeast

- `spi-sort-smak` Słodkie czy ostre? (Sweet or hot and sharp?) **słodkie**: cukier, miód, dżem; **ostre**: chrzan, musztarda, pieprz
  - Spiżarnia: Miód jest słodki, a chrzan jest ostry. / Honey is sweet and horseradish is hot. Ostry also means sharp, like a knife.

## Słodycze · Sweets and cakes (Beza, 16 words)

- `slo-czekolada` **czekolada** = chocolate
- `slo-lody` **lody** = ice cream
- `slo-ciastko` **ciastko** = cookie. It can also be a small individual cake or pastry.
- `slo-ciasto` **ciasto** = cake. It also means dough.
- `slo-paczek` **pączek** = doughnut. Usually filled with rose jam. Everyone eats them on Fat Thursday, tłusty czwartek.
- `slo-cukierek` **cukierek** = candy. One piece. From cukier, sugar.
- `slo-sernik` **sernik** = cheesecake. From ser, cheese.
- `slo-tort` **tort** = birthday cake. A round layer cake with cream, for birthdays and weddings.
- `slo-szarlotka` **szarlotka** = apple cake. Similar to apple pie. Some people call it jabłecznik.
- `slo-lizak` **lizak** = lollipop. From lizać, to lick.
- `slo-piernik` **piernik** = gingerbread. The town of Toruń is famous for it.
- `slo-makowiec` **makowiec** = poppy seed roll. From mak, poppy. It’s a Christmas favourite.
- `slo-galaretka` **galaretka** = jello. Jelly in British English.
- `slo-budyn` **budyń** = pudding. The creamy, milky kind, usually eaten warm.
- `slo-krowka` **krówka** = fudge candy. Literally “little cow”.
- `slo-faworki` **faworki** = angel wings. Thin, crisp fried ribbons with powdered sugar. Also called chrust.

- `slo-sort-smak` Słodkie czy słone? (Sweet or salty?) **słodkie**: sernik, krówka, lizak; **słone**: kabanos, śledź, oscypek
  - Słodycze: Krówka jest słodka, a oscypek jest słony. / Fudge candy is sweet and oscypek is salty.

## Polskie dania · Polish dishes (Bigos, 20 words)

- `dan-pierogi` **pierogi** = filled dumplings. Ruskie, with potato and cheese, are the most popular kind.
- `dan-barszcz` **barszcz** = beet soup. Clear and red. On Christmas Eve it comes with tiny dumplings called uszka.
- `dan-rosol` **rosół** = chicken broth. The classic Sunday soup, with thin noodles.
- `dan-golabki` **gołąbki** = stuffed cabbage rolls. Literally “little pigeons”.
- `dan-schabowy` **kotlet schabowy** = breaded pork cutlet. With potatoes and cabbage, it’s the standard Polish dinner.
- `dan-placki` **placki ziemniaczane** = potato pancakes
- `dan-nalesniki` **naleśniki** = crêpes. Often rolled up with sweet white cheese.
- `dan-zurek` **żurek** = sour rye soup. With egg and white sausage. An Easter favourite.
- `dan-bigos` **bigos** = cabbage and meat stew. Sauerkraut cooked slowly with meat. Better the next day.
- `dan-pomidorowa` **zupa pomidorowa** = tomato soup
- `dan-kopytka` **kopytka** = potato dumplings. Literally “little hooves”, from their shape. They have no filling.
- `dan-zapiekanka` **zapiekanka** = toasted baguette with cheese. Street food: half a baguette with mushrooms, cheese and ketchup.
- `dan-mizeria` **mizeria** = cucumber salad with cream
- `dan-surowka` **surówka** = raw vegetable salad. From surowy, raw. Usually shredded cabbage or carrot.
- `dan-ogorkowa` **zupa ogórkowa** = pickle soup
- `dan-golonka` **golonka** = pork knuckle
- `dan-slaskie` **kluski śląskie** = dumplings with a dimple. From Silesia. The dimple holds the gravy.
- `dan-jarzynowa` **sałatka jarzynowa** = vegetable salad with mayo. Finely diced. No family party happens without it.
- `dan-kapusniak` **kapuśniak** = sauerkraut soup. From kapusta, cabbage.
- `dan-chlodnik` **chłodnik** = cold beet soup. Bright pink, for hot summer days.

- `dan-sort-zupa` Zupa czy drugie danie? (Soup or main course?) **zupa**: żurek, rosół, barszcz; **drugie danie**: gołąbki, bigos, pierogi
  - Polskie dania: Obiad to często zupa i drugie danie. / A Polish dinner is often soup and then a “second dish”.

## Wywiad · Taking a history (Tygrys, 38)

Do dorosłego pacjenta mówimy „pan” albo „pani” i czasownik jak dla „on” i „ona”: „Czy bierze pan leki?”. W czasie przeszłym liczy się płeć: „miał pan”, „miała pani”. „Pan” i „pani” też się odmieniają: co panu dolega, ale co pana boli.

*With adult patients use pan or pani plus the he/she verb form. In the past tense the verb shows gender: miał pan, miała pani. Pan and pani also change case: co panu dolega, but co pana boli.*

Imię: Tygrys, Tygrysa, Tygrysowi, Tygrysa, Tygrysem, Tygrysie, Tygrysie!

| Pytanie | Do mężczyzny | Do kobiety |
|---|---|---|
| Co … dolega? | panu | pani |
| Co … boli? | pana | panią |
| Czy bierze … leki? | pan | pani |
| Czy … operację? | miał pan | miała pani |
| Czy jest … na coś? | pan uczulony | pani uczulona |
| Na co się … leczy? | pan | pani |
| Czy … dziś leki? | brał pan | brała pani |
| Od kiedy … to boli? | pana | panią |

- Doktor Tygrys pyta: „Co panią boli?”.
- Pacjent opowiada Tygrysowi o objawach.
- Tygrys pyta o leki i uczulenia.

### Kiedy tego używamy?

- **Początek wizyty** (Opening the visit): „Dzień dobry, co pani dolega?” To uprzejme, otwarte pytanie na start. / A polite, open question to start with.
- **Pytania o ból** (Asking about pain): „Od kiedy pana boli? Jak silny jest ból w skali od zera do dziesięciu?” Gdzie, od kiedy, jak mocno i czy promieniuje. / Where, since when, how bad, and does it spread.
- **Choroby i leki** (Past history and medicines): „Na co się pan leczy? Jakie leki bierze pan na stałe?” „Na co się pan leczy?” to pytanie o choroby przewlekłe. / “What are you being treated for?” is a natural way to ask about chronic illness.
- **Uczulenia** (Allergies): „Czy jest pani uczulona na jakieś leki?” Do kobiety „uczulona”, do mężczyzny „uczulony”. / Uczulona for a woman, uczulony for a man.
- **Tematy delikatne** (Sensitive questions): „Muszę zadać kilka osobistych pytań. Czy pije pan alkohol?” Takie zdanie na początku pomaga pacjentowi. / “I have to ask a few personal questions” softens what comes next.

### English guide

**Talking to an adult patient.** Use pan for a man and pani for a woman, with the he/she form of the verb. Never combine pan or pani with a “ty” verb. For a couple or a family, use państwo with the plural.

- Czy bierze pan leki? = Do you take any medicines? (to a man)
- Czy pali pani papierosy? = Do you smoke? (to a woman)
- Czy mają państwo pytania? = Do you have any questions? (to a couple)

**Pan and pani change case.** This is the main thing to practise. Dolega takes the dative and boli takes the accusative.

- Co panu dolega? Co pani dolega? = What’s troubling you? (man / woman)
- Co pana boli? Co panią boli? = What hurts? (man / woman)

**Asking about pain.** The body part does the hurting. Go through where, since when, how strong, and whether it spreads.

- Gdzie pana boli? = Where does it hurt?
- Od kiedy panią boli? = How long has it been hurting?
- Jak silny jest ból w skali od zera do dziesięciu? = How bad is the pain from 0 to 10?
- Czy ból promieniuje do ręki? = Does the pain spread to your arm?

**Conditions, medicines, allergies.** Three phrases use na plus the accusative: chorować na, leczyć się na and uczulony na.

- Na co się pan leczy? = What conditions are you being treated for?
- Czy choruje pani na cukrzycę? = Do you have diabetes?
- Czy jest pani uczulona na penicylinę? = Are you allergic to penicillin?
- Jakie leki bierze pan na stałe? = What medicines do you take regularly?

**Asking about the past.** Past-tense verbs show gender: -ł for a man, -ła for a woman. The forms in -łeś and -łaś are only for people you call ty.

- Czy miał pan kiedyś operację? = Have you ever had surgery? (to a man)
- Czy brała pani dziś leki? = Have you taken your medicines today? (to a woman)
- Kiedy zaczęły się objawy? = When did the symptoms start?

**Sensitive questions.** Say why you’re asking, then ask plainly. Patients usually find a direct, calm question easier than a hint.

- Muszę zadać kilka osobistych pytań. = I need to ask a few personal questions.
- Czy pije pan alkohol? = Do you drink alcohol?
- Kiedy miała pani ostatnią miesiączkę? = When was your last period?


### Wybierz formę

- `wyw-01` [W gabinecie] Co **panu** dolega? {Pytasz mężczyznę.} ✗ pan, pana, panem
  - dolega komu?: Dolega komu? Panu. To celownik. / What’s the matter? Dolegać takes the dative.
- `wyw-02` [W gabinecie] Dzień dobry, co **pani** dzisiaj dolega? {Pytasz kobietę.} ✗ panią, panu, paniom
  - dolega komu?: Dolega komu? Pani. „Panią” pasuje do „boli”. / Dative pani here; panią goes with boli.
- `wyw-03` [W gabinecie] Od kiedy **panią** to boli? {Pytasz kobietę.} ✗ pani, pana, paniom
  - boli kogo?: Boli kogo? Panią. To biernik. / Boli takes the accusative: panią.
- `wyw-04` [W gabinecie] Od kiedy boli **pana** brzuch? {Pytasz mężczyznę.} ✗ panu, pan, panem
  - boli kogo?: Boli kogo? Pana. Ale: co panu dolega? / Boli pana, but dolega panu.
- `wyw-05` [W gabinecie] Czy **bierze** pani jakieś leki na stałe? ✗ bierzesz, biorą, brać
  - pan, pani + 3. osoba: Ona bierze, więc także: pani bierze. „Na stałe” znaczy regularnie. / Do you take any regular medicines? Same form as “she”.
- `wyw-06` [W gabinecie] Czy jest pani na coś **uczulona**? (uczulony) ✗ uczulony, uczulone, uczuloną
  - rodzaj: pan czy pani?: Mówisz do kobiety, więc „uczulona”. / Are you allergic to anything? Feminine for a woman.
- `wyw-07` [W gabinecie] Czy **miał** pan kiedyś operację? ✗ miała, miałeś, mieli
  - czas przeszły: miał pan: Miał pan, miała pani. „Miałeś” mówimy tylko do kogoś na „ty”. / Have you ever had surgery? Miałeś is only for people you call “ty”.
- `wyw-08` [W gabinecie] Czy **brała** pani dziś swoje leki? ✗ brał, brałaś, brali
  - czas przeszły: brała pani: Do kobiety: brała pani. Do mężczyzny: brał pan. / Have you taken your medicines today?
- `wyw-09` [W gabinecie] Czy choruje pan na **nadciśnienie**? (nadciśnienie) ✗ nadciśnieniem, nadciśnieniu, nadciśnienię
  - chorować na + biernik: Chorować na co? Na nadciśnienie, bez zmian. / Do you have high blood pressure? Neuter, so no change.
- `wyw-10` [W gabinecie] Czy ktoś w rodzinie chorował na **raka**? (rak) ✗ rak, rakiem, raku
  - chorować na + biernik: Choroba „rak” odmienia się jak zwierzę: na raka. / Any cancer in the family? The illness declines like the animal: raka.
- `wyw-11` [W gabinecie] Czy ból **promieniuje** do ręki albo do żuchwy? ✗ promieniują, promieniuję, promieniować
  - pytania o ból: „Promieniować” to rozchodzić się. Żuchwa to dolna szczęka. / Does the pain spread to your arm or jaw?
- `wyw-12` [W gabinecie] Jak **silny** jest ból w skali od zera do dziesięciu? (silny) ✗ silna, silne, silnie
  - przymiotnik + rodzaj: „Ból” jest męski, więc „silny”. / How strong is the pain from 0 to 10?
- `wyw-13` [W gabinecie] Kiedy **zaczęły** się te objawy? ✗ zaczęli, zaczęła, zaczął
  - liczba mnoga: -ły czy -li?: Objawy to rzeczy, więc „zaczęły”. „Zaczęli” jest tylko dla osób. / When did these symptoms start? -li is only for people.
- `wyw-14` [W gabinecie] Ile papierosów dziennie pan **pali**? ✗ palisz, palą, palić
  - pan, pani + 3. osoba: On pali, więc także: pan pali. / How many cigarettes a day do you smoke?
- `wyw-15` [W gabinecie] Kiedy miała pani ostatnią **miesiączkę**? (miesiączka) ✗ miesiączka, miesiączką, miesiączce
  - mieć + biernik: Miała co? Miesiączkę. Wiele pacjentek powie „okres”. / When was your last period? Many patients will say “okres”.
- `wyw-16` [W gabinecie] Czy jest pani w **ciąży**? (ciąża) ✗ ciążę, ciąża, ciążą
  - w + miejscownik: W czym? W ciąży. Po „ż” piszemy -y. / Are you pregnant?
- `wyw-17` [Nagły przypadek] Czy stracił pan **przytomność**? (przytomność) ✗ przytomnością, przytomnościę, przytomnościami
  - biernik: -ść bez zmian: Słowa na -ść nie zmieniają się w bierniku. / Did you lose consciousness? Words in -ść don’t change here.
- `wyw-18` [W gabinecie] Zadam pani kilka **pytań**. (pytanie) ✗ pytania, pytaniami, pytanie
  - ilość → dopełniacz: Kilka czego? Pytań. „Kilka” działa jak pięć. / I’ll ask you a few questions. Kilka works like 5.
- `wyw-19` [W gabinecie] „Na co się pani leczy?” To pytanie o **choroby przewlekłe** ✗ ulubionego lekarza, cenę leków, termin wizyty
  - zwroty: wywiad: Tak naturalnie pytamy o choroby, które ktoś ma od dawna. / What are you being treated for? It asks about chronic conditions.
- `wyw-20` [W gabinecie] Czy ma pan **gorączkę**? (gorączka) ✗ gorączka, gorączki, gorączką
  - mieć + biernik: Ma co? Gorączkę. / Do you have a fever?
- `wyw-21` [W gabinecie] Od kiedy ma pani tę **wysypkę**? (wysypka) ✗ wysypką, wysypki, wysypka
  - mieć + biernik: Ma co? Tę wysypkę. / How long have you had this rash?
- `wyw-22` [W gabinecie] Czy choruje pani na **cukrzycę**? (cukrzyca) ✗ cukrzyca, cukrzycy, cukrzycą
  - chorować na + biernik: Na co? Na cukrzycę. Starsi pacjenci mówią czasem „na cukier”. / Do you have diabetes? Older patients may call it “cukier”.
- `wyw-23` [W gabinecie] Czy miał pan kiedyś zawał **serca**? (serce) ✗ serce, sercu, sercem
  - dopełniacz: Zawał czego? Serca. A udar dotyczy mózgu. / Have you ever had a heart attack? Udar = a stroke.
- `wyw-24` [W gabinecie] Czy boli **pana** głowa? {Pytasz mężczyznę.} ✗ pan, panu, panem
  - boli kogo?: Boli kogo? Pana. / Does your head hurt? Accusative: pana.
- `wyw-25` [W gabinecie] Czy ma pani problemy ze **snem**? (sen) ✗ sen, snu, senem
  - z (z czym?) + narzędnik: Problemy z czym? Ze snem. „E” wypada: sen, snem. / Do you have trouble sleeping?
- `wyw-26` [W gabinecie] Czy ma pan trudności z **oddychaniem**? (oddychanie) ✗ oddychanie, oddychania, oddychaniu
  - z (z czym?) + narzędnik: Trudności z czym? Z oddychaniem. / Do you have trouble breathing?

### Znajdź błąd

- `wyw-27` [W gabinecie] ✗ Co pana dolega? → pana → **panu**
  - dolega komu?: Co panu dolega, ale co pana boli. / Dolega panu; boli pana.
- `wyw-28` [W gabinecie] ✗ Czy pan bierzesz leki na serce? → bierzesz → **bierze**
  - pan, pani + 3. osoba: „Pan bierzesz” brzmi niegrzecznie. Mówimy „pan bierze”. / Pan with a “ty” verb sounds rude. Use bierze.
- `wyw-29` [W gabinecie] ✗ Czy pani miałaś kiedyś operację? → miałaś → **miała**
  - czas przeszły: miała pani: Ty miałaś, ale pani miała. / With pani, drop the “ty” ending.
- `wyw-30` [W gabinecie] ✗ Co pani najbardziej boli? {Pytasz kobietę.} → pani → **panią**
  - boli kogo?: Boli kogo? Panią. / Accusative: panią.
- `wyw-31` [W gabinecie] ✗ Czy jest pan uczulony na penicylina? → penicylina → **penicylinę**
  - uczulony na + biernik: Uczulony na co? Na penicylinę. / Uczulony na takes the accusative.
- `wyw-32` [W gabinecie] ✗ Kiedy zaczęli się bóle głowy? → zaczęli → **zaczęły**
  - liczba mnoga: -ły czy -li?: Bóle to nie osoby, więc „zaczęły się”. / When did the headaches start? Not people, so -ły.

### Dlaczego tak?

- `wyw-33` [W gabinecie] Czy brała pani dziś leki? Dlaczego „brała”? **Rozmawiasz z kobietą o przeszłości.** ✗ „Leki” to liczba mnoga. ✗ Pytasz o jutro.
  - czas przeszły: brała pani: Brał pan, brała pani, brali państwo. / For a couple or a family: brali państwo.
- `wyw-34` [W gabinecie] Co panu dolega i od kiedy pana boli? Dlaczego raz „panu”, a raz „pana”? **Dolega komu, ale boli kogo.** ✗ „Panu” jest po prostu grzeczniejsze. ✗ „Pana” mówimy tylko do starszych.
  - dolega komu? boli kogo?: Celownik po „dolega”, biernik po „boli”. Do kobiety: pani dolega, panią boli. / Dative after dolega, accusative after boli.

### Posortuj

- `wyw-35` [W gabinecie] O co pytasz? **ból**: Gdzie boli?, Od kiedy?; **leki**: Co pan bierze?, Jaka dawka?; **nałogi**: Czy pan pali?, Ile pan pije?
  - zwroty: wywiad: „Nałogi” to na przykład palenie i alkohol. „Dawka” to ilość leku. / Nałogi = habits like smoking and alcohol; dawka = dose.
- `wyw-36` [W gabinecie] Mówisz do dziecka czy do dorosłej pacjentki? **do dziecka**: Co cię boli?, Otwórz buzię., Pokaż gardło.; **do dorosłej**: Co panią boli?, Proszę otworzyć usta., Proszę pokazać gardło.
  - ty czy pani?: Do dzieci mówimy na „ty”, a do dorosłych „pan” i „pani”. / Children get “ty”; adults always get pan or pani.

### Historia

- `wyw-37` [Nagły przypadek] **Dyżur doktora Tygrysa**: Tygrys: Dzień dobry, co **panu** dolega? Pacjent: Boli mnie w klatce piersiowej. Tygrys: Od **kiedy**? Pacjent: Od godziny. Tygrys: Czy ból **promieniuje** do ręki? Pacjent: Tak, do lewej. Tygrys: Czy **miał** pan kiedyś zawał? Pacjent: Nie, ale biorę leki na **nadciśnienie**.
  - panu ✗ pana, pan: Dolega komu? Panu. / Dative after dolega.
  - kiedy ✗ kiedyś, gdzie: „Od kiedy?” pyta o początek. / Since when?
  - promieniuje ✗ promieniują, promieniować: Jeden ból promieniuje. / Does it spread?
  - miał ✗ miałeś, miała: Do mężczyzny: miał pan. / To a man: miał pan.
  - nadciśnienie ✗ nadciśnieniem, nadciśnieniu: Leki na co? Na nadciśnienie. / Medicine for high blood pressure.
  - wywiad: ból: Gdzie, od kiedy, dokąd promieniuje i co było wcześniej. / Where, since when, does it spread, and past history.
- `wyw-38` [W gabinecie] **Nowa pacjentka**: Tygrys: Zadam pani kilka **pytań**. Czy jest pani na coś **uczulona**? Pacjentka: Na penicylinę. Tygrys: Na co się pani **leczy**? Pacjentka: Na cukrzycę. Tygrys: Czy **brała** pani dziś leki? Pacjentka: Tak, rano. Tygrys: Czy miała pani kiedyś **operację**?
  - pytań ✗ pytania, pytaniami: Kilka czego? Pytań. / Genitive plural after kilka.
  - uczulona ✗ uczulony, uczulone: Do kobiety: uczulona. / Feminine for a woman.
  - leczy ✗ leczysz, leczyć: Pani leczy się, tak jak ona. / Same form as “she”.
  - brała ✗ brałaś, brał: Do kobiety: brała pani. / To a woman: brała pani.
  - operację ✗ operacja, operacją: Miała co? Operację. / Accusative after mieć.
  - wywiad: choroby i leki: Uczulenia, choroby, leki, operacje: stały plan wywiadu. / Allergies, conditions, medicines, surgeries.

## Badanie · The physical exam (Figa, 37)

Polecenie do pacjenta to „proszę” i forma podstawowa czasownika: „proszę oddychać”, nigdy „proszę oddychaj”. Gdy mówisz, co robisz: badasz kogo (pana, panią), ale mierzysz ciśnienie komu (panu, pani).

*Give instructions with “proszę” plus the infinitive, never “proszę oddychaj”. When you say what you’re doing: you examine pana / panią (accusative), but take blood pressure for panu / pani (dative).*

Imię: Figa, Figi, Fidze, Figę, Figą, Fidze, Figo!

| Po polsku | Po angielsku |
|---|---|
| Zbadam pana / panią. | I’m going to examine you. |
| Zmierzę panu / pani ciśnienie. | I’ll take your blood pressure. |
| Pobiorę panu / pani krew. | I’ll draw some blood. |
| Proszę się położyć na plecach. | Please lie on your back. |
| Proszę wziąć głęboki wdech. | Take a deep breath in. |
| Proszę wstrzymać oddech. | Hold your breath. |
| Proszę podwinąć rękaw. | Roll up your sleeve. |
| Proszę rozluźnić brzuch. | Relax your stomach. |
| Czy boli, kiedy naciskam? | Does it hurt when I press? |
| Poczuje pan lekkie ukłucie. | You’ll feel a small prick. |

- Figa mierzy pacjentowi ciśnienie.
- Pacjentka rozmawia z Figą.
- Figa bada małą pacjentkę.

### Kiedy tego używamy?

- **Zanim dotkniesz pacjenta** (Before you touch the patient): „Teraz panią zbadam, dobrze?” Powiedz, co zrobisz, i poczekaj na zgodę. / Say what you’re about to do and wait for a yes.
- **Osłuchiwanie** (Listening to the chest): „Proszę głęboko oddychać ustami.” „Osłuchać” to zbadać stetoskopem. / Osłuchać = to listen with a stethoscope.
- **Pobieranie krwi** (Drawing blood): „Proszę zacisnąć pięść. Poczuje pan lekkie ukłucie.” Uprzedź pacjenta, zanim zaboli. / Warn the patient before it hurts.
- **Badanie brzucha** (Examining the abdomen): „Proszę zgiąć kolana. Czy tu boli?” Pytaj po każdym naciśnięciu. / Ask each time you press.
- **Po badaniu** (After the exam): „Dziękuję, może się pan ubrać.” Do kobiety: „może się pani ubrać”. / You can get dressed now.

### English guide

**Giving instructions.** Use proszę plus the basic form of the verb, the one in the dictionary. It’s polite and works for everyone. Don’t mix it with a command: proszę oddychaj is wrong.

- Proszę usiąść. = Please sit down.
- Proszę się położyć na plecach. = Please lie on your back.
- Proszę nie oddychać. = Please don’t breathe.

**Saying what you’re about to do.** If you act on the patient directly, use the accusative: pana, panią. If you do something for them, use the dative: panu, pani.

- Zbadam pana. Zbadam panią. = I’m going to examine you. (man / woman)
- Zmierzę panu ciśnienie. Zmierzę pani ciśnienie. = I’ll take your blood pressure. (man / woman)
- Pobiorę panu krew. = I’ll draw some blood. (man)

**Chest and breathing.** Wdech is a breath in and wydech is a breath out. Posłucham takes the genitive.

- Posłucham płuc. = I’ll listen to your lungs.
- Proszę wziąć głęboki wdech. = Take a deep breath in.
- Proszę wstrzymać oddech. = Hold your breath.
- Proszę zakaszleć. = Please cough.

**Abdomen, eyes and movement.** Ask as you go, and show the movement if the patient hesitates.

- Proszę rozluźnić brzuch. = Relax your stomach.
- Czy boli, kiedy naciskam? = Does it hurt when I press?
- Proszę patrzeć na mój palec. = Look at my finger.
- Proszę zgiąć nogę. = Bend your leg.

**Drawing blood.** Na czczo means fasting. Warn the patient before the needle.

- Czy jest pan na czczo? = Have you had nothing to eat?
- Proszę podwinąć rękaw i zacisnąć pięść. = Roll up your sleeve and make a fist.
- Poczuje pan lekkie ukłucie. = You’ll feel a small prick.

**With children.** With a child you can use ty and simple commands, and gentler words such as buzia and brzuszek.

- Otwórz buzię. = Open your mouth.
- Oddychaj głęboko. = Breathe deeply.
- Pokaż, gdzie boli brzuszek. = Show me where your tummy hurts.


### Wybierz formę

- `bad-01` [W gabinecie] Teraz zbadam **panią**. {Badasz kobietę.} ✗ pani, paniom, pana
  - zbadać kogo?: Zbadam kogo? Panią. To biernik. / I’ll examine you now. Accusative: panią.
- `bad-02` [W gabinecie] Zmierzę **panu** ciśnienie. {Twój pacjent to mężczyzna.} ✗ pan, panem, panią
  - zmierzyć komu?: Zmierzę ciśnienie komu? Panu. To celownik. / I’ll take your blood pressure. Dative: panu.
- `bad-03` [W gabinecie] Proszę wziąć głęboki **wdech**. ✗ wydech, kaszel, puls
  - słownictwo: oddech: „Wdech” to powietrze do środka, a „wydech” na zewnątrz. / Wdech = breath in, wydech = breath out.
- `bad-04` [W gabinecie] Proszę **wstrzymać** oddech. ✗ wstrzymaj, wstrzyma, wstrzymał
  - proszę + bezokolicznik: Po „proszę” jest forma podstawowa. „Wstrzymaj” mówimy do dziecka, bez „proszę”. / Hold your breath. Don’t mix proszę with the “ty” command.
- `bad-05` [W gabinecie] Pobiorę krew, więc proszę **podwinąć** rękaw. ✗ zapiąć, uszyć, wyprać
  - słownictwo: polecenia: „Podwinąć” to odsłonić rękę, zwijając rękaw do góry. / Podwinąć rękaw = to roll up a sleeve.
- `bad-06` [W gabinecie] Proszę się **położyć** na plecach. ✗ położy, połóż, położył
  - proszę + bezokolicznik: Proszę co zrobić? Położyć się. / Please lie on your back.
- `bad-07` [W gabinecie] Proszę rozebrać się do **pasa**. (pas) ✗ pas, pasem, pasie
  - do + dopełniacz: Do pasa, czyli bez ubrania na górze. / Please undress to the waist.
- `bad-08` [W gabinecie] Proszę szeroko otworzyć **usta**. (usta) ✗ ust, ustami, ustach
  - biernik: rzecz bez zmian: Otworzyć co? Usta. Do dziecka powiesz „buzię”. / Open wide, please. With kids, say buzię.
- `bad-09` [W gabinecie] Czy boli, kiedy **naciskam** tutaj? {To ty badasz brzuch.} ✗ naciskać, naciskasz, naciskają
  - czasownik: ja: Ja naciskam. Tak pytasz podczas badania brzucha. / Does it hurt when I press here?
- `bad-10` [W gabinecie] Teraz posłucham **płuc**. (płuca) ✗ płuca, płucami, płucach
  - słuchać + dopełniacz: „Słuchać” łączy się z dopełniaczem: płuc, serca. / I’ll listen to your lungs. Słuchać takes the genitive.
- `bad-11` [W gabinecie] Proszę **rozluźnić** brzuch. ✗ rozluźnij, rozluźnia, rozluźniła
  - proszę + bezokolicznik: „Rozluźnić” to przestać napinać mięśnie. / Relax your stomach. The opposite is napiąć, to tense.
- `bad-12` [W gabinecie] To może trochę **zaboleć**. ✗ zaboli, zabolało, boli
  - móc + bezokolicznik: Po „może” jest forma podstawowa: zaboleć. / This might hurt a little.
- `bad-13` [W gabinecie] Poczuje pani lekkie **ukłucie**. (ukłucie) ✗ ukłuciem, ukłuciu, ukłucię
  - biernik: nijakie bez zmian: Poczuje co? Ukłucie. Tak uprzedzasz przed igłą. / You’ll feel a small prick.
- `bad-14` [W gabinecie] Proszę stanąć na **wadze**. (waga) ✗ wagie, wagi, wagą
  - g → dz: Jak noga i nodze: waga → na wadze. / Please step on the scale. G becomes dz.
- `bad-15` [W gabinecie] Pobiorę **pani** krew do badania. {Twoja pacjentka to kobieta.} ✗ panią, paniom, panie
  - pobrać komu?: Pobiorę krew komu? Pani. Tak jak: zmierzę pani ciśnienie. / I’ll draw some blood. Dative: pani.
- `bad-16` [W gabinecie] „Osłuchać” pacjenta to zbadać go **stetoskopem**. ✗ młotkiem, termometrem, lusterkiem
  - słownictwo: badanie: Osłuchać płuca i serce. Pacjenci mówią „słuchawkami”. / Patients often call a stethoscope “słuchawki”.
- `bad-17` [W gabinecie] Proszę patrzeć na mój **palec**. (palec) ✗ palca, palcem, palcu
  - patrzeć na + biernik: Patrzeć na co? Na palec, bez zmian. / Follow my finger with your eyes.
- `bad-18` [W gabinecie] Ciśnienie 130/80 to „sto trzydzieści **na** osiemdziesiąt”. ✗ do, z, od
  - jak czytać wyniki: Ciśnienie czytamy z „na”: sto trzydzieści na osiemdziesiąt. / 130 over 80: “over” is na.
- `bad-19` [W gabinecie] Proszę się położyć na lewym **boku**. (bok) ✗ bokiem, bok, bokie
  - miejscownik: -u po k: Na czym? Na lewym boku. / Lie on your left side, please.
- `bad-20` [W gabinecie] Proszę oddychać **ustami**. (usta) ✗ usta, ustach, ustom
  - czym? narzędnik bez „z”: Oddychać czym? Ustami albo nosem. / Breathe through your mouth. No preposition needed.
- `bad-21` [W gabinecie] Czy mogę **pana** zbadać? {Badasz mężczyznę.} ✗ pan, panu, panem
  - zbadać kogo?: Zbadać kogo? Pana. / May I examine you? Accusative: pana.
- `bad-22` [W gabinecie] Proszę zacisnąć prawą **pięść**. (pięść) ✗ pięścią, pięści, pięścę
  - biernik: -ść bez zmian: Zacisnąć co? Pięść, bez zmian. / Make a fist with your right hand.
- `bad-23` [W gabinecie] Proszę dotknąć palcem **nosa**. (nos) ✗ nos, nosu, nosem
  - dotknąć + dopełniacz: „Dotknąć” łączy się z dopełniaczem: nosa. / Touch your nose with your finger. Dotknąć takes the genitive.
- `bad-24` [W gabinecie] Zrobimy pani badanie **krwi**. (krew) ✗ krew, krewi, krwią
  - dopełniacz: Badanie czego? Krwi. „E” wypada: krew, krwi. / We’ll do a blood test. The e drops out.
- `bad-25` [W gabinecie] Proszę przez chwilę nie **oddychać**. (oddychać) ✗ oddychaj, oddycha, oddychanie
  - proszę + bezokolicznik: Także po „proszę nie” jest forma podstawowa. / Please don’t breathe for a moment.

### Znajdź błąd

- `bad-26` [W gabinecie] ✗ Proszę oddychaj głęboko. → oddychaj → **oddychać**
  - proszę + bezokolicznik: Dorosły: proszę oddychać. Dziecko: oddychaj głęboko. / Adults: proszę oddychać. Children: oddychaj.
- `bad-27` [W gabinecie] ✗ Teraz zbadam pani. → pani → **panią**
  - zbadać kogo?: Zbadam kogo? Panią. / Accusative: panią.
- `bad-28` [W gabinecie] ✗ Zmierzę panią ciśnienie. → panią → **pani**
  - zmierzyć komu?: Zmierzę ciśnienie komu? Pani. / Dative: pani.
- `bad-29` [W gabinecie] ✗ Proszę otworzy usta. → otworzy → **otworzyć**
  - proszę + bezokolicznik: Po „proszę” jest forma podstawowa: otworzyć. / Infinitive after proszę.
- `bad-30` [W gabinecie] ✗ Teraz posłucham serce. → serce → **serca**
  - słuchać + dopełniacz: Słuchać czego? Serca. Ale: osłuchać serce. / Słuchać takes the genitive; osłuchać takes the accusative.
- `bad-31` [W gabinecie] ✗ Proszę podnieść prawy rękę. → prawy → **prawą**
  - biernik: przymiotnik: Ręka jest żeńska: prawą rękę. / Raise your right arm. Ręka is feminine.

### Dlaczego tak?

- `bad-32` [W gabinecie] Zbadam panią i zmierzę pani ciśnienie. Dlaczego raz „panią”, a raz „pani”? **Badasz kogo, a mierzysz ciśnienie komu.** ✗ Mowa o dwóch różnych pacjentkach. ✗ „Panią” mówimy do młodszych kobiet.
  - kogo? czy komu?: Do mężczyzny: zbadam pana i zmierzę panu ciśnienie. / For a man: zbadam pana, zmierzę panu ciśnienie.
- `bad-33` [W gabinecie] Proszę powoli wstać. Dlaczego „wstać”, a nie „wstań”? **Do pana i pani mówimy „proszę” i formę podstawową.** ✗ „Wstań” to czas przeszły. ✗ Pacjent już stoi.
  - proszę + bezokolicznik: „Wstań” jest dla dzieci i osób, z którymi jesteś na „ty”. / Wstań is for children and people you’re on “ty” terms with.

### Posortuj

- `bad-34` [W gabinecie] Pacjent to mężczyzna. „Pana” czy „panu”? **pana**: zbadam …, osłucham …, co … boli?; **panu**: co … dolega?, zrobię … zastrzyk, przepiszę … lek
  - kogo? czy komu?: Zbadam pana, ale zrobię panu zastrzyk. Zastrzyk to lek podany igłą. / Accusative: what happens to him. Dative: what you do for him.
- `bad-35` [W gabinecie] Co badasz tym poleceniem? **płuca**: Proszę zakaszleć., Proszę wziąć wdech.; **oczy**: Proszę patrzeć w górę., Proszę nie mrugać.; **kolano**: Proszę zgiąć nogę., Proszę kucnąć.
  - słownictwo: polecenia: „Mrugać” to szybko zamykać oczy, a „kucnąć” to zejść nisko na zgiętych nogach. / Zakaszleć = to cough, mrugać = to blink, kucnąć = to squat.

### Historia

- `bad-36` [W gabinecie] **Figa bada pacjentkę**: Figa: Zaraz **panią** zbadam. Proszę **usiąść**. Pacjentka: Tutaj? Figa: Tak. Proszę wziąć głęboki **wdech** i wstrzymać oddech. Dziękuję. Pacjentka: Czy coś słychać? Figa: Płuca są **czyste**. Teraz zmierzę **pani** ciśnienie.
  - panią ✗ pani, paniom: Zbadam kogo? Panią. / Accusative.
  - usiąść ✗ usiądź, usiadła: Proszę i forma podstawowa. / Please sit down: infinitive.
  - wdech ✗ wydech, puls: Bierzemy wdech. / A breath in.
  - czyste ✗ czyści, czysta: Płuca to rzeczy, w liczbie mnogiej: czyste. / Your lungs are clear.
  - pani ✗ panią, panie: Zmierzę komu? Pani. / Dative.
  - badanie: Mów pacjentce, co robisz, krok po kroku. / Tell her what you’re doing, step by step.
- `bad-37` [Na dyżurze] **Pobieranie krwi**: Figa: Dzień dobry, pobiorę **panu** krew. Czy jest pan na **czczo**? Pacjent: Tak, nic nie jadłem. Figa: Proszę podwinąć **rękaw** i zacisnąć **pięść**. Pacjent: Boję się igieł. Figa: Proszę nie **patrzeć**. Lekkie ukłucie i gotowe!
  - panu ✗ pan, panem: Pobiorę komu? Panu. / Dative.
  - czczo ✗ głodny, śniadanie: „Na czczo” znaczy z pustym żołądkiem. / Na czczo = on an empty stomach, fasting.
  - rękaw ✗ rękawa, rękawem: Podwinąć co? Rękaw. / Accusative; a thing doesn’t change.
  - pięść ✗ pięścią, pięściami: Zacisnąć co? Pięść. / Make a fist.
  - patrzeć ✗ patrz, patrzy: Po „proszę nie” jest forma podstawowa. / Don’t look: infinitive.
  - badanie krwi: Uprzedzaj i uspokajaj: krótkie zdania z „proszę”. / Warn and reassure with short “proszę” sentences.

## Diagnoza i leczenie · Diagnosis and treatment (Mięta, 38)

Przepisujesz lek komu: panu albo pani. Kierujesz kogo: pana albo panią, do lekarza (dopełniacz) albo na badanie (biernik). „Przez tydzień” mówi, jak długo, a „za tydzień” mówi, kiedy.

*You prescribe for panu / pani (dative). You refer pana / panią (accusative): do a specialist (genitive), or na a test (accusative). Przez tydzień = for a week; za tydzień = in a week. The doses here are sample sentences, not medical guidance.*

Imię: Mięta, Mięty, Mięcie, Miętę, Miętą, Mięcie, Mięto!

| Po polsku | Po angielsku |
|---|---|
| Ma pan / pani zapalenie płuc. | You have pneumonia. |
| Wyniki są w normie. | Your results are normal. |
| Przepiszę panu / pani lek. | I’ll prescribe you a medicine. |
| Wypiszę receptę. | I’ll write a prescription. |
| dwa razy dziennie, przez 7 dni | twice a day, for 7 days |
| przed jedzeniem, po jedzeniu | before food, after food |
| Skieruję pana do kardiologa. | I’ll refer you to a cardiologist. |
| Skieruję panią na prześwietlenie. | I’ll send you for an X-ray. |
| skutki uboczne | side effects |
| Proszę przyjść na kontrolę. | Please come back for a follow-up. |
| Proszę nie odstawiać leku. | Please don’t stop taking it. |

- Mięta wypisuje receptę.
- Pacjent dziękuje Mięcie.
- Pacjentka wróci do Mięty za tydzień.

### Kiedy tego używamy?

- **Gdy omawiasz wyniki** (Going over results): „Wyniki są w normie, ale poziom cukru jest trochę za wysoki.” „W normie” uspokaja lepiej niż „negatywne”. / Patients may misread “negatywny”. “W normie” is clearer.
- **Gdy wypisujesz receptę** (Prescribing): „Proszę brać jedną tabletkę dwa razy dziennie, po jedzeniu.” Ile, jak często, kiedy i jak długo. / How much, how often, when, and for how long.
- **Gdy kierujesz dalej** (Referring): „Skieruję panią do okulisty.” Do lekarza, ale na badanie. / Do a doctor, but na a test.
- **Gdy ostrzegasz** (Safety-netting): „Jeśli pojawi się duszność, proszę od razu wezwać pogotowie.” Po „jeśli” mówimy tu o przyszłości: pojawi się. / After jeśli, use the future: pojawi się.
- **Gdy sprawdzasz zrozumienie** (Teach-back): „Czy może mi pan powtórzyć, jak brać ten lek?” To grzeczny sposób, żeby się upewnić. / A polite way to check understanding.

### English guide

**Explaining what’s wrong.** Use plain words. “Inflammation of…” is zapalenie plus the genitive. For good news, w normie is clearer than negatywny, which patients may take as bad.

- Ma pan zapalenie płuc. = You have pneumonia.
- Pani wyniki są w normie. = Your results are normal.
- Poziom cukru jest za wysoki. = Your blood sugar is too high.

**Prescribing.** You prescribe something for someone, so the patient is dative. The medicine is accusative, and what it’s for comes after na. A prescription is recepta; przepis is a cooking recipe.

- Przepiszę panu antybiotyk. = I’ll prescribe you an antibiotic. (man)
- Przepiszę pani lek na ból. = I’ll prescribe you something for the pain. (woman)
- Wypiszę receptę. = I’ll write a prescription.

**How much and how often.** Say the amount, how often, when and for how long. Tablets are counted like anything else: jedną tabletkę, dwie tabletki, pięć tabletek. The doses here are only language examples.

- jedną tabletkę dwa razy dziennie = one tablet twice a day
- co osiem godzin = every eight hours
- przed jedzeniem, po jedzeniu = before food, after food

**Przez or za.** These two are easy to mix up. Przez is how long something lasts. Za is how far in the future something happens.

- Proszę brać lek przez tydzień. = Take the medicine for a week.
- Proszę wrócić za tydzień. = Come back in a week.

**Referring.** You refer the patient directly, so use the accusative, pana or panią. Then do plus the genitive for a doctor, or na plus the accusative for a test.

- Skieruję pana do kardiologa. = I’ll refer you to a cardiologist.
- Skieruję panią na prześwietlenie. = I’ll send you for an X-ray.

**Warnings and checking.** For “if”, use jeśli with the future tense. Then ask the patient to repeat the plan, which works better than asking whether they understand.

- Jeśli pojawi się duszność, proszę wezwać pogotowie. = If you become short of breath, call an ambulance.
- Proszę nie odstawiać leku. = Please don’t stop taking the medicine.
- Czy może mi pan powtórzyć, jak brać ten lek? = Can you tell me how you’ll take this medicine?


### Wybierz formę

- `lec-01` [W gabinecie] Ma pan zapalenie **płuc**. (płuca) ✗ płuca, płucami, płucach
  - dopełniacz: Zapalenie czego? Płuc. Tak samo: zapalenie ucha. / You have pneumonia: inflammation of what? Genitive.
- `lec-02` [W gabinecie] Przepiszę **panu** syrop na kaszel. {Twój pacjent to mężczyzna.} ✗ pan, panem, panią
  - przepisać komu?: Przepiszę komu? Panu. To celownik. / I’ll prescribe you a cough syrup. Dative: panu.
- `lec-03` [W gabinecie] Skieruję **panią** do specjalisty. {Twoja pacjentka to kobieta.} ✗ pani, paniom, pana
  - skierować kogo?: Skieruję kogo? Panią. To biernik. / I’ll refer you to a specialist. Accusative: panią.
- `lec-04` [W gabinecie] Powinien pan pójść do **kardiologa**. (kardiolog) ✗ kardiolog, kardiologu, kardiologiem
  - do + dopełniacz: Do kogo? Do kardiologa. / You should see a cardiologist.
- `lec-05` [W gabinecie] Skieruję pana na **tomografię**. (tomografia) ✗ tomografia, tomografii, tomografią
  - skierować na + biernik: Na jakie badanie? Na tomografię, na USG, na prześwietlenie. / I’ll send you for a CT scan. Na + accusative.
- `lec-06` [W gabinecie] Proszę brać ten lek trzy **razy** dziennie. (raz) ✗ raz, razów, razem
  - ile razy?: Raz dziennie, dwa razy, trzy razy dziennie. / Three times a day.
- `lec-07` [W gabinecie] Proszę brać tabletki przez siedem **dni**. (dzień) ✗ dnia, dzień, dniów
  - 5 i więcej → dopełniacz: Siedem dni. „Przez” mówi, jak długo. / For seven days.
- `lec-08` [W gabinecie] Proszę wrócić za dwa **tygodnie**. (tydzień) ✗ tygodni, tydzień, tygodniach
  - 2, 3, 4 → liczba mnoga: Dwa, trzy, cztery tygodnie, ale pięć tygodni. / Come back in two weeks. Za + time = in.
- `lec-09` [W gabinecie] Ten lek bierze się po **jedzeniu**. (jedzenie) ✗ jedzenie, jedzenia, jedzeniem
  - po + miejscownik: Po jedzeniu, ale przed jedzeniem. / After food: po + locative.
- `lec-10` [W gabinecie] Pani wyniki są w **normie**. (norma) ✗ normę, norma, normą
  - w + miejscownik: „W normie” znaczy, że wszystko jest dobrze. / Your results are normal.
- `lec-11` [W gabinecie] Podejrzewam **złamanie**. (złamanie) ✗ złamaniem, złamaniu, złamanię
  - biernik: nijakie bez zmian: Podejrzewam co? Złamanie. Prześwietlenie to pokaże. / I suspect a fracture.
- `lec-12` [W gabinecie] Jeśli **pojawi się** gorączka, proszę zadzwonić. ✗ pojawiła się, pojawić się, pojawił się
  - jeśli + przyszłość: Mówisz o tym, co dopiero może się stać: pojawi się. / If a fever develops, please call. Polish uses the future here.
- `lec-13` [W gabinecie] Proszę nie **odstawiać** tego leku bez rozmowy ze mną. ✗ odstawia, odstaw, odstawiała
  - proszę + bezokolicznik: „Odstawić lek” to przestać go brać. / Please don’t stop taking it without talking to me.
- `lec-14` [W gabinecie] Czy ma pani jakieś **pytania**? (pytania) ✗ pytań, pytaniami, pytaniach
  - mieć + biernik: Ma pytania, ale nie ma pytań. / Do you have any questions?
- `lec-15` [W gabinecie] Operacja będzie **konieczna**. (konieczny) ✗ konieczny, konieczne
  - przymiotnik + rodzaj: „Operacja” jest żeńska, więc „konieczna”. To znaczy: trzeba ją zrobić. / Surgery will be necessary.
- `lec-16` [W gabinecie] Jak powiesz prościej: „hipertensja”? **wysokie ciśnienie** ✗ wysoka gorączka, wysoki cukier, szybki puls
  - prosty język: Pacjent lepiej zrozumie „wysokie ciśnienie” albo „nadciśnienie”. / Use plain words: high blood pressure.
- `lec-17` [Nagły przypadek] Założę panu trzy **szwy**. (szew) ✗ szwów, szew, szwami
  - 2, 3, 4 → liczba mnoga: Trzy szwy, ale pięć szwów. „E” wypada: szew, szwy. / I’ll put in three stitches.
- `lec-18` [W gabinecie] „Zwolnienie” dla pacjenta to dokument do **pracy**. ✗ apteki, szpitala, banku
  - słownictwo: dokumenty: Pacjent zapyta: „Czy dostanę zwolnienie?”, a w Polsce też: „L4”. / A sick note for work. In Poland patients may call it “L4”.
- `lec-19` [W gabinecie] Proszę brać jedną **tabletkę** rano. (tabletka) ✗ tabletką, tabletka, tabletki
  - biernik: -a → -ę: Brać co? Tabletkę. / One tablet in the morning.
- `lec-20` [W gabinecie] Proszę pić dużo **wody**. (woda) ✗ wodę, woda, wodą
  - ilość → dopełniacz: Dużo czego? Wody. / Drink plenty of water.
- `lec-21` [W gabinecie] Ten lek bierze się przed **jedzeniem**. (jedzenie) ✗ jedzenie, jedzenia, jedzeniu
  - przed + narzędnik: Przed czym? Przed jedzeniem. / Before food: przed + instrumental.
- `lec-22` [W gabinecie] Zapraszam panią na następną **kontrolę**. (kontrola) ✗ kontrolą, kontroli, kontrola
  - na + biernik: Na co? Na kontrolę, czyli wizytę sprawdzającą. / Kontrola = a follow-up visit.
- `lec-23` [W gabinecie] Zalecam dietę bez **soli**. (sól) ✗ sól, sóli, solą
  - bez + dopełniacz: Bez czego? Bez soli. „Ó” zmienia się w „o”. / I recommend a salt-free diet.
- `lec-24` [W gabinecie] Ma pani za wysoki poziom **cukru**. (cukier) ✗ cukier, cukra, cukrem
  - dopełniacz: Poziom czego? Cukru. / Your blood sugar is too high.

### Znajdź błąd

- `lec-25` [W gabinecie] ✗ Przepiszę panią tabletki na ból. → panią → **pani**
  - przepisać komu?: Przepiszę komu? Pani. Skieruję kogo? Panią. / Prescribe takes the dative: pani.
- `lec-26` [W gabinecie] ✗ Proszę bierze ten lek wieczorem. → bierze → **brać**
  - proszę + bezokolicznik: Po „proszę” jest forma podstawowa: brać. / Infinitive after proszę.
- `lec-27` [W gabinecie] ✗ Proszę wrócić za trzy tygodni. → tygodni → **tygodnie**
  - 2, 3, 4 → liczba mnoga: Trzy tygodnie, ale sześć tygodni. / 2-4 tygodnie, 5 and up tygodni.
- `lec-28` [W gabinecie] ✗ Skieruję pana na prześwietleniem. → prześwietleniem → **prześwietlenie**
  - skierować na + biernik: Na co? Na prześwietlenie, bez zmian. / Accusative; neuter words don’t change.
- `lec-29` [W gabinecie] ✗ Wypiszę panu przepis na antybiotyk. → przepis → **receptę**
  - recepta czy przepis?: Przepis jest na ciasto, a recepta na lek. / Przepis is a cooking recipe. A prescription is recepta.
- `lec-30` [W gabinecie] ✗ W opakowaniu jest dziesięć tabletki. → tabletki → **tabletek**
  - 5 i więcej → dopełniacz: Dwie tabletki, ale dziesięć tabletek. / From 5 up: tabletek.
- `lec-31` [W gabinecie] ✗ To jest maść na bólu pleców. → bólu → **ból**
  - lek na + biernik: Maść na co? Na ból. Maść to gęsty lek na skórę. / An ointment for back pain: na + accusative.

### Dlaczego tak?

- `lec-32` [W gabinecie] Proszę brać lek przez tydzień i wrócić za miesiąc. Czym różnią się „przez” i „za”? **„Przez” mówi, jak długo, a „za” mówi, kiedy.** ✗ Znaczą dokładnie to samo. ✗ „Za” znaczy tu „z tyłu”.
  - przez czy za?: Przez tydzień = siedem dni leczenia. Za miesiąc = data wizyty. / Przez = for a week; za = in a month. Mixing them up can change a treatment.
- `lec-33` [W gabinecie] Skieruję panią do okulisty na badanie wzroku. Dlaczego raz „do”, a raz „na”? **Idzie się do lekarza, ale na badanie.** ✗ „Na” jest tylko dla kobiet. ✗ „Do” używamy tylko w szpitalu.
  - do kogo? na co?: Do okulisty (dopełniacz), na badanie (biernik). „Wzrok” to widzenie. / Do a person, na a test. Wzrok = eyesight.

### Posortuj

- `lec-35` [W gabinecie] Język lekarski czy zwykły? **lekarski**: hipertensja, tachykardia, hipoglikemia; **zwykły**: wysokie ciśnienie, szybki puls, niski cukier
  - prosty język: Pary: hipertensja i wysokie ciśnienie, tachykardia i szybki puls, hipoglikemia i niski cukier. / Each medical term has a plain twin your patient will understand.
- `lec-36` [W gabinecie] Pacjent wraca do domu. Kiedy ma wezwać pogotowie? **od razu 112**: duszność, ból w klatce, omdlenie; **umówić wizytę**: nowa recepta, kontrola, szczepienie
  - ostrzeżenia: Omdlenie to krótka utrata przytomności. Numer 112 działa w Polsce i w całej Unii. / Omdlenie = fainting. 112 is for Poland and the EU; in the US, tell patients 911.

### Ile kotów?

- `lec-34` [W gabinecie] W opakowaniu są 32 **tabletki**. (tabletka) ✗ tabletek, tabletkę
  - 22, 32, 42 → jak 2: 32 kończy się na 2, więc tabletki. Ale: trzydzieści tabletek. / 32 ends in 2, so tabletki; 30 would take tabletek.
  - Zostaje jedna tabletka.
  - Zostają dwie tabletki.
  - Zostają trzy tabletki.
  - Zostają cztery tabletki.
  - Zostaje pięć tabletek.
  - Zostaje sześć tabletek.
  - Zostaje siedem tabletek.
  - Zostaje osiem tabletek.
  - Zostaje dziewięć tabletek.

### Historia

- `lec-37` [W gabinecie] **Mięta omawia wyniki**: Mięta: Mam już wyniki. Ma pan zapalenie **płuc**. Pacjent: Czy to poważne? Mięta: Można to wyleczyć. Przepiszę **panu** antybiotyk. Proszę brać jedną **tabletkę** dwa razy dziennie, przez siedem **dni**. Pacjent: A potem? Mięta: Proszę przyjść na kontrolę **za** tydzień.
  - płuc ✗ płuca, płucami: Zapalenie czego? Płuc. / Pneumonia.
  - panu ✗ pan, panem: Przepiszę komu? Panu. / Dative.
  - tabletkę ✗ tabletka, tabletki: Brać co? Tabletkę. / Accusative.
  - dni ✗ dnia, dzień: Siedem dni. / Seven days.
  - za ✗ do, od: Kiedy? Za tydzień. / In a week.
  - diagnoza i dawki: Diagnoza, lek, dawka, czas i kontrola. / Diagnosis, medicine, dose, duration, follow-up.
- `lec-38` [W gabinecie] **Czy wszystko jasne?**: Mięta: Czy może mi pani **powtórzyć**, jak brać ten lek? Pacjentka: Raz dziennie, po **jedzeniu**. Mięta: Świetnie. Proszę go nie **odstawiać**, nawet jeśli poczuje się pani lepiej. Pacjentka: A skutki **uboczne**? Mięta: Czasem nudności. Jeśli **pojawi** się wysypka, proszę od razu zadzwonić.
  - powtórzyć ✗ powtórz, powtórzy: Po „może” jest forma podstawowa. / Could you repeat: infinitive.
  - jedzeniu ✗ jedzenie, jedzeniem: Po czym? Po jedzeniu. / After food.
  - odstawiać ✗ odstaw, odstawia: Odstawiać lek to przestawać go brać. / Don’t stop taking it.
  - uboczne ✗ uboczni, uboczny: Skutki to rzeczy: uboczne. / Side effects.
  - pojawi ✗ pojawiła, pojawić: Mowa o przyszłości: jeśli pojawi się. / Future after jeśli.
  - sprawdzanie zrozumienia: Poproś pacjentkę, żeby powtórzyła plan własnymi słowami. / Teach-back: ask the patient to repeat the plan.

## Co mówi pacjent · What patients say (Lusia, 37)

Pacjenci rzadko mówią jak podręcznik: „strzyka mnie w krzyżu”, „zatyka mnie”, „choruję na cukier”. Gdy przekazujesz to dalej, pacjent zmienia formę: „pacjenta boli głowa”, „pacjentce jest słabo”, „pacjent skarży się na ból”.

*Patients rarely talk like a textbook. When you pass it on to a colleague, the word pacjent changes: pacjenta boli (accusative), pacjentce jest słabo (dative), pacjent skarży się na… (na + accusative).*

Imię: Lusia, Lusi, Lusi, Lusię, Lusią, Lusi, Lusiu!

| Pacjent mówi | Co to znaczy |
|---|---|
| strzyka mnie w krzyżu | sharp pain in the lower back |
| mam korzonki | sciatica-type back pain |
| zatyka mnie | I get short of breath |
| serce mi kołacze | palpitations |
| łamie mnie w kościach | aching all over, as with flu |
| mam zgagę | heartburn |
| drętwieją mi palce | my fingers go numb |
| choruję na cukier | I have diabetes |
| wycięli mi woreczek | I had my gallbladder out |
| nie mogę się załatwić | I’m constipated, or can’t pass urine |
| coś na rozrzedzenie krwi | a blood thinner |

- Lusia słucha pacjentów.
- Pacjent mówi Lusi, że go zatyka.
- Lekarz pyta Lusię o pacjentkę.

### Kiedy tego używamy?

- **Gdy słuchasz pacjenta** (Listening to a patient): „Co to znaczy, że pana zatyka? Brakuje panu powietrza?” Powtórz jego słowo i dopytaj prostym językiem. / Repeat their word, then check in plain language.
- **Gdy przekazujesz dyżur** (Handing over a shift): „Pacjentka z sali drugiej skarży się na ból brzucha.” „Skarżyć się na” to stały zwrot w raportach. / Skarżyć się na… = to complain of.
- **Gdy dzwonisz do lekarza** (Calling a colleague): „Pacjenta boli w klatce piersiowej od godziny.” Boli kogo? Pacjenta albo pacjentkę. / Boli pacjenta, boli pacjentkę: accusative.
- **Pytania wstydliwe** (Embarrassing topics): „Kiedy ostatnio był pan w toalecie?” Pacjent powie „załatwić się”, a w dokumentach pisze się „oddać stolec” albo „mocz”. / Patients say załatwić się; charts say stolec (stool) and mocz (urine).

### English guide

**Why this matters.** Patients rarely use textbook words. Many phrases sound alarming or puzzling if you take them literally. Repeat the phrase back in plain words to check, because meanings can vary by region and family.

- Co to znaczy, że pana zatyka? = What do you mean when you say it “blocks” you?
- Czy brakuje panu powietrza? = Are you short of breath?

**Pain and aching.** Krzyż here is the lower back. Łamie sounds like “breaking”, but it means aching.

- Strzyka mnie w krzyżu. = I get sharp twinges in my lower back.
- Mam korzonki. = I have nerve-type back pain. (a folk label)
- Łamie mnie w kościach. = I ache all over, as with flu.

**Heart, breath and feeling faint.** These are the ones to follow up straight away.

- Zatyka mnie na schodach. = I get short of breath on the stairs.
- Serce mi kołacze. = My heart is pounding or fluttering.
- Zrobiło mi się ciemno przed oczami. = Everything went dark. I nearly fainted.
- Drętwieją mi palce. = My fingers go numb.

**Stomach and toilet.** Patients may be shy and hint. In notes the words are stolec (stool) and mocz (urine). With children it’s kupka and siusiu.

- Mam zgagę. = I have heartburn.
- Nie mogę się załatwić. = I can’t go to the toilet. (ask which kind)
- Mam zaparcie. Mam biegunkę. = I’m constipated. I have diarrhoea.

**Past illness and medicines.** Everyday names for conditions, operations and medicines often differ from the ones in the chart.

- Choruję na cukier. = I have diabetes. (chart: cukrzyca)
- Wycięli mi woreczek. = I had my gallbladder out. (chart: pęcherzyk żółciowy)
- Biorę coś na rozrzedzenie krwi. = I take a blood thinner. (chart: lek przeciwzakrzepowy)

**Passing it on.** In a report, the word for the patient changes with the verb. Boli takes the accusative, jest niedobrze takes the dative, and skarży się na is followed by the accusative.

- Pacjenta boli głowa. Pacjentkę boli głowa. = The patient has a headache. (man / woman)
- Pacjentce jest niedobrze. = The patient feels sick. (woman)
- Pacjent skarży się na ból brzucha. = The patient complains of abdominal pain.
- Pacjent nie ma gorączki. = The patient has no fever.


### Wybierz formę

- `pac-01` [W gabinecie] „Strzyka mnie w krzyżu.” Co boli? **dół pleców** ✗ środek brzucha, tył głowy, lewa stopa
  - mowa pacjentów: ból: „Krzyż” to dolna część pleców, a „strzykać” to boleć nagle i ostro. / Sharp twinges in the lower back.
- `pac-02` [W gabinecie] „Od lat choruję na cukier.” Co to za choroba? **cukrzyca** ✗ próchnica, uczulenie na słodycze, nadwaga
  - mowa pacjentów: choroby: Tak mówią często starsze osoby. W dokumentach: cukrzyca. / Diabetes. Common with older patients.
- `pac-03` [W gabinecie] „Mam zgagę” znaczy: **Piecze mnie w przełyku.** ✗ Leci mi krew z nosa., Nie mogę zasnąć., Swędzi mnie skóra.
  - mowa pacjentów: brzuch: Zgaga to pieczenie za mostkiem, zwykle po jedzeniu. / Heartburn. Przełyk = oesophagus, mostek = breastbone.
- `pac-04` [W gabinecie] „Zatyka mnie na schodach” znaczy: **Brakuje mi powietrza.** ✗ Bolą mnie kolana., Zatkało mi uszy., Kręci mi się w głowie.
  - mowa pacjentów: oddech: To duszność przy wysiłku. Dopytaj, od kiedy i po ilu schodach. / Shortness of breath on exertion.
- `pac-05` [W gabinecie] „Drętwieją mi palce” znaczy: **Słabo je czuję.** ✗ Są gorące., Mocno krwawią., Swędzą w nocy.
  - mowa pacjentów: nerwy: „Drętwieć” to tracić czucie, często z mrowieniem. / My fingers go numb. Mrowienie = tingling.
- `pac-06` [W gabinecie] „Łamie mnie w kościach” mówi zwykle ktoś, kto **ma początek grypy** ✗ złamał nogę, dużo ćwiczy, ma słabe zęby
  - mowa pacjentów: infekcje: To ból całego ciała przy infekcji. Kości nie są złamane. / Aching all over, as when flu is starting. Nothing is broken.
- `pac-07` [W gabinecie] „Mam korzonki.” Na co skarży się pacjent? **na ból pleców od nerwu** ✗ na ból zęba, na wypadanie włosów, na kaszel
  - mowa pacjentów: ból: Potoczna nazwa bólu od korzeni nerwów. Podobna nazwa lekarska: rwa kulszowa. / Nerve-root back pain. Rwa kulszowa = sciatica.
- `pac-08` [W gabinecie] „Wycięli mi woreczek.” Czego pacjent nie ma? **pęcherzyka żółciowego** ✗ wyrostka robaczkowego, migdałków, jednej nerki
  - mowa pacjentów: operacje: „Woreczek” to pęcherzyk żółciowy. A „wyrostek” to inny narząd. / Woreczek = gallbladder; wyrostek = appendix; migdałki = tonsils.
- `pac-09` [W gabinecie] „Biorę coś na rozrzedzenie krwi.” To lek **przeciwzakrzepowy** ✗ przeciwbólowy, nasenny, na alergię
  - mowa pacjentów: leki: To ważne przed zabiegiem. Dopytaj o nazwę leku. / A blood thinner. Always ask which one.
- `pac-10` [W gabinecie] „Serce mi kołacze” znaczy, że bije **szybko albo nierówno** ✗ bardzo cicho, spokojnie, tylko w nocy
  - mowa pacjentów: serce: W dokumentach: kołatanie serca. / Palpitations: kołatanie serca in a chart.
- `pac-11` [W gabinecie] „Zrobiło mi się ciemno przed oczami.” Pacjent prawie **zemdlał** ✗ zasnął, zwymiotował, oślepł na stałe
  - mowa pacjentów: omdlenia: Tak pacjenci opisują chwilę przed omdleniem. / Everything went dark: he nearly fainted.
- `pac-12` [W gabinecie] „Od trzech dni nie byłam w toalecie, mam twardy brzuch.” To **zaparcie** ✗ biegunka, zgaga, przeziębienie
  - mowa pacjentów: brzuch: Zaparcie to przeciwieństwo biegunki. / Zaparcie = constipation, biegunka = diarrhoea.
- `pac-13` [W gabinecie] W dokumentach piszesz „mocz”. Dziecko powie: **siusiu** ✗ buzia, kupka, brzuszek
  - mowa pacjentów: dzieci: Mocz to siusiu, a stolec to kupka. / Mocz = urine, stolec = stool. Kids say siusiu and kupka.
- `pac-14` [Raport dla zespołu] **Pacjenta** boli głowa. (pacjent) ✗ Pacjent, Pacjentowi, Pacjentem
  - boli kogo?: Boli kogo? Pacjenta. / The patient has a headache. Accusative: pacjenta.
- `pac-15` [Raport dla zespołu] **Pacjentkę** boli brzuch. (pacjentka) ✗ Pacjentka, Pacjentce, Pacjentką
  - boli kogo?: Boli kogo? Pacjentkę. / Accusative: pacjentkę.
- `pac-16` [Raport dla zespołu] **Pacjentce** jest niedobrze. (pacjentka) ✗ Pacjentka, Pacjentkę, Pacjentką
  - jest komu + jak?: Komu jest niedobrze? Pacjentce. To celownik. / The patient feels sick. Dative: pacjentce.
- `pac-17` [Raport dla zespołu] Pacjent skarży się na **duszność**. (duszność) ✗ dusznością, dusznościę, dusznościach
  - skarżyć się na + biernik: Na co? Na duszność. Słowa na -ść się nie zmieniają. / The patient complains of breathlessness.
- `pac-18` [Raport dla zespołu] Pacjenta **bolą** plecy. ✗ boli, bolę, boleć
  - boli czy bolą?: „Plecy” są zawsze w liczbie mnogiej, więc „bolą”. / Plecy is plural-only, so bolą.
- `pac-19` [Raport dla zespołu] Pacjent nie ma **gorączki**. (gorączka) ✗ gorączkę, gorączka, gorączką
  - przeczenie → dopełniacz: Ma gorączkę, ale nie ma gorączki. / No fever: genitive after nie ma.
- `pac-20` [Raport dla zespołu] Pacjentka ma wysypkę na **plecach**. (plecy) ✗ plecy, plecami, pleców
  - na + miejscownik: Gdzie? Na plecach. / A rash on her back.
- `pac-21` [Raport dla zespołu] Pacjent kaszle od **tygodnia**. (tydzień) ✗ tydzień, tygodniu, tydzienia
  - od + dopełniacz: Od kiedy? Od tygodnia. / He’s been coughing for a week.
- `pac-22` [Raport dla zespołu] Pacjentka jest uczulona na **penicylinę**. (penicylina) ✗ penicyliną, penicylinie, penicyliny
  - uczulony na + biernik: Na co? Na penicylinę. / She’s allergic to penicillin.
- `pac-23` [Raport dla zespołu] Pacjent ma zawroty **głowy**. (głowa) ✗ głowa, głowie, głową
  - dopełniacz: Pacjent powie „kręci mi się w głowie”, a ty zapiszesz: zawroty głowy. / He says kręci mi się w głowie; you write zawroty głowy.
- `pac-24` [Nagły przypadek] Pacjent ma ból w klatce **piersiowej**. (piersiowa) ✗ piersiowa, piersiowe, piersiową
  - w + miejscownik: Gdzie? W klatce piersiowej. / Chest pain.
- `pac-25` [Raport dla zespołu] Pacjentka źle się **czuje**. (czuć się) ✗ czuję, czujesz, czują
  - czasownik: on, ona: Ja czuję się, ona czuje się. / The patient feels unwell. Ona czuje, ja czuję.

### Znajdź błąd

- `pac-26` [Raport dla zespołu] ✗ Pacjent boli ucho. → Pacjent → **Pacjenta**
  - boli kogo?: Boli kogo? Pacjenta. / The ear hurts him: accusative.
- `pac-27` [Raport dla zespołu] ✗ Pacjentka boli prawa noga. → Pacjentka → **Pacjentkę**
  - boli kogo?: Boli kogo? Pacjentkę. / Accusative: pacjentkę.
- `pac-28` [Raport dla zespołu] ✗ Pacjenta boli oczy. → boli → **bolą**
  - boli czy bolą?: Oczy to liczba mnoga, więc „bolą”. / Plural: bolą.
- `pac-29` [Raport dla zespołu] ✗ Pacjent skarży się na bólem brzucha. → bólem → **ból**
  - skarżyć się na + biernik: Skarży się na co? Na ból. / Skarżyć się na takes the accusative.
- `pac-30` [Raport dla zespołu] ✗ Od rana pacjentka jest niedobrze. → pacjentka → **pacjentce**
  - jest komu + jak?: Komu jest niedobrze? Pacjentce. O mężczyźnie: pacjentowi jest niedobrze. / She feels sick: dative. For a man, pacjentowi.
- `pac-31` [Raport dla zespołu] ✗ Pacjent nie ma apetyt od wczoraj. → apetyt → **apetytu**
  - przeczenie → dopełniacz: Po „nie ma” jest dopełniacz: apetytu. / Genitive after nie ma.

### Dlaczego tak?

- `pac-32` [Raport dla zespołu] Pacjenta boli kolano. Dlaczego „pacjenta”, a nie „pacjent”? **To kolano boli, a pacjent to ten, kogo boli.** ✗ Pacjentów jest kilku. ✗ W raporcie nie wolno pisać „pacjent”.
  - boli kogo?: Pacjent ma ból kolana, ale pacjenta boli kolano. / The knee is the subject; the patient is the one it hurts.
- `pac-33` [Raport dla zespołu] Pacjentkę boli głowa i jest jej słabo. Dlaczego „jej”, a nie „ją”? **Boli kogo, ale jest słabo komu.** ✗ „Jej” znaczy tu: jej głowa. ✗ „Ją” to forma męska.
  - kogo? czy komu?: Boli ją głowa. Jest jej słabo. O mężczyźnie: boli go, jest mu słabo. / For a man: boli go głowa, jest mu słabo.

### Posortuj

- `pac-34` [Raport dla zespołu] Pacjent mówi, a ty zapisujesz. Kto używa tych słów? **pacjent**: korzonki, woreczek, choruję na cukier; **dokumenty**: rwa kulszowa, pęcherzyk żółciowy, cukrzyca
  - potocznie czy medycznie?: Korzonki i rwa kulszowa, woreczek i pęcherzyk żółciowy, cukier i cukrzyca. / Match what you hear to what you write.
- `pac-35` [W gabinecie] Gdzie boli? **głowa**: skroń, czoło, szczęka; **w środku**: żołądek, wątroba, nerka; **noga**: kolano, kostka, pięta
  - słownictwo: ciało: Skroń jest z boku głowy, a pięta z tyłu stopy. / Temple, forehead, jaw; stomach, liver, kidney; knee, ankle, heel.

### Historia

- `pac-36` [Raport dla zespołu] **Raport Lusi**: Pacjentka z sali trzeciej skarży się na **ból** brzucha. Od wczoraj ma **gorączkę**. Jest **jej** niedobrze i nie ma **apetytu**. Jest uczulona na **penicylinę**. Ciśnienie ma w normie.
  - ból ✗ bólu, bólem: Skarży się na co? Na ból. / Accusative after skarżyć się na.
  - gorączkę ✗ gorączka, gorączki: Ma co? Gorączkę. / Accusative after ma.
  - jej ✗ ją, ona: Komu jest niedobrze? Jej. / Dative: jej.
  - apetytu ✗ apetyt, apetytem: Po „nie ma” jest dopełniacz. / Genitive after nie ma.
  - penicylinę ✗ penicylina, penicyliną: Uczulona na co? Na penicylinę. / Accusative after uczulona na.
  - przekazywanie dyżuru: Krótko: na co się skarży, od kiedy, uczulenia i parametry. / Complaint, duration, allergies and vital signs.
- `pac-37` [W gabinecie] **Lusia słucha pacjenta**: Pacjent: Łamie mnie w **kościach** i leci mi z **nosa**. Lusia: Czy boli **pana** gardło? Pacjent: Tak, od trzech **dni**. I jeszcze strzyka mnie w **krzyżu**. Lusia: Rozumiem. To mogą być dwie różne rzeczy.
  - kościach ✗ kości, kościami: W czym? W kościach. / I ache all over.
  - nosa ✗ nos, nosem: Skąd leci? Z nosa. To katar. / My nose is running.
  - pana ✗ panu, pan: Boli kogo? Pana. / Accusative: pana.
  - dni ✗ dnia, dzień: Od trzech dni. / For three days.
  - krzyżu ✗ krzyż, krzyżem: Gdzie? W krzyżu, czyli w dole pleców. / In the lower back.
  - mowa pacjentów: Pacjent opisuje grypę i ból pleców, każde własnymi słowami. / Flu symptoms and back pain, in everyday words.

## Dokładniej: the longer English explanations

- **spółgłoska → ten**: Every Polish noun is masculine, feminine or neuter, and the last letter usually tells you which. A noun ending in a consonant is normally masculine, so “this” is ten: ten kot, ten dom, ten stół. It’s about the word, not the thing, which is why a table is a “he”.
- **-a → ta**: A noun ending in -a is normally feminine, so “this” is ta: ta kotka, ta kawa, ta szkoła. Any adjective with it ends in -a as well: ta mała kotka. The main exceptions are words for men, such as tata and kolega.
- **-ę → to**: Nouns ending in -ę are neuter, so “this” is to and adjectives end in -e: to małe kocię, to ładne imię. It’s a small group. Many are baby animals (kocię, cielę), and imię (first name) is the one you’ll use most.
- **wyjątek: ten + -a**: Some words for men end in -a: tata, kolega, mężczyzna, poeta. The real person decides the gender, so ten, mój and adjectives are all masculine: ten wysoki mężczyzna, mój tata. The surprise is that the noun itself still changes its endings like a feminine word: widzę tatę.
- **wyjątek: ta + spółgłoska**: Some feminine nouns end in a consonant, so the last letter misleads you: ta noc, ta sól, ta mysz, ta twarz. A useful clue is the ending -ość or -ść, which is nearly always feminine (ta miłość, ta powieść). The rest are worth learning together with ta. Adjectives follow the real gender: ciemna noc.
- **-um → to**: Words ending in -um came from Latin and are neuter: to muzeum, to akwarium, to centrum. In the singular they never change, whatever the case: w muzeum, do muzeum, przed muzeum. The ending on an adjective is the only thing that moves.
- **-o → to**: Nouns ending in -o are neuter, so “this” is to: to ciasto, to krzesło, to okno. Adjectives with them end in -e: nowe krzesło. This is one of the most dependable patterns in Polish.
- **-e → to**: Nouns ending in -e are normally neuter: to śniadanie, to mieszkanie, to zdjęcie. Adjectives and past-tense verbs match, so you say śniadanie było pyszne: było for “was”, and -e on the adjective.
- **przymiotnik + rodzaj**: An adjective copies the gender of its noun. In the basic form that means -y or -i for masculine (dobry kot), -a for feminine (dobra kawa) and -e for neuter (dobre mleko). It works the same when the adjective comes after “is”: kawa jest gorąca. Find the noun first, then match it.
- **„te” to liczba mnoga**: Te means “these”, never “this”. For one neuter thing the word is to: to dziecko, to zdjęcie. For several, it’s te: te zdjęcia, te koty. They get mixed up because neuter adjectives end in -e (to małe dziecko), so te feels as if it should match.
- **rodzaj**: Look at the last letter. A consonant usually means ten (masculine), -a means ta (feminine), and -o, -e, -ę or -um means to (neuter). Then watch for two traps: men’s words in -a (ten kolega), and feminine words ending in a consonant (ta noc, ta mysz).
- **wyjątki**: These are the words where the last letter misleads you. Men stay masculine even with -a (ten artysta). Sól, krew and twarz are feminine despite ending in a consonant. Neuter words are the easy group, because -o, -ę and -um almost never lie.
- **ten, ta, to**: Every word that describes a noun has to match its gender: ten nowy obraz, ta nowa lampa, to nowe muzeum. So once you know the gender, you know the endings of “this”, “my” and every adjective. That’s why it helps to learn a noun with its ten, ta or to.
- **biernik: -a → -ę**: The accusative marks the thing the action lands on: what you see, eat, have, buy or ask for. Words ending in -a change to -ę: kawa → piję kawę, tabletka → biorę tabletkę. Men’s words in -a do the same: tata → widzę tatę. In everyday speech the final -ę often sounds like plain -e, but you still write ę.
- **biernik: męskie żywotne**: With masculine nouns, Polish checks whether the thing is alive. People and animals take -a when the action lands on them: kot → mam kota, sąsiad → znam sąsiada. Objects don’t change at all: mam dom, mam telefon. So it’s mam kota but mam dom, even though both words are masculine.
- **żywotne i nieżywotne**: With masculine nouns, Polish checks whether the thing is alive. People and animals take -a when the action lands on them: kot → mam kota, sąsiad → znam sąsiada. Objects don’t change at all: mam dom, mam telefon. So it’s mam kota but mam dom, even though both words are masculine.
- **biernik: nijakie bez zmian**: Neuter words (ending in -o, -e, -ę or -um) are easy here: the accusative is identical to the dictionary form. Piję mleko, biorę lekarstwo, mam skierowanie. If you feel like changing the ending to -ę, check whether the word really ends in -a. Only those do that.
- **biernik: przymiotnik**: The adjective changes along with its noun. Feminine words take -ą on the adjective and -ę on the noun: nową obrożę, białą miskę, prawą rękę. Living masculine nouns take -ego and -a: czarnego kota. Notice that feminine pair, -ą then -ę. Mixing them up is one of the commonest slips.
- **biernik: rzecz bez zmian**: When the action lands on a masculine object, or on a plural thing such as usta (mouth), nothing changes: kupuję chleb, świeży chleb, proszę otworzyć usta. Only people and animals get a special masculine ending (mam kota). So here the right answer really is the dictionary form.
- **biernik: tę**: Ta becomes tę in the accusative: ta książka → czytam tę książkę. You’ll hear many people say tą książkę, and it’s accepted in casual speech, but in writing tę is the correct form. Tą belongs to the instrumental: z tą książką.
- **prosić o + biernik**: English says “ask for”. Polish says prosić o, and what you’re asking for goes in the accusative: prosić o rachunek, prosić o kawę, prosić o pomoc. Rachunek is an object, so it doesn’t change, but kawa becomes kawę.
- **czekać na + biernik**: Waiting “for” someone or something is czekać na plus the accusative: czekam na siostrę, czekam na kolację. The trap is that na can also mean “on”, and then it takes the locative: na stole. Ask what na means here. If it isn’t telling you where something is, it’s probably accusative.
- **czekać na kogo? → biernik**: Waiting “for” someone or something is czekać na plus the accusative: czekam na siostrę, czekam na kolację. The trap is that na can also mean “on”, and then it takes the locative: na stole. Ask what na means here. If it isn’t telling you where something is, it’s probably accusative.
- **biernik: on → go**: Pronouns change case too. “Him” or “it” for a masculine word is go: widzę go, słyszę go, lubię go. After a preposition it becomes niego: czekam na niego. For a feminine word the matching form is ją, or nią after a preposition.
- **biernik: ona → ją**: “Her”, when the action lands on her, is ją: widzę ją, lubię ją. Jej means something else: either “her” as in ownership (jej kot), “to her” (daję jej rybę), or the form used after “not” (nie widzę jej). So a plain “I see her” is always widzę ją.
- **biernik: ten → tego**: When the noun is a living masculine one, every word attached to it shows that too: ten sąsiad → znam tego sąsiada, znam tego miłego sąsiada. With an object nothing moves: znam ten film. So the noun’s -a and the -ego on “this” always come as a pair.
- **22, 23, 24 → jak 2**: Look at the last word of the number. If it ends in dwa/dwie, trzy or cztery, the noun behaves as it does after 2, 3 and 4 and takes the ordinary plural: 22 koty, 24 kabanosy, 32 tabletki. The teens (12, 13, 14) are the exception and work like 5: 12 kotów.
- **22, 32, 42 → jak 2**: Look at the last word of the number. If it ends in dwa/dwie, trzy or cztery, the noun behaves as it does after 2, 3 and 4 and takes the ordinary plural: 22 koty, 24 kabanosy, 32 tabletki. The teens (12, 13, 14) are the exception and work like 5: 12 kotów.
- **12, 13, 14 → jak 5**: These numbers look as if they end in 2, 3 and 4, but they’re single words: dwanaście, trzynaście, czternaście. All the teens work like 5, so the noun goes in the genitive plural: 12 kotów, 14 kiełbas. Compare 22 koty, where the last word really is dwa.
- **biernik: końcówki**: There are three patterns for one thing. Words in -a take -ę (kawa → kawę). Living masculine words take -a (pies → psa). Everything else, meaning masculine objects and neuter words, stays the same (dom, mleko). So you mostly need to ask: does it end in -a, and is it alive?
- **biernik**: The accusative answers “what?” or “whom?” after verbs like see, have, want, eat, buy and like. Words in -a take -ę, living masculine words take -a, and objects and neuter words stay as they are. If the verb has “nie” in front of it, all of this switches to the genitive.
- **przeczenie → dopełniacz**: When you say you don’t have, see, like or drink something, that thing moves from the accusative to the genitive: mam czas → nie mam czasu, lubię kawę → nie lubię kawy. The same goes for nie ma, “there isn’t any”: nie ma mleka. A handy way to feel it is to think “I have none of it”. Verbs that already want another case, like pomagam bratu, don’t change.
- **nie: biernik → dopełniacz**: When you say you don’t have, see, like or drink something, that thing moves from the accusative to the genitive: mam czas → nie mam czasu, lubię kawę → nie lubię kawy. The same goes for nie ma, “there isn’t any”: nie ma mleka. A handy way to feel it is to think “I have none of it”. Verbs that already want another case, like pomagam bratu, don’t change.
- **czyje? → dopełniacz**: Where English adds ’s or uses “of”, Polish puts the owner in the genitive and places them second: dom Mruczka is Mruczek’s house, samochód mamy is Mum’s car. The thing that’s owned can be in any case, but the owner stays genitive: w domu Mruczka.
- **czyj? → dopełniacz**: Where English adds ’s or uses “of”, Polish puts the owner in the genitive and places them second: dom Mruczka is Mruczek’s house, samochód mamy is Mum’s car. The thing that’s owned can be in any case, but the owner stays genitive: w domu Mruczka.
- **ilość → dopełniacz**: After a word that measures or counts, Polish uses the genitive, much like English “a glass of water”: szklanka wody, kawałek sera, dużo kotów, kilka pytań. If you can count the thing, it’s plural (dużo kotów). If you can’t, it stays singular (dużo wody).
- **do + dopełniacz**: Do always takes the genitive, whatever it means in the sentence. It can be going to a person or place (do lekarza, do sklepu), or a limit (do pasa, down to the waist). Because the preposition fixes the case, you never have to think about the verb. The same is true of bez, dla, od and u.
- **z (skąd?) + dopełniacz**: Z has two meanings, and each has its own case. When it means “from” or “out of”, it takes the genitive: wracam z pracy, wyszedł z kuchni. When it means “with”, it takes the instrumental: z kolegą. If you can ask skąd? (where from?), you need the genitive.
- **bez + dopełniacz**: Bez means “without”, and it always takes the genitive: bez cukru, bez soli, bez recepty. It fits the wider pattern that things that are missing are genitive, just as in nie ma cukru. Its opposite, z meaning “with”, takes the instrumental: z cukrem.
- **dla + dopełniacz**: Dla means “for” in the sense of “intended for someone”, and always takes the genitive: dla mamy, dla kota. Don’t confuse it with giving something to someone, which uses the dative and no preposition: kupiłam mamie kwiaty. Both are correct, but each has its own ending.
- **szukać + dopełniacz**: Some verbs simply ask for the genitive, and szukać (to look for) is one of the commonest. English needs “for”, but Polish needs only the ending: szukam kluczy, szukam pracy. It makes some sense if you think that you don’t have the thing yet. Potrzebować (to need), słuchać and bać się work the same way.
- **5 i więcej → dopełniacz**: Polish has two kinds of plural after numbers. 2, 3 and 4 take the ordinary plural: dwa koty, trzy tabletki. From 5 up, the number acts like a quantity, “five of cats”, so you need the genitive plural: pięć kotów, dziesięć tabletek. Masculine words often take -ów, and words in -a usually lose the -a (ryba → ryb). With bigger numbers, 22-24, 32-34 and so on go back to the ordinary plural.
- **u + dopełniacz**: U means “at someone’s place” and always takes the genitive: u babci, u lekarza, u mnie. Use u when you’re already there and do when you’re on your way: jestem u babci, but idę do babci. Both take the genitive, so the noun looks the same.
- **życzyć + dopełniacz**: Wishes in Polish are genitive because the verb życzyć (to wish) asks for it, even when you leave the verb out. Miłego dnia! is short for życzę miłego dnia. That explains smacznego!, miłej zabawy!, wszystkiego najlepszego! and dobrej nocy!
- **bać się + dopełniacz**: Bać się (to be afraid) takes the genitive, with no word for “of”: boję się psa, boję się igieł. The się is part of the verb and doesn’t affect the ending. Several other verbs work this way, including szukać, słuchać and potrzebować.
- **dopełniacz: końcówki**: Words in -a take -y or -i, with -i after k, g and soft sounds: woda → wody, sól → soli. Neuter words take -a. Masculine words are the tricky ones: living things take -a (kota), while objects take either -a (chleba, sera) or -u (cukru, czasu, domu). There’s no perfect rule for objects, so trust what sounds familiar.
- **przyimki**: Each preposition brings its own case with it, so learning the pair saves a lot of guessing. Do, bez, dla, od and u always take the genitive. Przy and o usually take the locative. Nad and pod take the instrumental when they say where something is, and the accusative for movement.
- **dopełniacz**: The genitive is the “of” and “none” case. It covers what’s missing (nie ma mleka), who owns something, amounts, and anything after do, bez, dla, od and u. It also joins two nouns the way “of” does: zawał serca is literally an attack of the heart, badanie krwi a test of the blood. The basic questions are kogo? and czego?
- **miejscownik: -u po k**: Masculine and neuter nouns whose stem ends in k, g or ch take a simple -u in the locative, and nothing else changes: pudełko → w pudełku, bok → na boku, dach → na dachu. This is the easy group. Feminine words in -ka and -ga are different and change their consonant: ręka → w ręce.
- **miejscownik: -u po ch**: Masculine and neuter nouns whose stem ends in k, g or ch take a simple -u in the locative, and nothing else changes: pudełko → w pudełku, bok → na boku, dach → na dachu. This is the easy group. Feminine words in -ka and -ga are different and change their consonant: ręka → w ręce.
- **gdzie? na + miejscownik**: Na with the locative tells you where something already is: leży na kanapie, na stole, na plecach. If something is moving onto that place, na takes the accusative instead: kładę na stół. So ask gdzie? (where?) or dokąd? (where to?) before you choose.
- **na + miejscownik**: Na with the locative tells you where something already is: leży na kanapie, na stole, na plecach. If something is moving onto that place, na takes the accusative instead: kładę na stół. So ask gdzie? (where?) or dokąd? (where to?) before you choose.
- **t → ci**: The usual locative ending is -e, and it softens the consonant before it. T turns into ci: kot → o kocie, brat → o bracie, sufit → na suficie. Say it aloud and you’ll hear why: “kote” is awkward in Polish, while kocie flows. The same softening gives d → dzi and ł → l.
- **g → dz**: Feminine words ending in -ga change g to dz before the locative -e: noga → na nodze, podłoga → na podłodze, waga → na wadze. G can’t be softened simply by adding -e, so the whole sound changes. The matching change for k is k → c: ręka → w ręce.
- **k → c**: Feminine words ending in -ka change k to c before the locative -e: apteka → w aptece, lodówka → w lodówce, Śnieżka → o Śnieżce. A huge number of Polish words end in -ka, so this one change covers a lot. The dative has the same form: daję Śnieżce rybę.
- **miejscownik: -ie**: After most consonants the locative ending is written -ie. The i isn’t a separate syllable; it just shows that the consonant is soft: Kraków → w Krakowie, okno → w oknie, Warszawa → w Warszawie, kino → w kinie. Kraków also swaps ó for o, which happens whenever an ending is added.
- **żeńskie na -ca → -y**: Words ending in -ca take -y in the locative, not -e: praca → w pracy, ulica → na ulicy. C is a sound that counts as already “soft”, so there’s nothing left to soften. The genitive looks identical: wracam z pracy. The preposition tells you which one it is.
- **liczba mnoga: -ach**: In the plural, almost every noun takes -ach in the locative, whatever its gender: góry → w górach, koty → o kotach, plecy → na plecach. This makes the plural easier than the singular. Some words, like drzwi, only exist in the plural, so they always use it: przy drzwiach.
- **ł → l**: Ł becomes l before the locative -e: stół → na stole, szkoła → w szkole. In stół the ó also becomes o, because ó tends to turn into o once an ending follows (stół, but stoły and stole). Both changes happen for you if you remember the phrase na stole as a whole.
- **d → dzi, a → e**: Obiad has two changes at once. The d softens to dzi before -e, and the a in the middle turns into e: obiad → po obiedzie. A few other old words do the same, such as las → w lesie and miasto → w mieście. There aren’t many, so learn them as fixed phrases.
- **o + miejscownik**: O meaning “about” takes the locative: myślę o tobie, rozmawiamy o pracy, marzę o urlopie. Adding “nie” doesn’t change that, because the preposition is in charge, not the verb. Watch for prosić o, “to ask for”, which takes the accusative instead: proszę o kawę.
- **o czym? → miejscownik**: O meaning “about” takes the locative: myślę o tobie, rozmawiamy o pracy, marzę o urlopie. Adding “nie” doesn’t change that, because the preposition is in charge, not the verb. Watch for prosić o, “to ask for”, which takes the accusative instead: proszę o kawę.
- **miejscownik: moim**: For masculine and neuter nouns, words like “my” and adjectives end in -ym or -im in the locative: w moim pokoju, w dużym domu. For feminine nouns they end in -ej: w mojej kuchni. In the plural both become -ych or -ich: w moich butach.
- **d → dzi**: D softens to dzi before the locative -e: pogoda → o pogodzie, woda → w wodzie, samochód → w samochodzie. It’s the partner of t → ci (kot → kocie). In both cases the ending -e pulls the consonant before it into a softer sound.
- **gdzie? czy dokąd?**: Na and w can each take two cases, and the choice depends on movement. Going onto or into a place is accusative: kot wskoczył na stół. Already being there is locative: kot śpi na stole. English does something similar with “onto” and “on”. Ask dokąd? (where to?) for movement and gdzie? (where?) for position.
- **dokąd? czy gdzie?**: Na and w can each take two cases, and the choice depends on movement. Going onto or into a place is accusative: kot wskoczył na stół. Already being there is locative: kot śpi na stole. English does something similar with “onto” and “on”. Ask dokąd? (where to?) for movement and gdzie? (where?) for position.
- **dokąd? na + biernik**: Na and w can each take two cases, and the choice depends on movement. Going onto or into a place is accusative: kot wskoczył na stół. Already being there is locative: kot śpi na stole. English does something similar with “onto” and “on”. Ask dokąd? (where to?) for movement and gdzie? (where?) for position.
- **gdzie? w + miejscownik**: W with the locative says where something is, or what state or form it’s in: w Krakowie, w szkole, w pracy, but also w ciąży (pregnant), w normie (normal) and w plasterkach (sliced). The locative never appears without a preposition, so w, na, o, po and przy are your signal for it.
- **w + miejscownik**: W with the locative says where something is, or what state or form it’s in: w Krakowie, w szkole, w pracy, but also w ciąży (pregnant), w normie (normal) and w plasterkach (sliced). The locative never appears without a preposition, so w, na, o, po and przy are your signal for it.
- **miejscownik: końcówki**: There are three endings for one thing. Most words take -e, usually with a softened consonant (kot → kocie, kanapa → kanapie). Masculine and neuter words after k, g, ch or a soft sound take -u (dachu, pokoju). Feminine words after c or a soft sound take -y or -i (pracy, kuchni).
- **zmiany spółgłosek**: The locative ending -e softens whatever comes before it, and hard consonants change in fixed pairs: k → c, g → dz, t → ci, d → dzi, ł → l, r → rz. You already do this by ear when you say w ręce or na nodze. The same pairs turn up in the dative for feminine words.
- **miejscownik**: The locative always comes after a preposition: w (in), na (on), o (about), po (after), przy (by). It mostly answers gdzie? or o czym? The usual ending is -e with a softened consonant, with -u or -y for some words. If there’s movement towards a place, w and na switch to the accusative.
- **z (z kim?) + narzędnik**: Z meaning “together with” takes the instrumental: z kotem, z mamą, z kolegą. Masculine words take -em and all words in -a take -ą. Z can also mean “from”, and then it takes the genitive: z domu. If you can swap in “together with”, you want the instrumental.
- **z kim? → narzędnik**: Z meaning “together with” takes the instrumental: z kotem, z mamą, z kolegą. Masculine words take -em and all words in -a take -ą. Z can also mean “from”, and then it takes the genitive: z domu. If you can swap in “together with”, you want the instrumental.
- **być + narzędnik**: When you say what someone is, the noun goes in the instrumental: jestem nauczycielem, ona jest lekarką. English leaves it alone, which is why this is easy to forget. Adjectives on their own don’t change: jestem zmęczony. After to jest you also keep the dictionary form: to jest lekarz.
- **być kim? → narzędnik**: When you say what someone is, the noun goes in the instrumental: jestem nauczycielem, ona jest lekarką. English leaves it alone, which is why this is easy to forget. Adjectives on their own don’t change: jestem zmęczony. After to jest you also keep the dictionary form: to jest lekarz.
- **gdzie? pod + narzędnik**: Most words for place take the locative, but a small group takes the instrumental: pod (under), nad (above), przed (in front of), za (behind) and między (between). So it’s w domu but pod domem. If something moves under there, pod takes the accusative instead: kot wchodzi pod łóżko.
- **czym? narzędnik bez „z”**: The tool or means you use goes in the instrumental with no preposition: piszę długopisem, jadę autobusem, płacę kartą, oddycham ustami. English needs “with” or “by”, so it’s tempting to add z. But z means “together with”, so jadę z autobusem would sound as if the bus were your travel companion.
- **czym? → narzędnik**: The tool or means you use goes in the instrumental with no preposition: piszę długopisem, jadę autobusem, płacę kartą, oddycham ustami. English needs “with” or “by”, so it’s tempting to add z. But z means “together with”, so jadę z autobusem would sound as if the bus were your travel companion.
- **po k: -iem**: The instrumental ending for masculine and neuter words is -em, but after k and g it’s spelled -iem: mleko → mlekiem, Puszek → Puszkiem, pociąg → pociągiem. Polish doesn’t normally write “ke” or “ge” in endings, so the i slips in. Notice too that Puszek loses its e.
- **po g: -iem**: The instrumental ending for masculine and neuter words is -em, but after k and g it’s spelled -iem: mleko → mlekiem, Puszek → Puszkiem, pociąg → pociągiem. Polish doesn’t normally write “ke” or “ge” in endings, so the i slips in. Notice too that Puszek loses its e.
- **interesować się + narzędnik**: Interesować się (to be interested in) takes the instrumental with no preposition: interesuję się historią, muzyką, sportem. English says “in”, but don’t add w. A few other verbs work the same way, such as opiekować się (to look after): opiekuję się kotem.
- **interesować się czym? → narzędnik**: Interesować się (to be interested in) takes the instrumental with no preposition: interesuję się historią, muzyką, sportem. English says “in”, but don’t add w. A few other verbs work the same way, such as opiekować się (to look after): opiekuję się kotem.
- **narzędnik: przymiotnik**: Adjectives and words like “my” match the noun. Masculine and neuter ones end in -ym or -im: małym kotkiem, moim bratem. Feminine ones end in -ą, just like the noun: moją siostrą. That double -ą is a good sign of the instrumental, since the accusative has -ą then -ę: moją siostrę.
- **gdzie? przed + narzędnik**: Przed (in front of), za (behind), nad (above), pod (under) and między (between) all take the instrumental when they say where something is: przed domem, za lodówką, nad stołem, między szafą a ścianą. Think of them as one family. They take the accusative only when something moves there: idę za dom.
- **gdzie? za + narzędnik**: Przed (in front of), za (behind), nad (above), pod (under) and między (between) all take the instrumental when they say where something is: przed domem, za lodówką, nad stołem, między szafą a ścianą. Think of them as one family. They take the accusative only when something moves there: idę za dom.
- **gdzie? nad + narzędnik**: Przed (in front of), za (behind), nad (above), pod (under) and między (between) all take the instrumental when they say where something is: przed domem, za lodówką, nad stołem, między szafą a ścianą. Think of them as one family. They take the accusative only when something moves there: idę za dom.
- **gdzie? między + narzędnik**: Przed (in front of), za (behind), nad (above), pod (under) and między (between) all take the instrumental when they say where something is: przed domem, za lodówką, nad stołem, między szafą a ścianą. Think of them as one family. They take the accusative only when something moves there: idę za dom.
- **z (z czym?) + narzędnik**: Z meaning “with” takes the instrumental for things too: kanapka z serem, chleb z masłem, problemy ze snem. Use it for what something contains or comes with. Before some groups of consonants z becomes ze, simply to make it easier to say. Its opposite, bez, takes the genitive: bez sera.
- **zostać + narzędnik**: Zostać here means “to become”, and what you become goes in the instrumental, exactly as after być: zostać weterynarzem, zostać mamą. The same verb can also mean “to stay”: zostać w domu. In that sense the instrumental isn’t needed.
- **wyjątek: -mi**: The plural instrumental is normally -ami (kotami, siostrami), but a handful of common words take a shorter -mi: dziećmi, ludźmi, gośćmi, przyjaciółmi. There are few enough to learn as they are. You’ll hear them all the time after z: z dziećmi, z ludźmi.
- **słowa na -a → -ą**: In the instrumental the last letter decides the ending, not the person’s gender. Kolega and tata are men, but they end in -a, so they take -ą: z kolegą, z tatą. The words around them stay masculine, which gives the slightly odd-looking z moim kolegą.
- **być czy to jest?**: There are two ways to say what something is. With a subject before “is”, the noun goes in the instrumental: Puszek jest kotem. If you start with to, pointing something out, it stays in the dictionary form: to jest kot. Both mean nearly the same; only the pattern differs.
- **dwa znaczenia „z”**: Z covers two English words. Meaning “with”, it takes the instrumental: z kolegą, z mlekiem. Meaning “from” or “out of”, it takes the genitive: z pracy, z Krakowa. One sentence can hold both: wracam z pracy z kolegą. Ask skąd? (where from?) or z kim? (with whom?) to choose.
- **narzędnik: końcówki**: The instrumental is one of the most regular cases. Masculine and neuter words take -em, written -iem after k and g. Every word ending in -a takes -ą, including men such as kolega. In the plural nearly everything takes -ami. The only regular extra is a vanishing e: Puszek → Puszkiem.
- **narzędnik**: The instrumental covers four things: who or what you’re with (z kotem), what you use (nożem), what someone is (jest kucharzem), and position with pod, nad, przed, za and między. The endings are -em or -iem for masculine and neuter words, -ą for words in -a, and -ami in the plural.
- **czyj + rodzaj**: Polish has three words for “whose”, and you choose by the thing, not the owner. Czyj goes with masculine things (czyj kot), czyja with feminine (czyja miska) and czyje with neuter ones (czyje krzesło). They follow the same pattern as mój, moja, moje, so if you know one you know the other.
- **mój + rodzaj**: “My”, “your” and “our” match the thing that’s owned, not the person who owns it. A man still says moja kotka, because kotka is feminine. The endings are the usual ones: none for masculine (mój, nasz), -a for feminine (moja, nasza) and -e for neuter (moje, nasze).
- **swój + przypadek**: Swój means “one’s own” and points back to whoever is doing the action. It works for every person: I, you, she, they. It also changes case along with its noun: lubię swoją pracę (accusative), je ze swojej miski (genitive). The endings are the same as for mój, so moją → swoją.
- **swój czy jego?**: English “his” can be unclear: “he eats from his bowl”. Whose? Polish settles it. Swój means it belongs to the one doing the action: je ze swojej miski, his own. Jego or jej means it belongs to somebody else: je z jego miski, another cat’s. So choosing the wrong one changes the meaning, not just the grammar.
- **jego, jej, ich**: Jego (his), jej (her) and ich (their) never change, whatever the gender or case of the thing: jego kot, jego siostra, z jego siostrą. Mój, twój, nasz, wasz and swój do change. You may hear ichni or jejny at home, but they’re regional or colloquial. In standard Polish, stick with ich and jej.
- **nasi czy nasze?**: In the plural Polish splits everything into two groups. Nasi, moi and wasi are for groups of people that include at least one man: nasi rodzice, moi bracia. Nasze, moje and wasze are for everything else: women, children, animals and things (nasze siostry, nasze koty). The verbs split the same way: byli and były.
- **mój + przypadek**: Mój, twój, nasz and wasz change case together with the noun they describe. The endings are those of adjectives: -ego for masculine genitive (mojego brata), -im or -ym for masculine instrumental and locative (z moim bratem), -ej for feminine genitive (mojej torby). Work out the noun’s case first, then match it.
- **swój nie opisuje podmiotu**: Swój points back to the subject, so it can’t be part of the subject itself. In “my sister lives in Poznań”, the sister is the one doing the living, so you need moja: moja siostra mieszka w Poznaniu. Once she’s no longer the subject, swój is fine: odwiedzam swoją siostrę.
- **czyj?**: Choose the word for “whose” or “my” by the thing that’s owned: mój szalik, moja miska, moje łóżko. Jego, jej and ich never change. Swój is for something that belongs to whoever is doing the action. With a name, put the owner in the genitive: szalik Mruczka.
- **kto? co? → mianownik**: The nominative is the dictionary form, used for the subject: whoever or whatever does the action or simply is somewhere. Word order won’t tell you, because Polish can put the subject last: na stole stoi herbata. Ask who or what is doing the verb. What’s standing there? Herbata.
- **to jest + mianownik**: After to jest (“this is”), or when jest just means “there is”, the noun stays in the dictionary form: to jest moja siostra, jest świeża kaszanka. Two things change that. “Not” brings in the genitive: nie ma kaszanki. And saying what a named person is brings in the instrumental: Ania jest lekarką.
- **jest + mianownik**: After to jest (“this is”), or when jest just means “there is”, the noun stays in the dictionary form: to jest moja siostra, jest świeża kaszanka. Two things change that. “Not” brings in the genitive: nie ma kaszanki. And saying what a named person is brings in the instrumental: Ania jest lekarką.
- **nie mam + dopełniacz**: Whatever is missing goes in the genitive: nie mam czasu, nie ma chleba. Without “nie” it would be mam czas (accusative) or jest chleb (nominative). It helps to think “there’s none of it”, since the genitive is the “of” case. Nie ma means both “there isn’t” and “he or she doesn’t have”.
- **nie ma + dopełniacz**: Whatever is missing goes in the genitive: nie mam czasu, nie ma chleba. Without “nie” it would be mam czas (accusative) or jest chleb (nominative). It helps to think “there’s none of it”, since the genitive is the “of” case. Nie ma means both “there isn’t” and “he or she doesn’t have”.
- **pomagać komu? → celownik**: The dative marks the person on the receiving end. English treats “help grandma” like “see grandma”, but in Polish you help to someone: pomagam babci, bratu, sąsiadowi. Verbs of giving, thanking, trusting and advising follow the same pattern. If you can ask komu? (to whom?), it’s dative.
- **dawać komu? → celownik**: Giving involves two nouns, and each has its own case. The thing you give is accusative (rybę), and the one who gets it is dative (kotu). Because the endings show who’s who, the order is free: daję kotu rybę and daję rybę kotu mean the same. English needs “to” or word order to do that job.
- **dziękować komu? → celownik**: Thanking uses two cases. The person you thank is dative, as if you were giving them your thanks: dziękuję tacie. The reason comes after za and is accusative: za pomoc, za kolację. Put together: dziękuję mamie za kolację.
- **dziękować za co? → biernik**: Thanking uses two cases. The person you thank is dative, as if you were giving them your thanks: dziękuję tacie. The reason comes after za and is accusative: za pomoc, za kolację. Put together: dziękuję mamie za kolację.
- **komu jest zimno? → celownik**: Polish doesn’t say “I am cold”. It says “it is cold to me”: jest mi zimno. The person who feels it goes in the dative: dziecku jest zimno, pacjentce jest niedobrze, jest jej słabo. There’s no subject at all, so jest never changes. This pattern covers cold, hot, sad, sick, faint and bored.
- **jest komu + jak?**: Polish doesn’t say “I am cold”. It says “it is cold to me”: jest mi zimno. The person who feels it goes in the dative: dziecku jest zimno, pacjentce jest niedobrze, jest jej słabo. There’s no subject at all, so jest never changes. This pattern covers cold, hot, sad, sick, faint and bored.
- **opowiadać komu? → celownik**: When you tell someone something, the listener is dative and the topic comes after o in the locative: opowiem bratu o filmie. So “him” and “about him” look different: opowiem mu, but opowiem o nim. Ask komu? for the listener and o czym? for the topic.
- **widzieć kogo? co? → biernik**: The accusative is for whatever the action lands on directly: what you see, drink, buy, have or want. Test it by asking “what?” right after the verb: piję… co? Kawę. Words in -a take -ę, living masculine words take -a, and objects stay the same. With “nie” in front of the verb, it switches to the genitive.
- **pić co? → biernik**: The accusative is for whatever the action lands on directly: what you see, drink, buy, have or want. Test it by asking “what?” right after the verb: piję… co? Kawę. Words in -a take -ę, living masculine words take -a, and objects stay the same. With “nie” in front of the verb, it switches to the genitive.
- **kupować co? → biernik**: The accusative is for whatever the action lands on directly: what you see, drink, buy, have or want. Test it by asking “what?” right after the verb: piję… co? Kawę. Words in -a take -ę, living masculine words take -a, and objects stay the same. With “nie” in front of the verb, it switches to the genitive.
- **wołasz kogoś → wołacz**: The vocative is only for speaking directly to someone: calling them, greeting them or opening a letter. Common endings are -o (mamo), -u (babciu, kotku) and -e, often with a softened consonant (panie doktorze). With first names, many people just use the dictionary form in casual speech, but titles and terms of affection need the vocative.
- **zwracasz się do kogoś → wołacz**: The vocative is only for speaking directly to someone: calling them, greeting them or opening a letter. Common endings are -o (mamo), -u (babciu, kotku) and -e, often with a softened consonant (panie doktorze). With first names, many people just use the dictionary form in casual speech, but titles and terms of affection need the vocative.
- **wołacz: hej!**: The vocative is only for speaking directly to someone: calling them, greeting them or opening a letter. Common endings are -o (mamo), -u (babciu, kotku) and -e, often with a softened consonant (panie doktorze). With first names, many people just use the dictionary form in casual speech, but titles and terms of affection need the vocative.
- **dopełniacz: kogo? czego?**: The genitive answers kogo? (of whom?) and czego? (of what?). Use it for what’s missing, for owners, for amounts, and after do, bez, dla, od and u. Words in -a take -y or -i: kawa → kawy. Say nie ma… in front of a word and you’ll usually hear the genitive come out by itself.
- **celownik: komu? czemu?**: The dative answers komu? (to whom?) and czemu? (to what?). It’s for the one who receives something: help, a gift, thanks, trust. Feminine words look the same as in the locative (siostrze, mamie), and masculine ones mostly take -owi (sąsiadowi), with a few short ones in -u (kotu, bratu).
- **biernik: kogo? co?**: The accusative answers kogo? (whom?) and co? (what?). It’s for whatever the action lands on: niosę torbę, widzę kota. The sentence test is widzę…, “I see…”. Say that in front of a word and the accusative should follow. For words in -a the ending is -ę.
- **narzędnik: kim? czym?**: The instrumental answers kim? (with or by whom?) and czym? (with or by what?). Its Polish name comes from narzędzie, “tool”, because it marks what you use: jadę pociągiem, piszę długopisem. It’s also used after z meaning “with”, and to say what someone is.
- **miejscownik: o kim? o czym?**: The locative answers o kim? and o czym? (about whom? about what?), as well as gdzie? (where?). Its name comes from miejsce, “place”. It’s the only case that never appears without a preposition, so look for o, w, na, po or przy just before the noun.
- **słowa, które rządzą**: In Polish a verb or preposition “governs” a case, which means it decides the ending of the noun that follows. That’s why it pays to learn them as a pair: szukać czegoś, pomagać komuś, widzieć coś. Once you know what the word in front wants, you no longer have to work out the grammar.
- **pytania: kto? co?**: Kto is “who” and co is “what”, for whoever or whatever does the action or simply is somewhere. They go with the nominative: kto dzwonił? Babcia. Co stoi na stole? Herbata. If you could swap in “he”, “she” or “it” in English, this is the pair you want.
- **pytania: kogo? czego?**: Kogo is for people and czego for things, and together they mark the genitive. Use them after “nie” with a verb like have or see, after do, od, bez and dla, and with szukać, bać się and brakować. English often just says “what” here, so co is the tempting mistake: szukam czego?, not szukam co?
- **pytania: komu? czemu?**: Komu means “to whom” and czemu “to what”, and they mark the dative. Use them for whoever receives something: dawać, pomagać, dziękować and ufać all ask komu? It also covers feelings: komu jest zimno? Czemu is rare in this sense, because in everyday speech it usually means “why”.
- **pytania: kogo? co?**: Kogo is for people and co for things, and together they mark the accusative: widzę kogo?, piję co? Kogo is also the genitive word, so it can’t settle the case alone. Put a thing in its place: if you would ask co? it’s accusative, and if you would ask czego? it’s genitive.
- **pytania: kim? czym?**: Kim is for people and czym for things, and they mark the instrumental: z kim? (together with whom), czym? (using what), kim jest? (what does she do). For “with”, keep the z. For a tool or a means of transport there is no preposition: jadę czym? Tramwajem.
- **pytania: o kim? o czym?**: The locative uses the same words as the instrumental, kim and czym, but only after certain prepositions: o kim?, o czym?, na czym?, w czym? So look at the word in front. After o, w or na it’s the locative; with z, or with no preposition at all, it’s the instrumental.
- **osoba czy rzecz?**: The question words come in pairs, one for people and one for things: kto and co, kogo and czego, komu and czemu, kim and czym. First decide whether you’re asking about a person or a thing, then pick the form. The accusative is the odd one out, pairing kogo with co. Animals usually count with people here.
- **pytania przypadków**: Each case has its own question words, and they’re the quickest test you have. Take the word before the gap and ask the question that sounds natural: pomagam… komu? So it’s dative. Bez… czego? So it’s genitive. Your ear already knows which question fits, even if you’ve never learned the case names.
- **końcówki słów na -a**: Words in -a have clear endings, so they’re perfect for testing a case. Accusative is -ę (kawę), instrumental is -ą (kawą), and genitive is -y or -i (kawy). If you’re unsure about a masculine word such as kota, swap in kawa in the same sentence and see which form appears.
- **biernik czy dopełniacz?**: For living masculine nouns like kot and brat, the accusative borrows the genitive form, so kota can be either one. The ending can’t tell you which, so look at the job it does. Seeing, having and liking take the accusative; missing, lacking and “of” take the genitive. Or swap in kawa: widzę kawę (accusative), nie ma kawy (genitive).
- **wszystkie przypadki**: One short story, seven different jobs for a noun. For each gap, ask what the word in front wants: pije co?, do czego?, z czym?, na czym?, daje komu? The question gives you the case, and the case gives you the ending. When someone is being called by name, it’s the vocative.
- **powitania**: Siema is short for jak się masz? (“how are you?”), but it’s now simply “hi”. Use it with friends and people your age. You may also hear siemka or elo. With strangers, older people or anyone official, say dzień dobry.
- **zgoda**: Spoko comes from spokojnie, “calmly”. It can mean “okay”, “no problem” or “don’t worry about it”, and it can also describe something as decent: spoko film. It’s relaxed and friendly, so it suits friends and family but not a formal email.
- **pożegnania**: Nara is a clipped na razie, “for now”, meaning “see you”. It’s casual and quick, and said sharply it can sound like “get lost”, so tone matters. Na razie itself is softer. With people you don’t know well, use do widzenia.
- **nabieranie**: Ściema is a lie, trick or made-up excuse, and the verb is ściemniać. Wkręcać kogoś means to have someone on, usually as a joke: nie wkręcaj mnie! is “don’t mess with me!” Neither is vulgar, but both are strictly informal.
- **pieniądze**: Hajs and kasa both mean money. Kasa is milder, and almost everyone uses it in conversation. Hajs sounds younger and more streetwise. Both change case like normal nouns: nie mam kasy, dużo hajsu. In a bank or a work email, use pieniądze.
- **wpadki**: Przypał is an embarrassing or risky situation, especially one where you’ve been caught or might be: ale przypał! It overlaps with wpadka, the neutral word for a slip-up. Robić przypał means to cause that kind of embarrassment. It’s mostly used by younger people.
- **zainteresowania**: Zajawka is a strong, enthusiastic interest: mam zajawkę na szachy, “I’m really into chess”. It takes na plus the accusative. The standard phrase is interesuję się, which takes the instrumental: interesuję się szachami. Zajawka sounds warmer and more excited.
- **śmiech**: Beka means a good laugh or something hilarious: ale beka! Careful with mieć z kogoś bekę, which means to laugh at someone and can be unkind. The literal meaning of the related verb bekać is “to burp”, so it stays well away from formal situations.
- **myślenie**: Kminić means to think hard or figure something out: kminię, jak to zrobić. It’s a younger, informal version of zastanawiać się or kombinować. You’ll also hear nie kminię, “I don’t get it”. At work or school, zastanawiam się is the safe choice.
- **narzekanie**: Lipa is literally a linden tree, but in slang it means something weak, disappointing or fake: ale lipa! It’s mild and used by all ages. For something worse, people say masakra, and for something embarrassing, żenada.
- **nowe słowa**: These are recent words, used mainly by teenagers and often half as a joke. It’s useful to understand them, but slang this new dates quickly and can sound forced from an adult. Spoko, siema and kasa have been around for decades and are much safer to use yourself.
- **chwalenie**: Sztos means something brilliant: ten koncert to sztos! It’s used as a noun, so it doesn’t change to match what you’re praising. Milder options are super, ekstra and git. All are fine among friends; in a formal setting say świetny or znakomity.
- **rozumienie**: Ogarniać has two everyday meanings: to understand (nie ogarniam tego) and to get something sorted or under control (ogarnę to jutro). With “nie”, what you don’t understand goes in the genitive, as with any negated verb. The neutral word is rozumieć.
- **zapraszanie**: Wbijać here means to drop by: wbijaj do mnie! is “come over!” It takes do plus the genitive, just like the standard przychodzić: do mnie, do Kasi. Literally it means to hammer something in, so the picture is of someone bursting through the door.
- **slang + dopełniacz**: Slang nouns follow exactly the same grammar as ordinary ones. After bez, after “not having”, and after amounts, you need the genitive: bez spiny, nie mam kasy, mało hajsu. Getting the ending right matters, because it’s what makes slang sound natural rather than borrowed.
- **slang + narzędnik**: Even in slang or a quick text, z meaning “with” takes the instrumental: z ziomkiem, z Łatką. Ziomek is a mate or buddy. It ends in k, so the ending is spelled -iem, and the e before the k drops out: ziomek → ziomkiem, like Puszek → Puszkiem.
- **kiedy nie używać**: Polish has a clear line between casual and formal speech, and crossing it can sound rude. In offices, with doctors, teachers and older people you don’t know, use dzień dobry and pan or pani with the he/she verb form. Slang belongs with friends, family and people your age who use it first.
- **slang: czasowniki**: Ogarniać and kumać both mean “to get it”. They’re regular verbs in the -am group: ogarniam, ogarniasz, ogarnia, just like czytam. With “nie”, whatever you don’t get goes in the genitive: nie kumam tego żartu, nie ogarniam tej gry.
- **stałe zwroty**: Na maksa means “to the max” or “completely”: bawiliśmy się na maksa. It’s a fixed phrase, so the ending never changes. You can use it with verbs or adjectives: zmęczony na maksa. It’s informal but harmless.
- **slang czy oficjalnie?**: Most slang words have a neutral twin: siema and dzień dobry, hajs and pieniądze, kumać and rozumieć, nara and do widzenia. The meaning is the same, but the relationship is different. If you’d call the person pan or pani, choose the neutral word.
- **chwalenie i narzekanie**: Sztos, ekstra and git are praise, from “brilliant” to “fine, good”. Lipa, żenada and obciach are complaints: lipa is a let-down, while żenada and obciach are about embarrassment. They’re often said on their own after ale: ale sztos!, ale obciach!
- **slang na czacie**: In chats people drop greetings, shorten words and mix in slang, but the grammar stays. After do you still need the genitive, after z the instrumental, and “nie” still changes the ending. The relaxed part is the vocabulary, not the cases.
- **slang i grzeczność**: The same person will say spoko to a friend and nie ma problemu to a teacher. Polish speakers switch all the time, depending on who’s listening. If you’re not sure, start politely. It’s easy to relax later, but hard to undo sounding rude.
- **waga → dopełniacz**: As soon as you give a weight, the food goes in the genitive, because you’re asking for an amount “of” it: 20 deka szynki, pół kilo kiełbasy, kilogram kapusty. Without a weight you simply ask for the thing, in the accusative: poproszę szynkę. So poproszę doesn’t change the ending; the weight does.
- **dwa czy dwie?**: “Two” depends on gender. Use dwie for feminine words (dwie bułki, dwie kiełbasy, dwie tabletki) and dwa for masculine and neuter ones (dwa kabanosy, dwa jajka). To check, think of one: jedna bułka means dwie, jeden or jedno means dwa. Three and four are easier: trzy and cztery fit both.
- **pytania w sklepie**: Deli conversations follow a script. Co podać? asks what you’d like, W kawałku czy w plasterkach? asks how you want it, and Coś jeszcze? asks whether you want more. You finish with to wszystko, “that’s everything”. Knowing the script means you can follow even when the assistant talks fast.
- **waga**: A deka is 10 grams, short for dekagram. Polish shops use it for cold cuts and cheese, so 10 deka is 100 g and 25 deka is 250 g, a little over half a pound. The word deka never changes. In the US, 20 deka is just under half a pound.
- **móc + bezokolicznik**: After móc (can, may, might), the next verb stays in its basic form, which nearly always ends in -ć: czy może pani pokroić?, to może zaboleć. It’s just like English “can slice”, not “can slices”. The same goes for chcieć, musieć and powinien: muszę iść, chcę kupić.
- **opakowanie → dopełniacz**: A container works like a measure, so what’s inside goes in the genitive: słoik ogórków, kostka masła, butelka wody. Countable things are plural (ogórków), and things you can’t count are singular (masła). Only the container changes with the sentence: poproszę butelkę wody.
- **2, 3, 4 → liczba mnoga**: After 2, 3 and 4, use the ordinary plural, the same form as in “these are…”: trzy bułki, dwa tygodnie, trzy szwy. From 5 up, it changes to the genitive plural: pięć bułek, pięć tygodni, pięć szwów. So the real dividing line in Polish is between 4 and 5, not between 1 and 2.
- **poproszę + biernik**: Poproszę is the polite way to order, like “I’d like” or “could I have”. The thing you want is accusative: kaszanka → poproszę kaszankę, kawa → poproszę kawę. Objects that end in a consonant don’t change: poproszę chleb. Any words with the noun change too: jedną kaszankę.
- **zamawianie**: An order usually mixes two patterns. By weight or in bigger numbers, use the genitive: 20 deka szynki, dziesięć kabanosów. For 1 to 4 pieces, use the accusative or ordinary plural: jedną bułkę, trzy kiełbasy. Listen for the amount first, and the ending follows from it.
- **ilości**: Weights, containers and numbers from 5 up all pull the genitive: pół kilo sera, słoik ogórków, osiem parówek. Only 2, 3 and 4 take the ordinary plural: cztery parówki. The verb gives a clue too: zostały cztery, but zostało pięć.
- **dolega komu?**: Co panu dolega? is the classic polite opening, roughly “what’s troubling you?” Dolegać takes the dative, so it’s panu for a man and pani for a woman. Think of it as trouble happening to someone. Compare boli, which takes the accusative: co pana boli?, co panią boli?
- **boli kogo?**: In Polish the body part does the hurting, and the person it hurts is accusative: boli pana głowa, literally “the head hurts you”. So it’s pana or panią, pacjenta or pacjentkę, and mnie for yourself. The body part stays in the dictionary form, because it’s the subject.
- **pan, pani + 3. osoba**: Pan and pani mean “you”, but grammatically they’re “the gentleman” and “the lady”. So the verb takes the he/she form: pan bierze, pani pali. Mixing pan with a “ty” verb (pan bierzesz) sounds rude or uneducated. Use this with every adult patient, unless you’ve agreed to be on first-name terms.
- **rodzaj: pan czy pani?**: Words describing the patient match their gender: uczulony for a man, uczulona for a woman. It works like any adjective: chory and chora, zmęczony and zmęczona. When you speak to a couple or a family, use państwo with the plural: czy są państwo uczuleni?
- **czas przeszły: miał pan**: Polish past-tense verbs show gender. To a man: miał pan, brał pan. To a woman: miała pani, brała pani. The endings -łeś and -łaś (miałeś, brałaś) belong to ty, so don’t combine them with pan or pani. For yourself, it’s zbadałem if you’re a man and zbadałam if you’re a woman.
- **czas przeszły: miała pani**: Polish past-tense verbs show gender. To a man: miał pan, brał pan. To a woman: miała pani, brała pani. The endings -łeś and -łaś (miałeś, brałaś) belong to ty, so don’t combine them with pan or pani. For yourself, it’s zbadałem if you’re a man and zbadałam if you’re a woman.
- **czas przeszły: brała pani**: Polish past-tense verbs show gender. To a man: miał pan, brał pan. To a woman: miała pani, brała pani. The endings -łeś and -łaś (miałeś, brałaś) belong to ty, so don’t combine them with pan or pani. For yourself, it’s zbadałem if you’re a man and zbadałam if you’re a woman.
- **chorować na + biernik**: Having an illness is chorować na plus the accusative: na cukrzycę, na nadciśnienie, na astmę. The same na appears in leczyć się na (to be treated for) and lek na (medicine for). One oddity: rak also means “crayfish”, and the disease keeps the animal’s ending, so it’s na raka.
- **pytania o ból**: Promieniować is the everyday clinical word for pain that spreads, and patients generally understand it. It goes with do plus the genitive: do ręki, do żuchwy, do pleców. If a patient looks unsure, try czy ból gdzieś się przenosi?, “does the pain move anywhere?”
- **liczba mnoga: -ły czy -li?**: Past-tense plurals come in two forms. The -li ending is only for groups that include a man: pacjenci przyszli. Everything else takes -ły: women, children, animals and all things, such as objawy zaczęły się and bóle ustąpiły. Symptoms are things, so it’s always -ły.
- **mieć + biernik**: What a patient has goes in the accusative: gorączkę, wysypkę, miesiączkę. Words in -a take -ę, while plural things such as pytania don’t change. If the answer is no, it flips to the genitive: nie mam gorączki, nie mam pytań. You’ll hear both patterns constantly in a history.
- **biernik: -ść bez zmian**: Feminine words that end in a consonant, including all those in -ść, look the same in the accusative as in the dictionary: stracić przytomność, zacisnąć pięść, mieć duszność. Only feminine words ending in -a take -ę. In the genitive they do change: utrata przytomności.
- **zwroty: wywiad**: History-taking has set phrases that patients recognise straight away: od kiedy? (since when?), na co się pan leczy? (what conditions do you have?), jakie leki bierze pan na stałe? (regular medicines). Short, familiar questions work better than textbook terms, especially with older patients.
- **uczulony na + biernik**: Being allergic is uczulony or uczulona na plus the accusative: na penicylinę, na orzechy, na lateks. English says “to”, so take care not to use do. You may also hear the noun: mam uczulenie na penicylinę. Na and the accusative stay the same.
- **dolega komu? boli kogo?**: The verb decides which form of “you” you need. Things that affect the person directly take the accusative, pana or panią: boli, zbadam, osłucham, skieruję. Things done for the person take the dative, panu or pani: dolega, zmierzę ciśnienie, pobiorę krew, przepiszę lek. In reports, he is go or mu, and she is ją or jej.
- **kogo? czy komu?**: The verb decides which form of “you” you need. Things that affect the person directly take the accusative, pana or panią: boli, zbadam, osłucham, skieruję. Things done for the person take the dative, panu or pani: dolega, zmierzę ciśnienie, pobiorę krew, przepiszę lek. In reports, he is go or mu, and she is ją or jej.
- **ty czy pani?**: With children use ty: co cię boli?, otwórz buzię, pokaż gardło. With adults use pan or pani, and turn commands into proszę plus the infinitive: proszę otworzyć usta. Using ty with an adult stranger can come across as disrespectful, even when you mean to be friendly.
- **wywiad: ból**: A pain history in Polish follows the order you’d expect: what’s wrong (co panu dolega?), since when (od kiedy?), whether it spreads (czy promieniuje?), and past problems (czy miał pan kiedyś…?). Watch how “you” changes along the way: panu dolega, pana boli, pan miał.
- **wywiad: choroby i leki**: Background questions mostly ask with na: uczulony na, leczyć się na, chorować na, each with the accusative. The verbs stay in the he/she form with pani: pani leczy się, pani brała. And kilka (“a few”) takes the genitive plural: kilka pytań.
- **zbadać kogo?**: Examining or referring a patient acts on the person directly, so “you” is accusative: zbadam pana, zbadam panią, skieruję panią do specjalisty. The common slip is saying pani, which is the dative. That form is for things you do for her: zmierzę pani ciśnienie.
- **skierować kogo?**: Examining or referring a patient acts on the person directly, so “you” is accusative: zbadam pana, zbadam panią, skieruję panią do specjalisty. The common slip is saying pani, which is the dative. That form is for things you do for her: zmierzę pani ciśnienie.
- **zmierzyć komu?**: Here the thing you act on is the blood pressure, the blood or the medicine, and that’s accusative. The patient is the one it’s done for, so they’re dative: zmierzę panu ciśnienie, pobiorę pani krew, przepiszę panu lek. Polish often uses this dative where English says “your”.
- **pobrać komu?**: Here the thing you act on is the blood pressure, the blood or the medicine, and that’s accusative. The patient is the one it’s done for, so they’re dative: zmierzę panu ciśnienie, pobiorę pani krew, przepiszę panu lek. Polish often uses this dative where English says “your”.
- **przepisać komu?**: Here the thing you act on is the blood pressure, the blood or the medicine, and that’s accusative. The patient is the one it’s done for, so they’re dative: zmierzę panu ciśnienie, pobiorę pani krew, przepiszę panu lek. Polish often uses this dative where English says “your”.
- **słownictwo: oddech**: Wdech is breathing in and wydech is breathing out. The prefixes help: w- means “in” and wy- means “out”, as in wejść (go in) and wyjść (go out). Oddech is breath in general. The usual sequence is: wdech, proszę wstrzymać oddech, i wydech.
- **proszę + bezokolicznik**: The polite way to give an instruction is proszę plus the basic form of the verb: proszę oddychać, proszę usiąść, proszę nie odstawiać leku. The ending is always the dictionary one, so you never have to think about gender. Don’t mix it with a command form: proszę oddychaj is wrong. Commands on their own are for children and people you call ty.
- **słownictwo: polecenia**: Exam instructions reuse a small set of verbs: zgiąć (bend), wyprostować (straighten), podnieść (raise), podwinąć (roll up), zakaszleć (cough), mrugać (blink). All of them follow proszę in the basic form. If a patient hesitates, show the movement as you say it.
- **czasownik: ja**: Polish verbs show who’s acting, so you usually leave out ja. The -m or -ę ending means “I”: naciskam (I press), badam (I examine), widzę (I see). In czy boli, kiedy naciskam? the patient understands that you’re the one pressing without you saying so.
- **słuchać + dopełniacz**: Słuchać and posłuchać (to listen to) take the genitive, with no word for “to”: posłucham płuc, słucham muzyki. The clinical verb osłuchać is different and takes the accusative: osłucham płuca, osłucham serce. Both are correct, as long as you keep each with its own case.
- **słownictwo: badanie**: Osłuchać is to listen with a stethoscope, opukać to tap (percuss) and zbadać palpacyjnie to feel by hand. Patients don’t need those terms, so say posłucham płuc or dotknę brzucha. A tool goes in the instrumental with no preposition: stetoskopem.
- **patrzeć na + biernik**: Looking at something is patrzeć na plus the accusative: patrzeć na palec, na lampę, na mnie. Even though na can mean “on”, nothing is located here, so it isn’t locative. Palec is an object, so it stays the same, while lampa would become lampę.
- **jak czytać wyniki**: Blood pressure is read with na, where English says “over”: sto trzydzieści na osiemdziesiąt. Patients call the first number górne (upper) and the second dolne (lower). They may simply say ciśnienie mam sto trzydzieści, giving you only the upper one, so ask for both.
- **dotknąć + dopełniacz**: Dotknąć (to touch) takes the genitive, which surprises English speakers because touching feels like a direct action: dotknąć nosa, dotknąć brzucha. What you touch it with is instrumental, with no preposition: palcem. So: proszę dotknąć palcem nosa.
- **badanie**: During an exam you switch between two forms of “you”. What you do to the patient is accusative (zbadam panią), and what you do for them is dative (zmierzę pani ciśnienie). Instructions stay simple: proszę plus the infinitive. Telling patients each step before you do it also helps them relax.
- **badanie krwi**: Drawing blood has its own short script: pobiorę panu krew, czy jest pan na czczo?, proszę podwinąć rękaw, proszę zacisnąć pięść, lekkie ukłucie. Na czczo means fasting and never changes. The patient is dative, because you’re taking the blood “from him, for him”.
- **skierować na + biernik**: You refer a patient na a test or procedure, with the accusative: na tomografię, na prześwietlenie, na badanie krwi. For a person or place it’s do with the genitive: do kardiologa, do szpitala. Words in -a take -ę, and neuter ones like prześwietlenie don’t change.
- **ile razy?**: Raz is “once” and becomes razy for every other number: dwa razy, trzy razy, pięć razy. Unusually, it doesn’t switch forms at 5. Add dziennie for “a day”: trzy razy dziennie. If the exact timing matters, use co: co osiem godzin, “every eight hours”.
- **po + miejscownik**: Po meaning “after” takes the locative: po jedzeniu, po operacji, po południu. Its opposite, przed (before), takes the instrumental: przed jedzeniem. It’s worth learning these two as a pair, because a patient has to hear the difference to take the medicine correctly.
- **jeśli + przyszłość**: After jeśli (if), Polish uses the future when you mean something that may happen later: jeśli pojawi się gorączka. English uses the present there (“if a fever appears”), so it’s easy to copy the wrong tense. Finish with a clear instruction: proszę zadzwonić.
- **prosty język**: Many Polish medical words come from Latin or Greek and mean little to patients. There’s nearly always an everyday partner: hipertensja is wysokie ciśnienie, tachykardia is szybki puls, hipoglikemia is niski cukier. Using the plain one, or saying both, makes it far more likely that the plan is understood.
- **słownictwo: dokumenty**: Zwolnienie lekarskie is a sick note that excuses someone from work. In Poland people often call it L4, after an old form number. Other papers patients ask about are recepta (prescription), skierowanie (referral) and zaświadczenie (a certificate). Patients in the US may use these Polish names for the local versions.
- **przed + narzędnik**: Przed takes the instrumental whether it means “before” in time (przed jedzeniem, przed snem) or “in front of” in space (przed domem). Its partner po, “after”, takes the locative: po jedzeniu. The endings sound different, so say them clearly when you explain a dose.
- **na + biernik**: When na gives the purpose, what you’re coming or going for, it takes the accusative: na kontrolę, na wizytę, na badanie. Nothing is located there, so it’s not the locative. Compare na wizycie, “during the visit”, which does say where or when something is.
- **recepta czy przepis?**: This is a classic false friend. Recepta looks like “recipe” but means a prescription. A cooking recipe is przepis, which can also mean a regulation. The verb does link to medicine, though: przepisać lek means “to prescribe a medicine”.
- **lek na + biernik**: Medicine “for” a problem is lek na plus the accusative, naming what it fights: na ból, na kaszel, na nadciśnienie. If you name the person who’ll take it, use dla and the genitive: lek dla dziecka. So na is for the illness, and dla is for the patient.
- **przez czy za?**: These two time words are easy to confuse, and mixing them up can matter. Przez tydzień is how long something lasts: take it for a week. Za tydzień is when something happens: come back a week from now. Both take the accusative, so only the small word carries the difference.
- **do kogo? na co?**: Do goes with a person or place and takes the genitive: do okulisty, do szpitala. Na goes with the purpose or event and takes the accusative: na badanie, na operację. One sentence often uses both: skieruję panią do okulisty na badanie wzroku. Who first, then what for.
- **ostrzeżenia**: Safety advice needs to be short and unmistakable. The usual pattern is jeśli plus the future, then proszę with the infinitive: jeśli pojawi się duszność, proszę wezwać pogotowie. Od razu means “right away”. Give the emergency number for where the patient lives: 112 in Poland, 911 in the US.
- **diagnoza i dawki**: This conversation combines the main treatment patterns: zapalenie plus the genitive (płuc), przepiszę plus the dative (panu), one tablet in the accusative (tabletkę), przez for how long, and za for when to come back. Each small word tells you which ending comes next.
- **sprawdzanie zrozumienia**: Asking a patient to repeat the plan is much more reliable than asking czy pan rozumie?, because most people simply say yes. A polite way is czy może mi pani powtórzyć, jak brać ten lek? After może, the verb stays in its basic form: powtórzyć.
- **mowa pacjentów: ból**: Patients describe back pain in folk terms. Krzyż here is the lower back, not a cross, and strzyka suggests sudden sharp twinges. Korzonki, “little roots”, refers to the nerve roots and is used loosely for any bad lower back pain. It’s the patient’s own label, not a diagnosis, so ask where it hurts and whether it runs down the leg.
- **mowa pacjentów: choroby**: Older patients often say cukier (“sugar”) for diabetes, as some English speakers do. You may hear mam cukier or choruję na cukier. They may also call hypertension just ciśnienie: mam ciśnienie. In your notes, use cukrzyca and nadciśnienie.
- **mowa pacjentów: brzuch**: Digestive problems have plain names that most patients will use: zgaga (heartburn), wzdęcia (bloating), zaparcie (constipation), biegunka (diarrhoea). Many feel shy and hint instead, for example nie byłam w toalecie. A calm, direct follow-up helps: kiedy ostatnio był stolec?
- **mowa pacjentów: oddech**: Zatyka mnie literally means “it’s blocking me up”, and patients say it when they can’t catch their breath, often on stairs or in the cold. In other situations it can mean a blocked nose or ears. Check with a plain question: czy brakuje panu powietrza? The clinical term is duszność.
- **mowa pacjentów: nerwy**: Drętwieć means to go numb. The body part is the subject and the person is dative: drętwieją mi palce, literally “the fingers go numb to me”. Patients may add mrowienie (tingling) or say mrówki mi chodzą po ręce, “ants are walking on my arm”. Ask which fingers, and when it happens.
- **mowa pacjentów: infekcje**: Łamie mnie w kościach sounds alarming, because łamać means “to break”. But it’s a common way to describe the all-over aching that comes with flu or a cold. For a real fracture people say złamałem rękę, or mam złamaną rękę.
- **mowa pacjentów: operacje**: Patients name organs informally. Woreczek, “little sac”, is the gallbladder, and wyrostek is the appendix. Wycięli mi… means “they cut out my…”, with no mention of who. Formally the organs are pęcherzyk żółciowy and wyrostek robaczkowy. Don’t confuse pęcherzyk with pęcherz, the bladder.
- **mowa pacjentów: leki**: Many patients know what a medicine does but not what it’s called: coś na rozrzedzenie krwi, something to thin the blood. The formal term is lek przeciwzakrzepowy, literally “anti-clotting”. Asking to see the box or a list usually works best: czy ma pan opakowanie albo listę leków?
- **mowa pacjentów: serce**: Kołatać means to knock or rattle, so serce mi kołacze is a pounding, racing or uneven heartbeat. The formal noun is kołatanie serca, palpitations. Patients may also say serce mi wali (it’s pounding) or serce mi skacze (it’s jumping). Ask how long it lasts and whether it starts suddenly.
- **mowa pacjentów: omdlenia**: Zrobiło mi się ciemno przed oczami, “it went dark before my eyes”, describes nearly fainting. The person is dative (mi), as in jest mi słabo. If they really did pass out, they’ll say zemdlałem or straciłem przytomność. It’s worth asking which of the two happened.
- **mowa pacjentów: dzieci**: Children and their parents use gentle words: siusiu (wee), kupka (poo), brzuszek (tummy), buzia (mouth or face). In notes the words are mocz (urine) and stolec (stool). With adults, a neutral everyday question is czy ma pan problemy z oddawaniem moczu?
- **skarżyć się na + biernik**: Skarżyć się na (to complain of) is the standard phrase in Polish notes and handovers. What follows na is accusative: na ból brzucha, na duszność, na gorączkę. It carries no criticism, just like “the patient complains of” in English. An equally common option is zgłasza ból.
- **boli czy bolą?**: The body part is the subject, so the verb must match it: boli for one thing (boli głowa), bolą for several (bolą nogi, bolą oczy). Plecy (back) catches people out, because Polish treats it as plural: bolą plecy. The number of patients makes no difference.
- **od + dopełniacz**: Od means “since” or “for” when something is still going on, and it takes the genitive: od tygodnia, od poniedziałku, od dwóch dni. Polish uses the present tense with it: kaszle od tygodnia, where English says “has been coughing for a week”. Tydzień changes a lot: tygodnia.
- **czasownik: on, ona**: For “he” and “she”, verbs like czuć się end in -e: pacjentka czuje się źle. The “I” form ends in -ę: czuję się. In fast speech the two sound almost alike, so the difference shows up mainly in writing. In a report about a patient you need the -e.
- **potocznie czy medycznie?**: You need both sets of words: the everyday ones to understand the patient, and the medical ones for the chart. Korzonki roughly matches rwa kulszowa, woreczek is pęcherzyk żółciowy, and cukier is cukrzyca. A folk term is only a starting point, so confirm it before writing it down as a diagnosis.
- **słownictwo: ciało**: These words come up constantly but are rarely used at home. Watch for kostka, which is the ankle but also a cube (as in kostka masła), and for noga, which means the whole leg, often including the foot. The foot alone is stopa, and pięta is the heel.
- **przekazywanie dyżuru**: A handover in Polish is brief and in the present tense: skarży się na ból, ma gorączkę, nie ma apetytu, jest uczulona na penicylinę. Notice the switch after “nie”: gorączkę is accusative, but apetytu is genitive. How she feels is dative: jest jej niedobrze.
- **mowa pacjentów**: Patients rarely separate symptoms neatly. This one mixes flu (łamie mnie w kościach, leci mi z nosa) with back pain (strzyka mnie w krzyżu). Repeat the phrase back in plain words to check it, then ask od kiedy? for each complaint. Your own “you” form still follows the verb: boli pana.
- **jeden, jedna, jedno**: Jeden is the one number that acts just like an adjective. It matches its noun in gender and case: jeden kot, jedna kawa, jedno dziecko, then widzę jednego kota, piję jedną kawę, nie ma jednego buta. If you can say the noun with dobry or mały, you can swap in jeden with the same ending.
- **mężczyźni: dwaj albo dwóch**: For 2, 3 and 4 men, Polish gives you two correct patterns. Either dwaj panowie czekają (nominative, plural verb) or dwóch panów czeka (genitive, singular verb). The same goes for trzej and trzech, czterej and czterech. Just don’t mix them. As an object there is only one choice: mam dwóch braci, znam trzech lekarzy.
- **mężczyźni od 5: pięciu**: Counting only men or boys, 5 and up take -u: pięciu mężczyzn, sześciu lekarzy, dziesięciu kolegów. Women, animals and things keep the plain number: pięć kobiet, sześć kotów. The verb is singular in both cases: pięciu mężczyzn czeka, pięć kobiet czeka.
- **dzieci i grupy mieszane → dwoje**: Polish has a second set of numbers, called collective: dwoje, troje, czworo, pięcioro, sześcioro. Children take it (dwoje dzieci), and so do groups of men and women together. That makes it precise: dwóch lekarzy usually means two men, dwie lekarki two women, and dwoje lekarzy one of each. The noun is genitive and the verb is singular: troje dzieci śpi.
- **młode zwierzęta → dwoje**: Words for baby animals that end in -ę (kocię, szczenię, cielę) take the collective set: dwoje kociąt, troje szczeniąt, pięcioro cieląt. The noun is genitive plural, in -ąt. Everyday words such as kotek and kociak are ordinary masculine nouns, so they go with dwa: dwa kotki, dwa kociaki.
- **drzwi, nożyczki, oczy → dwoje**: Some nouns exist only in the plural, so dwa and dwie have no gender to match. These take the collective set: dwoje drzwi, troje nożyczek. Eyes and ears join them: dwoje oczu, dwoje uszu. For things that come in pairs you can also count the pairs: dwie pary nożyczek, dwie pary spodni.
- **dopełniacz: dwojga, trojga**: In the genitive the collective set ends in -ga: dwojga, trojga, czworga, pięciorga. You need it in the usual genitive places: after dla, od, do and bez, after “nie ma”, and for owners. The noun is genitive as well: dla dwojga dzieci, pokój trojga dzieci.
- **celownik i miejscownik: dwojgu**: Dative and locative share one ending in the collective set, -gu: dwojgu, trojgu, czworgu, pięciorgu. Here the noun follows the case too: daję dwojgu dzieciom (dative), mówię o dwojgu dzieciach (locative). So the noun shows you which of the two cases it is.
- **narzędnik: dwojgiem**: In the instrumental the collective set ends in -giem: dwojgiem, trojgiem, czworgiem, pięciorgiem. The surprise is the noun, which stays in the genitive: z dwojgiem dzieci, not “z dwojgiem dziećmi”. Compare the ordinary numbers, where both words change: z dwoma kotami.
- **dwoje: odmiana**: The collective set has only four forms. Dwoje is for the subject and the object, dwojga for the genitive, dwojgu for the dative and locative, and dwojgiem for the instrumental. The rest copy it: troje, trojga, trojgu, trojgiem, and czworo, czworga, czworgu, czworgiem. From four up, the first form ends in -oro.
- **dopełniacz: dwóch, pięciu**: A number changes along with its noun. In the genitive you get dwóch, trzech, czterech, and then -u from five up: pięciu, sześciu, siedmiu, ośmiu. It’s easy to miss, because after 5 the noun already looks genitive: pięć osób, but dla pięciu osób. Watch for dla, od, do, bez and “nie”.
- **celownik: dwóm, trzem, pięciu**: In the dative, 2, 3 and 4 end in -m: dwóm, trzem, czterem. From five up it’s -u, the same form as the genitive: pięciu, sześciu, dziesięciu. The noun is dative plural in -om either way: trzem kotom, pięciu osobom. Dwom is a correct variant of dwóm.
- **narzędnik: dwoma, pięcioma**: In the instrumental, numbers end in -ma: dwoma, trzema, czterema, pięcioma, sześcioma. The noun usually ends in -ami: z trzema kotami. Only “two” cares about gender: dwiema is for feminine words (z dwiema siostrami), while dwoma works with every gender.
- **miejscownik: dwóch, pięciu**: In the locative the numbers look exactly like the genitive: dwóch, trzech, czterech, pięciu, sześciu. Only the noun is different, with -ach: o dwóch filmach, w sześciu krajach, po czterech przystankach. So if you know the genitive numbers, you already know these.
- **11-90: dwunastu, dwudziestu**: Teens and tens change too, and 12 and 20 also change in the middle: dwanaście → dwunastu, dwadzieścia → dwudziestu. Others are simpler: piętnaście → piętnastu, trzydzieści → trzydziestu, pięćdziesiąt → pięćdziesięciu. That -u form covers the genitive, dative and locative. The instrumental has -oma: dwunastoma, dwudziestoma.
- **liczby złożone: obie części**: In numbers like 25 or 43, the tens and the ones both change: dwadzieścia pięć → dwudziestu pięciu, czterdzieści trzy → czterdziestu trzech. Take each half separately, put it in the right case and say them together. The exception is a final jeden, as in 21, which never changes.
- **21, 31: „jeden” się nie zmienia**: On its own, jeden changes all the time. At the end of a longer number it’s frozen, whatever the gender or case: dwadzieścia jeden kobiet, dla dwudziestu jeden osób, trzydzieści jeden dni. The noun is genitive plural, as after 5. So 21 isn’t like 22, which takes dwadzieścia dwa koty.
- **setki: stu, dwustu, pięciuset**: The hundreds come in two groups. Sto, dwieście, trzysta and czterysta end in -u in the genitive: stu, dwustu, trzystu, czterystu. From 500 to 900 the first half changes and -set stays put: pięciuset, sześciuset, dziewięciuset. You’ll need these with money after “nie mam” and brakuje.
- **tysiąc i milion**: Tysiąc and milion behave like ordinary masculine nouns, so you count them the way you count cats: jeden tysiąc, dwa tysiące, pięć tysięcy; jeden milion, dwa miliony, pięć milionów. Whatever you’re counting comes after them in the genitive plural: dwa tysiące złotych, pięć tysięcy osób.
- **oba, obie, oboje**: Words for “both” copy the words for “two”. Dwa gives oba (oba koty), dwie gives obie (obie książki), dwaj gives obaj (obaj bracia), and dwoje gives oboje for a man and a woman (oboje rodzice). They change by case as well: z obiema siostrami, dla obu braci.
- **półtora czy półtorej?**: One and a half has just two forms. Półtora goes with masculine and neuter words (półtora kilograma, półtora roku, półtora jabłka) and półtorej with feminine ones (półtorej godziny, półtorej łyżki). The noun is genitive singular. Neither form changes any further, even after a preposition: po półtorej godziny.
- **kilka, kilku, kilkoro**: Kilka (a few) works like pięć. The plain form is for women, animals and things (kilka kobiet, kilka kotów), kilku is for men (kilku panów), and kilkoro is for children and mixed groups (kilkoro dzieci). In other cases it changes the same way too: od kilku dni, z kilkoma osobami.
- **data: pierwszego, drugiego**: Dates use “first, second, third” in the genitive: pierwszego marca, drugiego maja, dwudziestego piątego grudnia. There’s no word for “on”. The same form answers “what’s the date?”: dzisiaj jest trzeciego maja. From 21 up, both parts become “-th” words, including the one: dwudziestego pierwszego. The month is genitive in every case.
- **godzina: o piątej**: Clock times use “fifth”, not “five”, because the feminine word godzina is understood. The plain form is -a: jest piąta. After o, do, od and po it’s -ej: o piątej, do piętnastej, po ósmej. Schedules and work hours usually use the 24-hour clock, so 3 pm is piętnasta.
- **rok: zmienia się końcówka**: In a year, only the tens and ones become “-th” words, and only they change: w tysiąc dziewięćset dziewięćdziesiątym roku, w dwa tysiące dwudziestym szóstym roku. The thousands and hundreds stay as they are. “In” a year is w plus the locative, which gives the ending -ym or -im.
- **dwa, dwie czy dwoje?**: Ask what you’re counting. Masculine things and animals, and neuter words, take dwa (dwa telefony, dwa okna). Feminine words take dwie (dwie kawy). Children, baby animals in -ę and plural-only words take dwoje, followed by the genitive (dwoje dzieci, dwoje kociąt). Men have their own forms: dwaj or dwóch.
- **liczby w zdaniu**: Take two steps. First, what are you counting? Children and mixed groups need the dwoje set, men need dwóch or pięciu, and everything else uses the ordinary numbers. Second, what case does the sentence ask for? Dla and od pull the genitive, z (with) the instrumental. Dates and clock times use drugiego and piątej instead.
- **nazwy miesięcy**: In order: styczeń, luty, marzec, kwiecień, maj, czerwiec, lipiec, sierpień, wrzesień, październik, listopad, grudzień. Some names are easy to picture: kwiecień has kwiaty (flowers), lipiec has lipy (linden trees), and in listopad the leaves (liście) fall. All twelve are masculine: ten maj, ten grudzień.
- **pory roku: nazwy**: The four seasons are wiosna (spring), lato (summer), jesień (autumn) and zima (winter). Together they’re pory roku, “times of the year”. Lato is neuter and the other three are feminine, including jesień, which doesn’t end in -a: ta jesień, piękna jesień.
- **kiedy? w styczniu**: To say “in” a month, use w and the locative. Ten of the twelve months end in -u: w styczniu, w maju, w sierpniu, w październiku, w grudniu. The two exceptions are w lutym and w listopadzie. The question is kiedy? (when?) or w którym miesiącu? (in which month?).
- **w lutym, w listopadzie**: Two months don’t follow the -u pattern. Luty is an adjective in form, so it takes -ym: w lutym, like w dobrym. Listopad ends in a hard d, which softens before -e: w listopadzie, just as obiad gives po obiedzie. All the other months have -u.
- **we wrześniu**: W becomes we before some groups of consonants that are hard to say after it. Among the months this happens only with wrzesień: we wrześniu. You’ll meet the same we in we wtorek (on Tuesday) and we Wrocławiu. The meaning doesn’t change.
- **marzec → marca: znika „e”**: Many months lose the e from their last syllable as soon as they get an ending: marzec → marca, czerwiec → czerwca, lipiec → lipca, styczeń → stycznia. Sometimes a consonant changes as well: rz becomes r in marca, and ci becomes t in kwietnia. The same e disappears in pies → psa.
- **od maja do lipca**: Months take the genitive after od (since, from), do (until) and z (from), after “nie” with verbs such as lubię, and after nouns such as koniec and początek. The ending is -a: od marca, do czerwca, koniec maja, nie lubię listopada. Only luty differs: od lutego.
- **luty jak przymiotnik**: Luty looks like an adjective and changes like one. Compare it with dobry: do dobrego, do lutego; w dobrym, w lutym; przed dobrym, przed lutym. It’s the only month that does this. Long ago it really was an adjective, meaning harsh or fierce.
- **data: miesiąc w dopełniaczu**: In a date you’re naming a day “of” a month, so the month is always genitive: pierwszego stycznia, ósmego marca, dziesiątego lipca. This doesn’t depend on the rest of the sentence. Written dates work the same way: 3 maja is read trzeciego maja.
- **przed majem, po maju**: Time words pull different cases. Przed (before) and między (between) take the instrumental: przed majem, między czerwcem a wrześniem. Po (after) takes the locative, so it uses the same form as w: po maju, po grudniu. Luty has one form for both: przed lutym, po lutym.
- **latem, zimą: bez „w”**: To say “in” a season, Polish can simply put it in the instrumental, with no preposition: wiosną, latem, jesienią, zimą. Some other times work this way too: rankiem (in the morning), wieczorem (in the evening), nocą (at night). You can’t do this with months, which need w.
- **na wiosnę, w lecie**: Each season also has a version with a preposition: na wiosnę, w lecie, na jesieni, w zimie. They mean the same as wiosną, latem, jesienią, zimą. Just don’t mix the two patterns, as in “w latem”. Na with the accusative can also mean “for”: buty na zimę are boots for winter.
- **od wiosny do jesieni**: In the genitive the seasons are wiosny, lata, jesieni and zimy. You need these forms after od and do, and after phrases such as nie mogę się doczekać (I can’t wait for) and mam dość (I’ve had enough of). For “in” a season, use the instrumental instead: wiosną, latem, jesienią, zimą.
- **zimowy, letni, jesienny**: Each season has its own adjective: wiosenny, letni, jesienny, zimowy. They match the noun like any other adjective: zimowa kurtka, letnie wakacje, jesienny spacer. The endings aren’t predictable from the season, so learn them as four words. Lato even changes its vowel: letni.
- **miesiąc, miesiące, miesięcy**: Miesiąc has an irregular plural. After 2, 3 and 4 it’s miesiące; from 5 up it’s miesięcy, where ą turns into ę: dwa miesiące, sześć miesięcy, dwanaście miesięcy. In the singular it’s regular: od miesiąca, w przyszłym miesiącu, przed miesiącem.
- **miesiące małą literą**: In Polish, months, seasons and days of the week are ordinary nouns, so they start with a small letter: w lipcu, w poniedziałek, zimą. They get a capital only at the start of a sentence or inside a name, such as the holiday Święto Konstytucji 3 Maja.
- **miesiące w zdaniu**: Look at the small word before the month or season. W gives the locative (w maju), od and do the genitive (od maja), and przed the instrumental (przed majem). In a date the month is genitive: piątego maja. A season with no small word is often instrumental: latem.
