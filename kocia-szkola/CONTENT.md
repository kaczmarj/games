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

### Dopisz końcówkę

- `rod-18` [Gdy coś opisujesz] Ogon Mruczka jest rud**y**. (rudy)
  - przymiotnik + rodzaj: „Ogon” jest męski, więc rudy. „Rudy” to pomarańczowobrązowy. / Ogon is masculine. Rudy = ginger.
- `rod-19` Ta noc jest bardzo ciemn**a**. (ciemny)
  - wyjątek: ta + spółgłoska: „Noc” jest żeńska, więc przymiotnik ma -a: ciemna. / Noc is feminine, so the adjective ends in -a.
- `rod-20` [Gdy coś opisujesz] To akwarium jest ogromn**e**. (ogromny)
  - -um → to: „Akwarium” jest nijakie, więc ogromne. / Words in -um are neuter, so the adjective ends in -e.
- `rod-21` [W kuchni] Śniadanie było pyszn**e**. (pyszny)
  - -e → to: „Śniadanie” kończy się na -e, więc jest nijakie: pyszne. / Śniadanie is neuter. Pyszny = delicious.
- `rod-22` [W podróży] Ta podróż była bardzo dług**a**. (długi)
  - wyjątek: ta + spółgłoska: „Podróż” jest żeńska: ta podróż, więc długa. / Podróż (journey) is feminine.
- `rod-23` Ten poeta jest już star**y**. (stary)
  - wyjątek: ten + -a: Poeta to on, mimo końcówki -a: stary poeta. / Poeta is masculine in spite of the -a.
- `rod-24` [U lekarza] Moja twarz jest cała czerwon**a**. (czerwony)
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

### Dopisz końcówkę

- `bie-18` [O zwierzakach] Łatka goni jedną much**ę**. (mucha)
  - biernik: -a → -ę: Goni kogo? Muchę. „Gonić” to biec za kimś. / Gonić = to chase. Words in -a take -ę.
- `bie-19` [W kawiarni] Poproszę jedną herbat**ę**. (herbata)
  - biernik: -a → -ę: Zamawiasz co? Herbatę. / What you order takes -ę if it ends in -a.
- `bie-20` [O zwierzakach] Sąsiedzi mają małego ps**a**. (pies)
  - biernik: męskie żywotne: Pies żyje, więc dostaje -a: psa. / Living masculine noun: -a.
- `bie-21` [O rodzinie] Bardzo lubię twoj**ą** siostrę. (twoja)
  - biernik: przymiotnik: Słowa opisujące mają -ą, a rzeczownik ma -ę: twoją siostrę. / Describing word in -ą, noun in -ę.
- `bie-22` [U lekarza] Znam tego lekarz**a**. (lekarz)
  - biernik: męskie żywotne: Lekarz to osoba, więc dostaje -a: lekarza. / A person, so -a.
- `bie-23` [W sklepie] Kupiłam drapak i biał**ą** miskę. (biały)
  - biernik: przymiotnik: Białą miskę: przymiotnik -ą, rzeczownik -ę. Drapak jest do drapania. / Drapak = a scratching post.
- `bie-24` [Na spacerze] Widzę jakiegoś mężczyzn**ę** z kotem. (mężczyzna)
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

### Dopisz końcówkę

- `dop-19` [Przez telefon] Teraz nie mam czas**u**. (czas)
  - przeczenie → dopełniacz: „Czas” dostaje w dopełniaczu -u: nie mam czasu. / Many abstract masculine nouns take -u.
- `dop-20` [W sklepie] Przepraszam, nie ma już mlek**a**. (mleko)
  - przeczenie → dopełniacz: Słowa nijakie dostają -a: nie ma mleka. / Neuter nouns take -a.
- `dop-21` To jest dom Mruczk**a**. (Mruczek)
  - czyje? → dopełniacz: Czyj dom? Mruczka. „E” wypada: Mruczek → Mruczka. / The “e” drops out: Mruczek → Mruczka.
- `dop-22` [W kawiarni] Poproszę szklankę wod**y**. (woda)
  - ilość → dopełniacz: Szklankę czego? Wody. / A glass of what? Genitive.
- `dop-23` [W sklepie] Idę do sklep**u** po chleb. (sklep)
  - do + dopełniacz: Nazwy miejsc często mają -u: do sklepu, do domu, do parku. / Many places take -u after do.
- `dop-24` [O rodzinie] To kocyk mojej siostr**y**. (siostra)
  - czyje? → dopełniacz: Czyj kocyk? Mojej siostry. Kocyk to mały koc. / Kocyk = a small blanket.
- `dop-25` [Na spacerze] W parku jest wiele ps**ów**. (pies)
  - ilość → dopełniacz: Po „wiele” jest dopełniacz liczby mnogiej: psów, z „ó”. / The plural ending -ów is always spelled with ó.
- `dop-26` [W domu] Filemon wyszedł z kuchn**i**. (kuchnia)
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
  - o + miejscownik: Myślę o kim? O tobie. „Ciebie” pasuje do „nie widzę ciebie”. / After “o” you say tobie, not ciebie.
- `mie-18` [Gdy masz gości] Możesz spać w **moim** pokoju. (mój) ✗ mój, mojego, mojemu
  - miejscownik: moim: Słowo opisujące też się odmienia: w moim pokoju. / The describing word changes too.

### Dopisz końcówkę

- `mie-19` [W domu] Śnieżka siedzi w okn**ie**. (okno)
  - miejscownik: -ie: Okno → w oknie. „N” mięknie, dlatego piszemy „i”. / The n softens, so you write -ie.
- `mie-20` [W kuchni] Zupa jest w dużym garnk**u**. (garnek)
  - miejscownik: -u po k: Po „k” jest -u: garnek → w garnku. / Masculine words in -k take -u.
- `mie-21` [W domu] Zabawki leżą na podło**dze**. (podłoga)
  - g → dz: Jak „noga” i „nodze”: podłoga → na podłodze. / Same change as noga → nodze.
- `mie-22` [W domu] Mucha siedzi na sufi**cie**. (sufit)
  - t → ci: „T” zmienia się w „ci”: sufit → na suficie. / Sufit = ceiling. T becomes ci.
- `mie-23` [Gdy kogoś poznajesz] Moja siostra mieszka w Warszaw**ie**. (Warszawa)
  - miejscownik: -ie: Warszawa → w Warszawie. / Most feminine words take -e or -ie.
- `mie-24` [Przez telefon] Rozmawiamy o pogo**dzie**. (pogoda)
  - d → dzi: „D” zmienia się w „dzi”: pogoda → o pogodzie. / D becomes dzi before -e.
- `mie-25` [W kuchni] Mleko stoi w naszej lodów**ce**. (lodówka)
  - k → c: „K” zmienia się w „c”: lodówka → w lodówce. / K becomes c before -e.
- `mie-26` [W podróży] Jestem już na lotnisk**u**. (lotnisko)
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

### Dopisz końcówkę

- `nar-18` [W kuchni] Jem zupę dużą łyżk**ą**. (łyżka)
  - czym? narzędnik bez „z”: Czym jem? Łyżką, nie „z łyżką”. / A tool, so no “z”.
- `nar-19` [Gdy czegoś szukasz] Puszek śpi za lodówk**ą**. (lodówka)
  - gdzie? za + narzędnik: Śpi gdzie? Za lodówką. / Behind what? Instrumental.
- `nar-20` [Gdy kogoś poznajesz] Dzień dobry, jestem pana sąsiad**em**. (sąsiad)
  - być + narzędnik: Kim jestem? Sąsiadem. / What you are: instrumental.
- `nar-21` [W podróży] Jadę do babci pociąg**iem**. (pociąg)
  - po g: -iem: Po „g” piszemy -iem: pociągiem. / After g you need the i: -iem.
- `nar-22` [Przez telefon] Rozmawiam z brat**em**. (brat)
  - z (z kim?) + narzędnik: Z kim? Z bratem. / With whom? Instrumental.
- `nar-23` [O zwierzakach] Kot bawi się małą piłk**ą**. (piłka)
  - czym? narzędnik bez „z”: Bawi się czym? Piłką. Tutaj oba słowa mają -ą: małą piłką. / In this case both the adjective and noun end in -ą.
- `nar-24` [Na spacerze] Nad naszym dom**em** lata ptak. (dom)
  - gdzie? nad + narzędnik: Gdzie lata? Nad domem. / Above what? Instrumental.
- `nar-25` [W kuchni] Lubię chleb z masł**em**. (masło)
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

### Dopisz końcówkę

- `pos-18` [O zwierzakach] Kluska czeka na swoj**ą** panią. (swój)
  - swój + przypadek: Czeka na kogo? Na swoją panią. To biernik. / Waiting for her own human: accusative.
- `pos-19` [Gdy masz gości] To jest nasz**e** mieszkanie. (nasz)
  - mój + rodzaj: To mieszkanie, więc „nasze”. / Mieszkanie is neuter, so nasze.
- `pos-20` [Gdy czegoś szukasz] Czyj**a** jest ta książka? (czyj)
  - czyj + rodzaj: Ta książka, więc „czyja”. / Książka is feminine, so czyja.
- `pos-21` [O zwierzakach] Opowiadam o mo**im** kocie. (mój)
  - mój + przypadek: O kim? O moim kocie. To miejscownik. / About whom? Locative: moim.
- `pos-22` [O rodzinie] Jeszcze nie znam twoj**ego** brata. (twój)
  - mój + przypadek: Nie znam kogo? Twojego brata. / Masculine genitive: -ego.
- `pos-23` [Na spacerze] Idę na spacer z nasz**ym** psem. (nasz)
  - mój + przypadek: Z kim? Z naszym psem. Po „sz” piszemy -ym. / Instrumental. After sz it’s -ym, not -im.
- `pos-24` [Gdy masz gości] Jaka ładna jest wasz**a** kuchnia! (wasz)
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

### Dopisz końcówkę

- `sla-26` [Ze znajomymi] Zupełnie nie ogarni**am** tej gry. (ogarniać, ja)
  - slang: czasowniki: Ja ogarniam, ty ogarniasz, on ogarnia. Zwykła odmiana. / Regular verb: ogarniam, ogarniasz, ogarnia.
- `sla-27` [Na czacie] Nie kum**am** tego żartu. (kumać, ja)
  - slang: czasowniki: „Kumać” to rozumieć: kumam, kumasz, kuma. / Kumać = to get it: kumam, kumasz, kuma.
- `sla-28` [Ze znajomymi] Zostało mi mało hajs**u**. (hajs)
  - slang + dopełniacz: Po „mało” jest dopełniacz: mało hajsu. / Mało is an amount, so it takes the genitive.
- `sla-29` [Ze znajomymi] Bawiliśmy się na maks**a**! (maks)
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
