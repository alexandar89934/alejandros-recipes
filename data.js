// ---------------------------------------------------------------------------
// PODACI O RECEPTIMA
// ---------------------------------------------------------------------------
// Dodaj svoj recept tako što ćeš kopirati jedan od objekata ispod.
//
// Polja:
//   id          jedinstveni kratak identifikator (slova, brojevi, crtice)
//   title       naziv recepta, prikazan na kartici i na strani recepta
//   tags        niz tagova, npr. "doručak" | "ručak" | "večera" | "užina" | "dezert"
//               (možeš dodati i svoje tagove — traka za filtriranje se sama
//               gradi na osnovu tagova koje koristiš)
//   image       putanja do slike za karticu i naslovnu sliku recepta, npr. "images/palacinke.jpg"
//               ostavi "" ako još nemaš sliku — umesto nje se crta zamenska sličica
//   description opcioni kratak opis ispod naslova. Ostavi "" da ga preskočiš.
//   ingredients opcioni niz stringova. Izostavi (ili []) da preskočiš sekciju.
//               stavka koja se završava sa ":" (npr. "Podloga:") prikazuje se
//               kao naslov grupe umesto kao sastojak — korisno za recepte sa delovima.
//   steps       niz { text, image } — slika je opciona za svaki korak, ostavi "" ako je nema
// ---------------------------------------------------------------------------

const RECIPES = [
    {
    id: "domaca-proja-sa-sirom",
    title: "Domaća proja sa sirom",
    tags: ["doručak", "slano", "brzo", "tradicionalno"],
    image: "images/proja-sa-sirom.jpg",
    description: "Mekana i ukusna domaća proja sa kukuruznim brašnom i sirom, lepo zapečena spolja i mekana iznutra. Brzo se priprema i odlična je uz jogurt ili kiselo mleko.",
    ingredients: [
      "kukuruzno (projino) brašno 2 čaše",
      "belo (pšenično) brašno 1 čaša",
      "jaja 3",
      "jogurt 200ml",
      "kisela voda 200ml",
      "ulje 1/2 čaše",
      "beli sir 200–250g, usitnjen",
      "prašak za pecivo 1 kesica",
      "so po ukusu"
    ],
    steps: [
      { text: "Rernu prethodno zagrejte na 200°C.", image: "" },
      { text: "U većoj posudi pomešajte kukuruzno brašno, belo brašno i prašak za pecivo.", image: "" },
      { text: "U drugoj posudi kratko umutite jaja, pa dodajte jogurt, kiselu vodu, ulje i malo soli. Količinu soli prilagodite slanoći sira.", image: "" },
      { text: "Sipajte tečne sastojke u posudu sa suvim sastojcima i sve dobro sjedinite žicom dok ne dobijete ujednačenu smesu bez grudvica.", image: "" },
      { text: "Na kraju lagano umešajte usitnjeni beli sir kako bi se ravnomerno rasporedio kroz smesu.", image: "" },
      { text: "Smesu izlijte u podmazanu tepsiju ili rasporedite u kalup za mafine. Pecite oko 30 minuta, odnosno dok proja ne dobije lepu zlatno-smeđu koricu.", image: "" },
      { text: "Gotovu proju poprskajte sa malo vode i pokrijte čistom krpom. Ostavite je nekoliko minuta da odmori i omekša.", image: "" },
      { text: "Proju isecite i poslužite toplu uz jogurt ili kiselo mleko.", image: "images/proja-sa-sirom-1.jpg" }
    ]
  },
  {
    id: "gibanica-sa-sirom",
    title: "Gibanica sa sirom",
    tags: ["doručak", "ručak", "večera"],
    image: "images/gibanica.jpg",
    description: "Sočna i hrskava gibanica sa sirom, jajima i kiselom pavlakom.",
    ingredients: [
      "deblje kore 500g",
      "sir 500g",
      "jaja 4-5",
      "kisela voda 200ml",
      "ulje 100ml",
      "prašak za pecivo 1 kesica",
      "kisela pavlaka ili jogurt 1 čaša",
      "so 1-1,5 kašičica"
    ],
    steps: [
      { text: "Savet je da se gibanica pripremi uveče i prenoći u frižideru. A sledeći dan pre pečenja ostaviti na sobnoj temperaturi bar pola sata.", image: "" },
      { text: "Umutite jaja žicom, izgnječite sir i pomešajte. Dodajte kiselu vodu, ulje, prašak za pecivo, so i kiselu pavlaku. Dobro sjedinite sve sastojke.", image: "" },
      { text: "Nauljite tepsiju i stavite jednu i po koru tako da prekrije dno i malo viri sa svih strana tepsije.", image: "" },
      { text: "Ostavite jednu celu koru sa strane za prekrivanje pite, a ostale kore isecite na pola. Svaku polovinu umočite u fil, zgužvajte i ređajte u tepsiju dok ne prekrijete celo dno.", image: "" },
      { text: "Nastavite da umačete, gužvate i ređate kore dok ne potrošite sve kore i fil. Ako vam ostane malo fila, prelijte ga preko zgužvanih kora.", image: "" },
      { text: "Kore koje vire iz pleha savijte prema unutra, a zatim preostalom celom korom prekrijte celu pitu tako što ćete je malo zavući sa svih strana.", image: "" },
      { text: "Poprskajte gibanicu sa malo ulja i kisele vode, pa pecite oko 40 minuta u prethodno zagrejanoj rerni na 200°C.", image: "" },
      { text: "Kada izvadite gibanicu iz rerne, možete je prekriti čistom krpom kako bi se malo opustila. Prohlađenu gibanicu isecite na parčad.", image: "" }
    ]
  },
  {
    id: "lazanje-sa-sirom-i-sunkom",
    title: "Lazanje sa sirom i šunkom",
    tags: ["doručak", "ručak", "sir", "šunka", "testenina"],
    image: "images/lazanje-sa-sirom-i-sunkom.jpg",
    description: "Sočne i kremaste lazanje koje spajaju ukuse tradicionalne gibanice i klasičnih lazanja. Slojevi testenine, bogatog fila od sira, jaja i pavlake i tanke šunke završavaju se zapečenom mocarelom i hrskavom koricom.",
    ingredients: [
      "listovi za lazanje 250g",
      "beli sir 250g",
      "jaja 3",
      "kisela pavlaka 100g",
      "jogurt 100ml",
      "kisela voda 50ml",
      "ulje 40ml",
      "prašak za pecivo 1/2 kesice",
      "šunka 150-200g, tanko sečena",
      "mocarela ili kačkavalj 100g",
      "so po ukusu",
      "puter za podmazivanje"
    ],
    steps: [
      { text: "U većoj posudi umutite jaja, pa dodajte izgnječeni beli sir, kiselu pavlaku, jogurt, kiselu vodu i ulje. Dodajte prašak za pecivo i malo soli, vodeći računa o slanoći sira i šunke. Sve dobro sjedinite.", image: "" },
      { text: "Listove za lazanje pripremite prema uputstvu sa pakovanja. Ako nisu namenjeni za pečenje bez prethodnog kuvanja, kratko ih obarite u ključaloj vodi i ocedite.", image: "" },
      { text: "Manju tepsiju premažite tankim slojem putera ili ulja. Na dno stavite prvi sloj listova za lazanje tako da prekriju celu površinu.", image: "" },
      { text: "Preko listova ravnomerno rasporedite sloj fila od sira, a zatim preko fila poređajte tanke listove šunke tako da pokriju većinu površine.", image: "" },
      { text: "Preko šunke stavite novi sloj listova za lazanje, zatim ponovo rasporedite fil od sira i preko njega poređajte šunku. Ponavljajte postupak dok ne potrošite sastojke, ali poslednji sloj završite samo filom, bez šunke.", image: "" },
      { text: "Preko poslednjeg sloja fila ravnomerno rasporedite narendanu mocarelu ili kačkavalj. Po želji dodajte nekoliko malih komadića putera kako bi korica bila još lepša.", image: "" },
      { text: "Tepsiju prekrijte aluminijumskom folijom i pecite u prethodno zagrejanoj rerni na 180°C oko 30 minuta.", image: "" },
      { text: "Skinite foliju i vratite lazanje u rernu još 10 do 15 minuta, dok sir na površini ne dobije lepu zlatno-smeđu boju i hrskavu koricu.", image: "" },
      { text: "Izvadite lazanje iz rerne i ostavite ih 10 do 15 minuta da odmore kako bi se slojevi stabilizovali i kako bi se lakše sekle.", image: "" },
      { text: "Isecite na parčad i poslužite toplo uz jogurt ili kiselo mleko.", image: "" }
    ]
  },
  {
    id: "spaghetti-carbonara",
    title: "Spaghetti Carbonara",
    tags: ["ručak", "večera"],
    image: "images/carbonara.jpg",
    description: "",
    ingredients: [
      "jaja 3",
      "testenina 250g",
      "parmezan 40g",
      "slanina 150g",
      "pavlaka za kuvanje (može i bez)",
      "šareni biber",
      "peršun",
      "maslinovo ulje"
    ],
    steps: [
      { text: "U kipuću, prethodno posoljenu vodu, sa malo maslinovog ulja, staviti špagete da se kuvaju.", image: "" },
      { text: "U isto vreme, na dve kašike maslinovog ulja propržiti sitno seckanu slaninu dok ne porumeni i ne postane blago hrskavo (oko 5 minuta). Pred sam kraj dodati propasiran čen belog luka i promešati.", image: "" },
      { text: "U posebnoj posudi dobro izmešati žumanca sa pavlakom, malo vode iz špageta, parmezanom, peršunom, mlevenim biberom i malo soli.", image: "" },
      { text: "Kad su špagete gotove, procediti ih i sipati u tiganj sa slaninom. Preliti smesom od jaja i dobro izmešati dok se ne sjedine, zatim skloniti sa vatre.", image: "" },
      { text: "Gotove špagete pospite mlevenim biberom i malo peršuna.", image: "" }
    ]
  },
  {
    id: "lazanje",
    title: "Lazanje",
    tags: ["ručak", "italijansko", "testenina"],
    image: "images/lazanje.jpg",
    description: "Sočne i bogate lazanje sa kombinacijom svinjskog i junećeg mesa, paradajz sosom, kremastim bešamelom, mocarelom i parmezanom. Ključ je da lazanje ostanu sočne i bogato prelivene sosom.",
    ingredients: [
      "maslinovo ulje malo",
      "crni luk 500g",
      "beli luk 4 čena",
      "šargarepa 100g, narendana",
      "svinjsko mleveno meso 250g",
      "juneće mleveno meso 250g",
      "sos od paradajza 500ml",
      "peršunov list malo, sitno iseckan",
      "puter 50g",
      "brašno glatko 50g",
      "mleko 500ml",
      "so po ukusu",
      "biber po ukusu",
      "mocarela ili kačkavalj 200g, narendan",
      "sveža mocarela 200g",
      "listovi za lazanje po potrebi"
    ],
    steps: [
      { text: "U većoj šerpi zagrejte malo maslinovog ulja. Dodajte sitno seckan crni i beli luk i propržite dok ne omekšaju.", image: "" },
      { text: "Dodajte svinjsko i juneće mleveno meso, kao i narendanu šargarepu. Sve dobro propržite uz povremeno mešanje dok meso ne bude potpuno termički obrađeno.", image: "" },
      { text: "Dodajte sos od paradajza i po želji dodajte sitno seckan peršun. Kuvajte na laganoj vatri oko 30 minuta kako bi se ukusi lepo sjedinili.", image: "" },
      { text: "Za bešamel sos zagrejte puter na veoma niskoj temperaturi. Dodajte brašno i kratko ga propržite uz neprestano mešanje, pazeći da ne potamni.", image: "" },
      { text: "Postepeno dodajte mleko uz stalno mešanje kako se ne bi stvorile grudvice. Začinite solju i biberom i kuvajte dok se sos ne zgusne.", image: "" },
      { text: "Kada se bešamel zgusne, dodajte narendanu mocarelu ili kačkavalj (150g) i mešajte dok se sir ne otopi i potpuno sjedini sa sosom.", image: "" },
      { text: "U pleh za pečenje prvo stavite sloj crvenog sosa. Preko njega poređajte listove za lazanje tako da se ne preklapaju.", image: "" },
      { text: "Preko listova rasporedite sloj belog sosa, zatim ponovo listove za lazanje i sloj crvenog sosa.", image: "" },
      { text: "Svežu mocarelu isecite na kolutove i rasporedite preko crvenog sosa. Preko mocarele stavite još jedan sloj listova za lazanje.", image: "" },
      { text: "Premažite sve preostalim bešamel sosom. Odozgo dodajte malo crvenog sosa i viljuškom ga lagano prošarajte kroz beli sos kako površina ne bi izgorela tokom pečenja.", image: "" },
      { text: "Pleh dobro prekrijte aluminijumskom folijom i pecite u prethodno zagrejanoj rerni na 190°C oko 1 sat.", image: "" },
      { text: "Skinite aluminijumsku foliju, pospite lazanje narendanim kačkavaljem i vratite u rernu još oko 10 minuta, dok površina ne dobije lepu zlatnu boju.", image: "" },
      { text: "Izvadite lazanje iz rerne i ostavite ih nekoliko minuta da odmore pre sečenja. Lazanje treba da budu sočne i kremaste, a ne previše čvrste.", image: "" }
    ]
  },
  {
    id: "mac-and-cheese",
    title: "Mac and Cheese – kremasti makaroni sa sirom",
    tags: ["glavno jelo", "testenina", "sir", "američka kuhinja", "brzo i jednostavno"],
    image: "images/mac-and-cheese.jpg",
    description: "Klasični američki Mac and Cheese – makaroni obavijeni bogatim, kremastim sosom od čedara, parmezana i putera. Jednostavno jelo koje se priprema brzo, a može se poslužiti odmah dok je sos svilenkast i kremast ili dodatno zapeći u rerni za hrskavu koricu.",
    ingredients: [
      "500 g makarona ili druge manje testenine",
      "50 g putera",
      "2 kašike glatkog brašna",
      "500 ml mleka (do 700 ml za ređi sos)",
      "150–200 g rendanog čedar sira",
      "40–50 g rendanog parmezana",
      "malo gaude ili kačkavalja, po želji",
      "so po ukusu",
      "sveže mleveni biber po ukusu",
      "prstohvat muskatnog oraščića",
      "prezle ili dodatni sir za zapečenu verziju, po želji"
    ],
    steps: [
      {
        text: "U velikoj šerpi zagrejte vodu, posolite je i skuvajte makarone prema uputstvu na pakovanju, ali ih izvadite minut ranije kako bi ostale al dente. Ocedite ih i ostavite sa strane.",
        image: ""
      },
      {
        text: "U drugoj šerpi na tihoj do srednjoj vatri otopite puter. Dodajte brašno i mešajte žicom oko 1–2 minuta, dok se ne sjedini i blago ne uprži. Pazite da brašno ne potamni.",
        image: ""
      },
      {
        text: "Postepeno dodajte mleko uz neprestano mešanje žicom kako se ne bi stvorile grudvice. Kuvajte na umerenoj vatri dok sos ne počne da se zgušnjava i dobije glatku, kremastu teksturu.",
        image: ""
      },
      {
        text: "Dodajte so, biber i prstohvat muskatnog oraščića. Nastavite da kuvate još nekoliko minuta uz povremeno mešanje, dok sos ne postane dovoljno gust da obloži kašiku.",
        image: ""
      },
      {
        text: "Sklonite šerpu sa vatre. Dodajte rendani čedar i parmezan, a po želji i malo gaude ili kačkavalja. Mešajte dok se sav sir ne otopi i dok ne dobijete gladak, bogat sos.",
        image: ""
      },
      {
        text: "U sos dodajte oceđene makarone i dobro promešajte kako bi svaki komad testenine bio obložen kremastim sosom. Ako je sos previše gust, dodajte još malo mleka i promešajte.",
        image: ""
      },
      {
        text: "Poslužite odmah dok su makaroni topli i kremasti.",
        image: ""
      },
      {
        text: "Za zapečenu verziju, prebacite makarone u blago podmazanu vatrostalnu posudu. Po vrhu pospite dodatni rendani sir ili prezle i pecite u prethodno zagrejanoj rerni na 180°C oko 15–20 minuta, dok površina ne dobije zlatnu i hrskavu koricu.",
        image: ""
      }
    ]
  },
  {
    id: "rizoto-sa-piletinom-u-belom-vinu",
    title: "Kremasti rižoto sa piletinom u belom vinu",
    tags: ["ručak", "piletina", "italijansko", "kremasto"],
    image: "images/rizoto-sa-piletinom.jpg",
    description: "Kremasti i bogati rižoto sa piletinom, belim vinom i pavlakom za kuvanje. Jednostavan recept koji daje sočan i ukusan obrok sa teksturom poput rižota iz restorana.",
    ingredients: [
      "pirinač 200g",
      "pileći file 200g",
      "crni luk 1 glavica",
      "voda 400ml",
      "belo vino 100ml",
      "pileća kocka za supu 1",
      "pavlaka za kuvanje 250ml",
      "maslac 50g",
      "so po ukusu",
      "biber po ukusu"
    ],
    steps: [
      { text: "U šerpi zagrejte 400ml vode i dodajte pileću kocku za supu. Kuvajte dok se kocka potpuno ne rastopi i pripremite bujon koji ćete kasnije postepeno dodavati rižotu.", image: "" },
      { text: "Sitno iseckajte crni luk. U većoj šerpi istopite maslac i dinstajte luk na umerenoj temperaturi dok ne postane staklast.", image: "" },
      { text: "Pileći file isecite na manje kockice, dodajte luku i dinstajte oko 10 minuta uz povremeno mešanje, dok piletina ne bude termički obrađena.", image: "" },
      { text: "Dodajte pirinač i kratko ga propržite zajedno sa piletinom i lukom kako bi se zrna obložila masnoćom i dobila blago staklast izgled.", image: "" },
      { text: "Začinite solju i biberom, pa dodajte pavlaku za kuvanje i belo vino. Dobro promešajte i nastavite da kuvate dok deo vina ne ispari, a pavlaka počne da se zgušnjava.", image: "" },
      { text: "Počnite postepeno da dodajete pripremljeni bujon. Dodajte po malo, uz neprestano ili često mešanje, i sačekajte da pirinač upije veći deo tečnosti pre nego što dodate sledeću količinu.", image: "" },
      { text: "Nastavite sa dodavanjem bujona i mešanjem dok pirinač ne omekša i ne dobije kremastu konzistenciju. Ako je potrebno, dodajte još malo vode ili bujona.", image: "" },
      { text: "Kada je pirinač kuvan, a rižoto kremast i sočan, sklonite ga sa šporeta i ostavite minut-dva da odmori.", image: "" },
      { text: "Rižoto poslužite odmah dok je topao i kremast.", image: "" }
    ]
  },
  {
    id: "njoke-u-paradajz-sosu",
    title: "Njoke u paradajz sosu",
    tags: ["ručak", "brzo", "sos"],
    image: "images/njoke-paradajz-sos.jpg",
    description: "Brz i jednostavan obrok sa njokama u ukusnom paradajz sosu, začinjenim origanom i svežim bosiljkom.",
    ingredients: [
      "bosiljak 5g",
      "brašno 10g",
      "njoke 400g",
      "crni luk 100g",
      "paradajz sos 150g",
      "origano 5g",
      "šećer 10g",
      "so po ukusu",
      "biber po ukusu",
      "maslinovo ulje za dinstanje"
    ],
    steps: [
      { text: "Na nauljenom tiganju izdinstajte sitno iseckan crni luk dok ne omekša i postane staklast.", image: "" },
      { text: "Dodajte iseckan paradajz, posolite i pobiberite. Kuvajte uz povremeno mešanje, naročito kada paradajz počne da ključa.", image: "" },
      { text: "Dodajte kašičicu šećera i kašiku brašna, pa dobro promešajte kako bi se sos zgusnuo i dobio željenu gustinu.", image: "" },
      { text: "Dok se sos kuva, u posebnoj šerpi stavite vodu da proključa. Kada voda provri, ubacite njoke i kuvajte ih nekoliko minuta, odnosno prema uputstvu sa pakovanja.", image: "" },
      { text: "Kuvane njoke ocedite i dodajte ih u pripremljeni paradajz sos. Pažljivo promešajte kako bi se njoke ravnomerno obložile sosom.", image: "" },
      { text: "Začinite origanom i svežim bosiljkom, kratko promešajte i poslužite dok je toplo.", image: "" }
    ]
  },{
    id: "zapeceni-spanac-sa-mlevenim-mesom",
    title: "Zapečeni spanać sa mlevenim mesom",
    tags: ["ručak", "večera", "spanać", "mleveno meso"],
    image: "images/zapeceni-spanac-mleveno-meso.jpg",
    description: "Kremasti zapečeni spanać sa začinjenim mlevenim mesom, belim sirom i jajima, prekriven slojem topljenog kačkavalja. Sočno jelo koje se jednostavno priprema i odlično služi kao samostalan ručak.",
    ingredients: [
      "mleveno meso 500g",
      "svež spanać 500g ili smrznuti spanać 300g, dobro oceđen",
      "crni luk 1 glavica",
      "beli luk 2 čena",
      "beli sir 150g",
      "jaja 3",
      "kisela pavlaka 200g",
      "pavlaka za kuvanje 100ml",
      "mocarela ili kačkavalj 150g, narendan",
      "maslinovo ulje 2 kašike",
      "so po ukusu",
      "biber po ukusu",
      "muškatni oraščić 1/2 kašičice"
    ],
    steps: [
      { text: "Rernu prethodno zagrejte na 200°C. Ako koristite svež spanać, kratko ga obarite 2–3 minuta, zatim ga dobro ocedite i sitno iseckajte. Ako koristite smrznuti, potpuno ga odmrznite i veoma dobro iscedite višak vode.", image: "" },
      { text: "U većem tiganju zagrejte maslinovo ulje i propržite sitno seckan crni luk dok ne omekša. Dodajte sitno seckan beli luk i kratko propržite.", image: "" },
      { text: "Dodajte mleveno meso, začinite solju i biberom i pržite uz mešanje dok meso ne bude potpuno termički obrađeno i blago ne porumeni.", image: "" },
      { text: "U drugi tiganj stavite oceđeni spanać i kratko ga propržite sa prstohvatom soli, bibera i muškatnog oraščića. Kuvajte samo nekoliko minuta, dok višak tečnosti ne ispari.", image: "" },
      { text: "U većoj posudi umutite jaja, kiselu pavlaku i pavlaku za kuvanje. Dodajte izgnječeni beli sir i malo bibera, pa sve dobro sjedinite.", image: "" },
      { text: "U smesu sa jajima dodajte pripremljeni spanać i promešajte. Zatim dodajte oko dve trećine pripremljenog mlevenog mesa i lagano sjedinite sve sastojke.", image: "" },
      { text: "Vatrostalnu posudu premažite sa malo ulja ili putera. Sipajte pripremljenu smesu i ravnomerno je rasporedite. Preko rasporedite preostalo mleveno meso.", image: "" },
      { text: "Pospite celu površinu narendanom mocarelom ili kačkavaljem.", image: "" },
      { text: "Prekrijte posudu aluminijumskom folijom i pecite oko 25 minuta na 200°C.", image: "" },
      { text: "Skinite foliju i vratite posudu u rernu još 10–15 minuta, dok se sir potpuno ne istopi i ne dobije lepu zlatno-smeđu koricu.", image: "" },
      { text: "Izvadite jelo iz rerne i ostavite ga 10 minuta da odmori kako bi se fil malo stegao i kako bi se lakše seklo.", image: "" },
      { text: "Poslužite toplo, samostalno ili uz jogurt, kiselo mleko i svežu salatu.", image: "" }
    ]
  },
  {
    id: "gulas",
    title: "Gulaš",
    tags: ["ručak"],
    image: "images/gulas.jpg",
    description: "",
    ingredients: [
      "1 kg svinjskog ili junećeg mesa",
      "1 kg crnog luka",
      "2 kašičice alеve paprike",
      "4–5 listova lorbera",
      "10-ak zrna bibera",
      "10-ak zrna kima",
      "tucana ljuta paprika",
      "so, biber, suvi začin po ukusu",
      "2–3 dl kuvanog paradajza",
      "1 svež paradajz",
      "2 sveže paprike",
      "1 ljuta paprika",
      "6–7 dl vruće vode",
      "1 dl ulja"
    ],
    steps: [
      { text: "Crni luk sitno iseckati i pržiti u većoj šerpi na malo ulja. Kad postane staklast i dobro ispržen, dodati meso isečeno na kockice podjednake veličine i nastaviti prženje. Nakon desetak minuta dodati čašu vrele vode, poklopiti i ostaviti da se polako dinsta i krčka.", image: "" },
      { text: "Posle oko pola sata dodati začine: lorber, biber u zrnu, kim, alevu i ljutu papriku, kao i svežu papriku, papričicu i svež paradajz isečen na četvrtine. Doliti još malo vrele vode, poklopiti i ostaviti još oko pola sata, povremeno mešajući.", image: "" },
      { text: "Kad se proverom utvrdi da je meso kuvano, dodati kuvani paradajz i doterati ukus začinima. Kuvanu papriku i paradajz izvaditi, prohladiti, kašikom odvojiti ljuske i vratiti povrće u šerpu.", image: "" },
      { text: "Nakon ukupnog kuvanja od oko 2 sata, gulaš bi trebalo da bude gotov. Ako je čorba retka, razmutiti kašiku brašna u malo vode, dodati u šerpu i kuvati još 5–10 minuta.", image: "" }
    ]
  },
  {
    id: "starinski-podvarak",
    title: "Starinski podvarak",
    tags: ["glavno jelo", "tradicionalna kuhinja", "srpska kuhinja", "kiseli kupus", "meso", "jelo iz rerne"],
    image: "images/starinski-podvarak.jpg",
    description: "Starinski domaći podvarak, pripremljen polako i jednostavno, baš kao nekada. Kiseli kupus se prvo proprži sa lukom na masnoći na kojoj se peklo meso, a zatim se dugo krčka u rerni dok ne omekša i upije sve ukuse. Može se pripremati sa piletinom, šniclama, suvim mesom ili pancetom – po ukusu i želji.",
    ingredients: [
      "kiseli kupus, količina po želji (oko 1–1,5 kg za 4 osobe)",
      "1 glavica crnog luka",
      "meso po želji (piletina, svinjske šnicle, suvo meso ili panceta)",
      "ulje ili mast, po potrebi",
      "1/2 kašike aleve paprike",
      "biber u zrnu po ukusu",
      "nekoliko listova lovora",
      "so po ukusu, pažljivo zbog slanoće kupusa i suvog mesa"
    ],
    steps: [
      {
        text: "Meso po izboru isecite na komade ako je potrebno, pa ga propržite ili zapecite na malo ulja ili masti dok ne dobije lepu boju. Izvadite meso u posebnu posudu, a masnoću i sokove od pečenja ostavite u šerpi ili tiganju.",
        image: ""
      },
      {
        text: "Crni luk sitno iseckajte i propržite na istoj masnoći na kojoj se peklo meso, dok ne omekša i postane staklast.",
        image: ""
      },
      {
        text: "Kiseli kupus isecite na tanke trakice. Dodajte ga u šerpu sa lukom i pržite oko 30 minuta na umerenoj vatri, uz često mešanje kako ne bi zagoreo ili se zalepio za dno.",
        image: ""
      },
      {
        text: "Dodajte alevu papriku, biber u zrnu i nekoliko listova lovora. Promešajte da se začini ravnomerno rasporede. Probajte kupus i po potrebi dodajte malo soli, vodeći računa o tome koliko je već slan.",
        image: ""
      },
      {
        text: "Proprženi kupus prebacite u vatrostalnu posudu ili dublji pleh pogodan za pečenje. Rasporedite meso preko kupusa ili ga delimično utisnite u njega.",
        image: ""
      },
      {
        text: "Posudu dobro prekrijte aluminijumskom folijom i stavite u prethodno zagrejanu rernu na 180°C. Pecite oko 2 sata, dok kupus potpuno ne omekša i ukusi se lepo sjedine. Tokom pečenja nemojte mešati.",
        image: ""
      },
      {
        text: "Pred kraj pečenja možete ukloniti foliju ako želite da se meso i površina kupusa dodatno zapeku. Poslužite toplo, kao samostalno jelo.",
        image: ""
      }
    ]
  },
  {
    id: "sos-pavlaka-parmezan",
    title: "Sos od pavlake i parmezana",
    tags: ["ručak", "večera", "sos"],
    image: "images/sos-pavlaka-parmezan.jpg",
    description: "",
    ingredients: [
      "200 ml pavlake za kuvanje",
      "50–70 g rendanog parmezana (po ukusu)",
      "1 kašika putera ili masti (za bogatiju teksturu)",
      "so i biber po ukusu",
      "1 čen belog luka, sitno iseckan (opciono)",
      "malo muškatnog oraščića ili italijanskih začina (opciono)"
    ],
    steps: [
      { text: "U tiganju na laganoj vatri otopiti puter.", image: "" },
      { text: "Ako se koristi beli luk, prvo ga propržiti 20–30 sekundi da zamiriše (ne sme da potamni).", image: "" },
      { text: "Dodati pavlaku za kuvanje i mešati da se sjedini sa puterom.", image: "" },
      { text: "Dodati rendani parmezan, polako uz mešanje, dok se ne istopi.", image: "" },
      { text: "Krčkati 3–5 minuta na srednjoj vatri, dok se sos ne zgusne.", image: "" },
      { text: "Dodati so i biber po ukusu (parmezan je već slan, pažljivo sa solju).", image: "" },
      { text: "Opciono, ubaciti malo dodatnih začina za jači ukus.", image: "" }
    ]
  },
  {
    id: "pesto-sos",
    title: "Pesto sos",
    tags: ["sos", "brzo", "vegetarijansko"],
    image: "images/pesto-sos.jpg",
    description: "Klasičan pesto sos od svežeg bosiljka, pinjola, parmezana, belog luka i maslinovog ulja. Idealan je uz testeninu, njoke, sendviče ili kao dodatak različitim jelima.",
    ingredients: [
      "svež bosiljak 100g",
      "beli luk 4 čena",
      "pinjoli 100g",
      "parmezan 100g",
      "maslinovo ulje 200ml",
      "so po ukusu"
    ],
    steps: [
      { text: "Svež bosiljak operite i dobro osušite. Odvojite listove od stabljika.", image: "" },
      { text: "U blender ili secko stavite listove bosiljka, čenove belog luka i pinjole.", image: "" },
      { text: "Dodajte narendani parmezan i kratko izmiksajte sve sastojke.", image: "" },
      { text: "Postepeno dodajte maslinovo ulje uz miksanje dok ne dobijete gust, kremast sos željene teksture.", image: "" },
      { text: "Probajte pesto i dodajte so po ukusu. Kratko još jednom izmiksajte kako bi se svi sastojci sjedinili.", image: "" },
      { text: "Gotov pesto sos možete odmah koristiti uz testeninu, njoke ili drugo jelo. Čuvajte ga u frižideru u zatvorenoj posudi.", image: "" }
    ]
  },
  {
    id: "domace-krompir-njoke",
    title: "Domaće krompir-njoke",
    tags: ["prilog", "italijanska kuhinja", "krompir", "domaće testo"],
    image: "images/domace-krompir-njoke.jpg",
    description: "Mekane i ukusne domaće njoke pripremljene od krompir pirea sa puterom. Prvo se pravi jednostavan, kremasti pire, koji se nakon hlađenja pretvara u testo uz dodatak jajeta i brašna. Njoke se mogu kuvati odmah ili zamrznuti i koristiti po potrebi.",
    ingredients: [
      "500 g krompira",
      "30–50 g putera",
      "so po ukusu",
      "malo mleka, po potrebi",
      "1 jaje",
      "200–250 g glatkog brašna, po potrebi"
    ],
    steps: [
      {
        text: "Krompir oljuštite, isecite na podjednake komade i stavite da se kuva u posoljenoj vodi. Kuvajte dok potpuno ne omekša, tako da se lako može izgnječiti viljuškom.",
        image: ""
      },
      {
        text: "Ocedite krompir i vratite ga u šerpu. Dodajte puter i so, pa ga dobro izgnječite gnječilicom ili umutite mikserom dok ne dobijete gladak pire. Po potrebi dodajte malo mleka, ali pazite da pire ne bude previše redak, jer će kasnije biti potrebno više brašna za testo.",
        image: ""
      },
      {
        text: "Pire ostavite da se potpuno prohladi. Ovo je važno kako se jaje ne bi skuvalo prilikom dodavanja i kako bi testo imalo odgovarajuću strukturu.",
        image: ""
      },
      {
        text: "U ohlađeni pire dodajte jedno jaje i dobro promešajte da se sjedini sa krompirom.",
        image: ""
      },
      {
        text: "Postepeno dodajte glatko brašno i rukama zamesite meko, glatko i podatno testo. Količina brašna zavisi od vlažnosti pirea, pa ga dodajte malo po malo dok testo ne prestane previše da se lepi za ruke. Nemojte predugo mesiti kako njoke ne bi postale žilave.",
        image: ""
      },
      {
        text: "Testo podelite na nekoliko delova. Svaki deo na blago pobrašnjenoj površini oblikujte u dugačak valjak, debljine približno 1,5–2 cm.",
        image: ""
      },
      {
        text: "Valjke isecite nožem na manje komade željene veličine. Po želji svaki komad blago pritisnite viljuškom kako biste dobili karakteristične žlebove koji će bolje zadržavati sos.",
        image: ""
      },
      {
        text: "Ako njoke pripremate za zamrzavanje, rasporedite ih na tacnu posutu brašnom tako da se međusobno ne dodiruju. Stavite tacnu u zamrzivač dok se njoke potpuno ne stegnu, a zatim ih prebacite u kesu ili posudu za zamrzavanje.",
        image: ""
      },
      {
        text: "Kada želite da ih pripremite, stavite veću šerpu vode da provri i blago je posolite. Zamrznute njoke nije potrebno prethodno odmrzavati. Kuvajte ih u manjim turama kako se ne bi slepile.",
        image: ""
      },
      {
        text: "Kada njoke isplivaju na površinu, kuvajte ih još oko 30 sekundi, a zatim ih izvadite šupljikavom kašikom i ocedite.",
        image: ""
      },
      {
        text: "Poslužite ih odmah uz omiljeni sos ili ih kratko propržite na puteru za dodatnu aromu.",
        image: ""
      }
    ]
  },
  {
    id: "domace-palacinke",
    title: "Domaće palačinke",
    tags: ["doručak", "dezert", "slatko", "osnovni recept"],
    image: "images/domace-palacinke.jpg",
    description: "Tanke, mekane i elastične palačinke sa lepom zlatnosmeđom bojom. Tajna dobre smese je u postepenom dodavanju mleka, temeljnom uklanjanju grudvica i odmaranju testa pre pečenja.",
    ingredients: [
      "brašno tip 400 200g",
      "jaja 2",
      "mleko 300ml",
      "ulje 100ml, od čega 50ml za smesu, a ostatak za podmazivanje tiganja",
      "šećer 1 kašičica",
      "so 1 prstohvat",
    ],
    steps: [
      { text: "U većoj posudi umutite jaja, dodajte šećer i mešajte dok se šećer ne rastvori.", image: "" },
      { text: "Dodajte 50ml ulja i kratko umutite kako bi se sjedinilo sa jajima.", image: "" },
      { text: "Dodajte brašno i prstohvat soli. Postepeno sipajte deo mleka uz neprestano mešanje dok ne dobijete gustu, glatku smesu bez grudvica.", image: "" },
      { text: "Postepeno dodajte preostalo mleko, dok ne dobijete retko i glatko testo koje se lako razliva po tiganju.", image: "" },
      { text: "Ostavite testo da odmori 20–30 minuta na sobnoj temperaturi ili u frižideru da prenoći što bi se smatralo idealnim. Nakon odmaranja ga kratko promešajte.", image: "" },
      { text: "Dobro zagrejte nelepljivi tiganj sa debljim dnom. Lagano ga premažite sa malo ulja, koristeći četkicu ili papirni ubrus.", image: "" },
      { text: "Sipajte manju kutlaču smese u tiganj i kružnim pokretima ga nagnite kako bi se testo ravnomerno rasporedilo u tankom sloju.", image: "" },
      { text: "Pecite oko minut, odnosno dok se ivice ne odvoje od tiganja, a donja strana dobije zlatnosmeđu boju. Okrenite palačinku i pecite još kratko sa druge strane.", image: "" },
      { text: "Ponavljajte postupak dok ne potrošite smesu. Tiganj po potrebi ovlaš premažite uljem nakon svake druge ili treće palačinke.", image: "" },
      { text: "Gotove palačinke slažite jednu na drugu kako bi ostale mekane. Poslužite ih uz omiljeni slatki ili slani nadev.", image: "" }
    ]
  },
  {
    id: "francuski-tart-borovnice",
    title: "Francuski tart sa borovnicama i krem sirom",
    tags: ["dezert"],
    image: "images/francuski-tart-borovnice.png",
    description: "",
    ingredients: [
      "Podloga:",
      "250–300 g mlevenog keksa (Plazma ili Digestive)",
      "100–125 g putera (otopljenog)",
      "2–3 kašike mleka (po potrebi, da se poveže)",
      "Krem:",
      "400 g krem sira (ili maskarponea)",
      "200 ml slatke pavlake (umućene)",
      "100–150 g šećera u prahu (po ukusu)",
      "1 kašičica arome vanile",
      "100 g otopljene bele čokolade (opciono)",
      "Preliv:",
      "300–400 g zamrznutih ili svežih borovnica",
      "3–4 kašike šećera",
      "1 kašika gustina (razmućena u malo vode)",
      "sok od pola limuna"
    ],
    steps: [
      { text: "Podloga: pomešati mleveni keks i otopljeni puter. Utisnuti smesu u kalup (24–26 cm) i staviti u frižider dok se pravi krem.", image: "" },
      { text: "Krem: umutiti slatku pavlaku. U drugoj posudi umutiti krem sir sa šećerom u prahu i vanilom, pa lagano špatulom spojiti sa umućenom pavlakom (i otopljenom belom čokoladom, ako se koristi). Naneti krem preko keksa.", image: "" },
      { text: "Preliv: u šerpici zagrejati borovnice, šećer i sok od limuna par minuta da puste sok. Dodati gustin razmućen u vodi i mešati dok se ne zgusne — borovnice treba da ostanu cele.", image: "" },
      { text: "Ostaviti preliv da se potpuno ohladi, pa ga rasporediti preko belog krema.", image: "" },
      { text: "Tart ostaviti u frižideru bar 3–4 sata, najbolje preko noći, da se stegne.", image: "" },
      { text: "Savet: poslužiti sa malo umućene slatke pavlake sa strane (chantilly).", image: "" }
    ]
  },
  {
    id: "cokoladni-sufle",
    title: "Čokoladni sufle (Lava kolač)",
    tags: ["dezert", "slatko"],
    image: "images/cokoladni-sufle.jpg",
    description: "Najbolji i najjednostavniji recept za čokoladni sufle gotov je za samo 15 minuta. Savršeno pečen sufle ima čvrste ivice i toplu, tečnu čokoladnu sredinu. Ključ uspeha je u preciznom vremenu pečenja.",
    ingredients: [
      "čokolada za kuvanje 200g",
      "puter 150g (ili margarin)",
      "jaja 4",
      "šećer 100g",
      "brašno 5 kašika (oko 100g)",
      "puter za premazivanje kalupa",
      "prah šećer ili kakao prah za posipanje kalupa"
    ],
    steps: [
      { text: "Na pari ili na tihoj vatri istopite čokoladu i puter uz lagano mešanje dok ne dobijete glatku i sjajnu smesu. Ostavite da se malo prohladi.", image: "" },
      { text: "U posebnoj posudi penasto umutite cela jaja sa šećerom. Nema potrebe da odvajate belanca od žumanaca.", image: "" },
      { text: "U umućena jaja postepeno dodajte prohlađenu smesu od čokolade i putera, lagano mešajući dok se sve ne sjedini. Na kraju dodajte brašno i umešajte ga dok ne dobijete ujednačenu smesu.", image: "" },
      { text: "Kalupe za sufle premažite sa malo putera, a zatim ih pospite šećerom u prahu ili kakao prahom kako se kolač ne bi zalepio. Napunite kalupe smesom do oko 3/4 njihove visine.", image: "" },
      { text: "Rernu prethodno zagrejte na 220°C. Pecite sufle tačno 7 do 10 minuta. Ivice treba da budu čvrste i pečene, dok sredina treba da ostane mekana i tečna.", image: "" },
      { text: "Izvadite sufle iz rerne i ostavite ga kratko da odmori. Pažljivo ga prebacite na tanjir i pospite prah šećerom ili kakaom pre serviranja.", image: "" }
    ]
  },
  {
    id: "cokoladni-mafini",
    title: "Čokoladni mafini",
    tags: ["dezert", "mafini", "čokolada", "slatko", "brzo i jednostavno"],
    image: "images/cokoladni-mafini.jpg",
    description: "Jednostavni, mekani i sočni čokoladni mafini sa komadićima čokolade. Priprema je veoma brza jer se suvi i mokri sastojci posebno pomešaju, a zatim sjedine u smesu spremnu za pečenje. Idealni su uz kafu, mleko ili kao brz slatki zalogaj.",
    ingredients: [
      "300 g glatkog brašna",
      "150 g šećera",
      "1 kesica praška za pecivo",
      "2 kašike kakaa",
      "100 g čokolade za kuvanje, iseckane na kockice",
      "300 ml mleka",
      "150 ml ulja",
      "1 jaje"
    ],
    steps: [
      {
        text: "Rernu zagrejte na 200°C. Pripremite kalup za mafine i u njega postavite papirne korpice ili ga lagano podmažite.",
        image: ""
      },
      {
        text: "U većoj posudi pomešajte sve suve sastojke: brašno, šećer, prašak za pecivo i kakao. Dodajte čokoladu iseckanu na manje kockice i promešajte.",
        image: ""
      },
      {
        text: "U drugoj posudi umutite mokre sastojke: mleko, ulje i jaje, dok se lepo ne sjedine.",
        image: ""
      },
      {
        text: "Sipajte mokre sastojke u posudu sa suvim sastojcima. Lagano mešajte varjačom ili špatulom samo dok se sve ne sjedini. Nemojte previše mešati, jer mafini mogu postati zbijeni.",
        image: ""
      },
      {
        text: "Dobijenu smesu rasporedite u kalup za mafine, puneći svaku korpicu do približno 2/3 visine.",
        image: ""
      },
      {
        text: "Pecite u prethodno zagrejanoj rerni na 200°C oko 15 minuta. Proverite čačkalicom da li su mafini pečeni; treba da izađe bez sirovog testa, mada može imati tragove otopljene čokolade.",
        image: ""
      },
      {
        text: "Izvadite mafine iz rerne i ostavite ih nekoliko minuta u kalupu, a zatim ih prebacite na rešetku da se prohlade.",
        image: ""
      }
    ]
  },
  {
    id: "cokoladni-tart",
    title: "Čokoladni tart",
    tags: ["dezert", "slatko", "čokolada"],
    image: "images/cokoladni-tart.jpg",
    description: "Bogat i kremast čokoladni tart sa hrskavom podlogom od čokoladnog keksa i glatkim ganache punjenjem od tamne čokolade. Najbolji je dobro ohlađen, nakon nekoliko sati u frižideru ili preko noći.",
    ingredients: [
      "čokoladni keks 300g, mleven",
      "maslac 125g, otopljen",
      "tamna čokolada 70% 300g, sitno seckana",
      "slatka pavlaka (30% m.m.) 250ml",
      "šećer u prahu 5-10g",
      "ekstrakt vanile 10ml",
      "so 2-3 prstohvata",
      "tamna čokolada 30-50g, za strugotine (opciono, za dekoraciju)"
    ],
    steps: [
      { text: "Sameljite čokoladni keks i pomešajte ga sa otopljenim maslacem dok se dobro ne sjedine.", image: "" },
      { text: "Smesu utisnite u kalup od 28 cm, dobro pritiskajući dno i stranice (najlakše dnom čaše). Stavite u frižider na 30-45 minuta da se potpuno stegne.", image: "" },
      { text: "Ako želite čvršću, hrskaviju podlogu, možete je peći oko 10 minuta na 175°C, pa je potpuno ohladiti pre nego što nastavite sa ganacheom.", image: "" },
      { text: "Naseckajte tamnu čokoladu na sitne komadiće i stavite je u veliku posudu.", image: "" },
      { text: "U lončiću zagrevajte slatku pavlaku sa šećerom u prahu i solju na srednjoj temperaturi. Nemojte dozvoliti da jako proključa - čim je pavlaka vrlo vruća i počnu da se pojavljuju sitni mehurići uz ivicu, sklonite ga sa vatre.", image: "" },
      { text: "Dodajte ekstrakt vanile u vruću pavlaku.", image: "" },
      { text: "Vruću pavlaku prelijte preko naseckane čokolade. Ne mešajte odmah - pustite da odstoji oko 2 minuta kako bi se čokolada rastopila.", image: "" },
      { text: "Nakon toga, mešajte penjačom polako od sredine ka spolja dok ganache ne postane potpuno gladak i sjajan.", image: "" },
      { text: "Gotov ganache sipajte preko ohlađene podloge i poravnajte površinu.", image: "" },
      { text: "Tart stavite u frižider na najmanje 2 sata, a najbolje preko noći, dok se ganache potpuno ne stegne.", image: "" },
      { text: "Pre serviranja, po želji ukrasite strugotinama tamne čokolade.", image: "images/cokoladni-tart-1.jpg" }
    ]
  },
  {
    id: "tart-sa-borovnicama-i-orasima",
    title: "Tart sa borovnicama i orasima",
    tags: ["dezert", "slatko"],
    image: "images/tart-borovnice.jpg",
    description: "Sočan tart sa hrskavom koricom od oraha, finim poslastičarskim kremom i osvežavajućim sosom od borovnica. Najbolji je dobro ohlađen, nakon nekoliko sati u frižideru ili preko noći.",
    ingredients: [
      "orah 90g, tostiran i samleven",
      "brašno 100g",
      "šećer 50g",
      "vanilin šećer 1 kesica",
      "hladan puter 75g, isečen na kockice",
      "žumanca 2",
      "cimet 1 kašičica",

      "zamrznute borovnice 500g",
      "šećer 2-3 kašike",
      "skrob 2 pune kašičice",

      "žumanca 5",
      "šećer 5 kašika",
      "vanilin šećer 1 kesica",
      "brašno 3 kašike",
      "mleko 400ml",
      "puter 100g"
    ],
    steps: [
      { text: "Za koricu pomešajte brašno, tostirane i samlevene orahe, šećer, vanilin šećer i cimet. Dodajte hladan puter isečen na kockice i utrljajte ga u smesu dok ne dobijete teksturu nalik mokrom pesku.", image: "" },
      { text: "Dodajte žumanca i kratko promešajte viljuškom. Zatim mesite od spolja ka sredini, samo dok se svi sastojci ne sjedine i formiraju kuglu.", image: "" },
      { text: "Testo oblikujte u disk, zavijte u foliju i stavite u frižider na oko sat vremena. Ako želite da ubrzate proces, možete ga staviti u zamrzivač na kraće vreme.", image: "" },
      { text: "Zagrejte rernu na 180°C. Ohlađeno testo istanjite u krug i njime obložite podmazan kalup za tart. Prekrijte testo papirom za pečenje i napunite ga pirinčem, naročito uz ivice, kako bi korica zadržala oblik.", image: "" },
      { text: "Stavite kalup još 5 minuta u zamrzivač, a zatim pecite koricu 10 minuta. Izvadite pirinač i papir za pečenje, pa nastavite da pečete još 15 minuta. Izvadite koricu iz rerne i ostavite je da se potpuno ohladi pre vađenja iz kalupa.", image: "" },
      { text: "Za sos od borovnica stavite zamrznute borovnice i šećer u šerpicu i zagrevajte na tihoj vatri. Kada smesa provri, dodajte skrob razmućen u malo vode i mešajte oko 2 minuta.", image: "" },
      { text: "Skinite sos sa ringle, prekrijte ga prijanjajućom folijom i ostavite da se potpuno ohladi.", image: "" },
      { text: "Za poslastičarski krem pomešajte žumanca, šećer, vanilin šećer i brašno. Postepeno dodajte mleko, kašiku po kašiku, uz neprestano mešanje žicom dok ne dobijete glatku i tečnu smesu.", image: "" },
      { text: "Ostatak mleka stavite u šerpu i zagrejte do ključanja. Skinite sa ringle i lagano sipajte smesu od jaja uz neprestano mešanje. Vratite šerpu na vatru i kuvajte uz mešanje dok krem ne proključa i ne zgusne se.", image: "" },
      { text: "Prekrijte krem prijanjajućom folijom i ostavite ga da se ohladi na sobnoj temperaturi. Dodajte omekšali puter i umutite dok ne dobijete gladak i fin krem. Ako koristite margarin, prvo ga posebno umutite, a zatim postepeno dodajte puding, po jednu kašiku.", image: "" },
      { text: "Ohlađeni poslastičarski krem ravnomerno rasporedite preko ohlađene korice od oraha. Preko krema pažljivo rasporedite potpuno ohlađen sos od borovnica.", image: "" },
      { text: "Tart stavite u frižider na najmanje 2 sata, a najbolje preko noći, kako bi se lepo ohladio i stegao pre služenja.", image: "" }
    ]
  },
  {
    id: "cizkejk-sa-sumskim-vocem",
    title: "Čizkejk sa šumskim voćem",
    tags: ["dezert", "slatko", "čizkejk"],
    image: "images/cizkejk-sa-sumskim-vocem.jpg",
    description: "Kremasti čizkejk sa hrskavom koricom od Plazme, laganim filom od Ella sira i slatke pavlake i osvežavajućim prelivom od šumskog voća. Najbolji je dobro ohlađen, nakon nekoliko sati u frižideru ili preko noći.",
    ingredients: [
      "ZA KORU:",
      "mlevena Plazma 300g",
      "maslac 125g",
      "Slatka pavlaka 100ml",
      "šećer u prahu 2 kašike",

      "BELI FIL:",
      "Ella sir 500g",
      "slatka pavlaka 250ml",
      "šećer u prahu 150g",
      "želatin 1 kesica",

      "VOĆNI PRELIV:",
      "mix šumskog voća 400g",
      "voda 100ml",
      "kristal šećer 4 kašike",
      "želatin 1 kesica"
    ],
    steps: [
      { text: "Za koricu maslac istopljen na pari pomešajte sa mlevenom Plazmom i šećerom u prahu i slatkom pavlakom. Dobro sjedinite sastojke dok ne dobijete kompaktnu smesu.", image: "" },
      { text: "Smesu ravnomerno rasporedite u okrugli kalup za torte 26cm i utisnite ka dnu kako biste formirali čvrstu koricu. Ostavite je sa strane dok pripremate fil.", image: "" },
      { text: "Za fil umutite slatku pavlaku dok ne postane čvrsta. U drugoj posudi kašikom sjedinite Ella sir i šećer u prahu.", image: "" },
      { text: "Dodajte umućenu slatku pavlaku u smesu od Ella sira i šećera, pa sve zajedno kratko umutite mikserom dok ne dobijete ujednačen i kremast fil.", image: "" },
      { text: "Želatin pripremite prema uputstvu sa kesice.Rastopite ga na pari(ne sme da provri) i dodajte u fil uz neprestano mućenje mikserom kako bi se ravnomerno rasporedio.", image: "" },
      { text: "Gotov fil sipajte preko Plazma korice i ravnomerno ga rasporedite po celoj površini. Stavite kalup u frižider dok pripremate preliv.", image: "" },
      { text: "Za preliv stavite šumsko voće, vodu i kristal šećer u šerpicu. Zagrevajte dok smesa ne provri, a zatim kuvajte oko 10 minuta uz povremeno mešanje.", image: "" },
      { text: "Sklonite šerpicu sa ringle i dok je voćna masa još vrela dodajte želatin pripremljen prema uputstvu sa kesice i rastopljen na pari. Mešajte dok se želatin potpuno ne rastopi i sjedini sa voćem.", image: "" },
      { text: "Ostavite voćni preliv da se prohladi. Kada više nije vruć, ali je još uvek dovoljno tečan, pažljivo ga sipajte preko ohlađenog fila i ravnomerno rasporedite.", image: "" },
      { text: "Čizkejk stavite u frižider i ostavite ga da se dobro ohladi i stegne, najbolje preko noći.", image: "" },
      { text: "Ohlađeni čizkejk pažljivo izvadite iz kalupa, isecite na parčiće i poslužite dobro rashlađen.", image: "" }
    ]
  },{
    id: "san-sebastian-cheesecake",
    title: "San Sebastian Cheesecake",
    tags: ["dezert", "slatko", "cheesecake"],
    image: "images/san-sebastian-cheesecake.jpg",
    description: "Kremasti San Sebastian cheesecake sa karakterističnom tamno zapečenom koricom i mekom, gotovo tečnom sredinom. Priprema je jednostavna, a kolač je najbolji nakon što odstoji preko noći u frižideru.",
    ingredients: [
      "punomasni krem sir 650g",
      "jaja 5",
      "šećer 180g",
      "gustin 30g",
      "limunov sok 1 kašika",
      "ekstrakt vanile 3 kašičice ili burbon vanilin šećer 3 kesice",
      "mlečna slatka pavlaka 400ml",
      "mlečna čokolada za serviranje"
    ],
    steps: [
      { text: "Sve sastojke mutite kratko, samo onoliko koliko je potrebno da se sjedine. Krem sir i šećer stavite u posudu i kratko umutite mikserom.", image: "" },
      { text: "Kroz sito dodajte gustin i ponovo kratko umutite samo dok se ne sjedini sa smesom.", image: "" },
      { text: "Jaja razmutite viljuškom, dodajte ih u smesu i kratko umutite. Zatim dodajte limunov sok i ekstrakt vanile ili burbon vanilin šećer i ponovo kratko umutite.", image: "" },
      { text: "Na kraju dodajte neumućenu slatku pavlaku i kratko umutite samo dok ne dobijete potpuno ujednačenu smesu. Nemojte previše mutiti kako ne biste uneli mnogo vazduha.", image: "" },
      { text: "Kalup prečnika 20cm obložite papirom za pečenje sa svih strana. Sipajte smesu u kalup i nekoliko puta lagano lupite kalupom o radnu površinu kako bi izašli veći mehurići vazduha.", image: "" },
      { text: "Rernu prethodno zagrejte na 240°C sa uključenim ventilatorom. Pecite cheesecake oko 30 minuta. Površina treba da bude izrazito tamnozlatna do tamnosmeđa, dok sredina treba da ostane mekana i da se vidljivo trese kada pomerite kalup.", image: "" },
      { text: "Odmah nakon pečenja izvadite cheesecake iz rerne. Nemojte pokušavati da ga dodatno pečete ako sredina deluje nedovoljno pečeno — upravo takva tekstura je karakteristična za San Sebastian cheesecake.", image: "" },
      { text: "Ostavite kolač da se potpuno ohladi na sobnoj temperaturi, a zatim ga prebacite u frižider i ostavite preko noći.", image: "" },
      { text: "Pred služenje cheesecake izvadite iz frižidera, pažljivo skinite papir za pečenje i isecite ga na parčad. Po želji poslužite uz otopljenu mlečnu čokoladu.", image: "" },
      { text: "Cheesecake je najbolji nakon što odstoji preko noći, a ukus i tekstura postaju još bolji što duže odmara u frižideru.", image: "" }
    ]
  },
  {
    id: "kolac-sa-makom-i-plazma-keksom",
    title: "Kolač sa makom i Plazma keksom za 15 minuta",
    tags: ["dezert", "slatko"],
    image: "images/kolac-sa-makom-i-plazma-keksom.jpg",
    description: "Brz i sočan kolač sa makom i Plazma keksom koji se priprema za samo 15 minuta, bez brašna, maslaca i pečenja. Jednostavna smesa se skuva, oblikuje u plehu i po želji preliva čokoladnom glazurom. Najbolji je dobro ohlađen.",
    ingredients: [
      "mleko 500ml",
      "pšenični griz 2 pune kašike",
      "šećer 150g",
      "mleveni mak 200g",
      "mleveni Plazma keks 300g",
      "čokolada po izboru 100g",
      "ulje 1-3 kašike, u zavisnosti od vrste čokolade"
    ],
    steps: [
      { text: "U manju šerpu sipajte mleko i dodajte šećer. Stavite na šporet i zagrevajte dok mleko ne provri.", image: "" },
      { text: "Dok se mleko zagreva, pripremite manji kalup ili pleh, približno 28 x 18 cm, i obložite ga papirom za pečenje. Pripremite griz, mleveni mak i mleveni Plazma keks kako bi vam svi sastojci bili spremni za dodavanje.", image: "" },
      { text: "Kada mleko provri, dodajte mleveni mak i pšenični griz. Mešajte na vatri 2-3 minuta, dok se smesa malo ne zgusne.", image: "" },
      { text: "Sklonite šerpu sa vatre, dodajte mleveni Plazma keks i dobro promešajte dok se svi sastojci potpuno ne sjedine i ne dobijete kompaktnu smesu.", image: "" },
      { text: "Celu smesu odmah prebacite u pripremljeni kalup ili pleh. Rasporedite je ravnomerno i poravnajte površinu.", image: "" },
      { text: "Ako koristite drugačiji, čist mleveni mak, obratite pažnju na gustinu smese pre dodavanja Plazma keksa. U zavisnosti od vrste maka, možda će biti potrebno malo više mleka ili nešto manje griza kako bi se dobila odgovarajuća gustina.", image: "" },
      { text: "Za čokoladnu glazuru otopite čokoladu na pari ili u mikrotalasnoj. Za belu čokoladu dodajte oko 1 kašiku ulja, za mlečnu oko 1,5 kašiku, a za crnu čokoladu sa više od 50% kakao delova oko 3 kašike ulja.", image: "" },
      { text: "Otopljenu čokoladu prelijte preko kolača i ravnomerno razmažite po celoj površini. Blago protresite pleh kako bi se glazura dodatno ujednačila.", image: "" },
      { text: "Ostavite kolač da se ohladi, a zatim ga stavite u frižider kako bi se potpuno stegao. Po želji, umesto čokoladne glazure možete nakon hlađenja staviti šlag.", image: "" },
      { text: "Ohlađeni kolač isecite na kocke ili štanglice i poslužite.", image: "" }
    ]
  },
  {
    id: "rezanci-sa-makom",
    title: "Rezanci sa makom",
    tags: ["dezert", "slatko", "brzo"],
    image: "images/rezanci-sa-makom.jpg",
    description: "Jednostavan i brz tradicionalni desert od širokih rezanaca, maka, maslaca i vanilin šećera.",
    ingredients: [
      "široki rezanci 500g",
      "mleveni mak 150g",
      "mleko 100ml",
      "maslac 100g",
      "šećer 150g",
      "vanilin šećer 1 kesica"
    ],
    steps: [
      { text: "Rezance skuvajte u vreloj vodi prema uputstvu na pakovanju, procedite i prelijte hladnom vodom.", image: "" },
      { text: "Maslac stavite u posudu i rastopite. Dodajte oceđene rezance, kratko ih propržite na maslacu, pa sklonite sa vatre.", image: "" },
      { text: "U mleko dodajte šećer, vanilin šećer i mleveni mak. Stavite na šporet i kuvajte uz neprestano mešanje.", image: "" },
      { text: "Kada mleko sa makom provri, sklonite sa vatre i dodajte pripremljene rezance.", image: "" },
      { text: "Sve dobro promešajte kako bi se rezanci ravnomerno obložili smesom od maka i odmah poslužite.", image: "" }
    ]
  },
  {
    id: "rolat",
    title: "Rolat",
    tags: ["dezert", "slatko"],
    image: "images/rolat.jpg",
    description: "Lagani i vazdušasti biskvit idealan za pripremu rolata. Nakon pečenja se pažljivo uvija u kuhinjsku krpu kako bi zadržao oblik i bio spreman za filovanje.",
    ingredients: [
      "jaja 6",
      "belance 1",
      "šećer 6 velikih kašika",
      "brašno 6 velikih kašika",
      "prašak za pecivo 1 kašičica"
    ],
    steps: [
      { text: "Odvojite belanca od žumanaca dok su jaja još hladna i ostavite ih oko 20 minuta na sobnoj temperaturi da se temperiraju.", image: "" },
      { text: "Žumanca umutite sa 3 kašike šećera dok ne dobijete gustu smesu svetložute boje.", image: "" },
      { text: "Belanca umutite dok dobro ne zapene, zatim postepeno dodajte preostali šećer, kašiku po kašiku. Povećajte brzinu miksera i mutite dok ne dobijete čvrstu i stabilnu penu.", image: "" },
      { text: "U umućena žumanca dodajte 3 do 4 velike kašike umućenih belanaca i lagano promešajte. Zatim celu smesu od žumanaca prebacite u preostala belanca i pažljivo mešajte varjačom odozdo prema gore dok se smese skoro potpuno ne sjedine.", image: "" },
      { text: "Pomešajte brašno i prašak za pecivo, pa ih prosejte. Postepeno ih dodajte smesi od jaja i lagano mešajte varjačom odozdo prema gore, samo dok se brašno potpuno ne sjedini sa smesom.", image: "" },
      { text: "Smesu ravnomerno rasporedite u plitku tepsiju dimenzija oko 37 x 25 cm obloženu papirom za pečenje. Poravnajte površinu kako bi biskvit svuda bio iste debljine.", image: "" },
      { text: "Pecite u prethodno zagrejanoj rerni na 180°C oko 15 do 20 minuta, odnosno dok biskvit ne dobije blagu zlatnu boju i bude pečen.", image: "" },
      { text: "Pečeni biskvit odvojite nožem od ivica tepsije, izvadite ga i pažljivo skinite papir za pečenje.", image: "" },
      { text: "Dok je još topao, uvijte biskvit zajedno sa čistom kuhinjskom krpom. Nakon oko 5 minuta kratko ga odmotajte, pa ponovo uvijte u krpu. Po želji ponovite postupak još jednom.", image: "" },
      { text: "Ostavite rolat da se potpuno ohladi. Ohlađeni biskvit je spreman za filovanje i dekoraciju po želji.", image: "" }
    ]
  },
  {
    id: "tiramisu",
    title: "Tiramisu",
    tags: ["dezert", "slatko", "italijansko"],
    image: "images/tiramisu.jpg",
    description: "Kremasti tiramisu sa mascarpone sirom, piškotama natopljenim jakom crnom kafom i blagom aromom ruma, završen slojem kakao praha.",
    ingredients: [
      "šećer u prahu 100g",
      "mascarpone sir 500g",
      "slatka pavlaka 250ml",
      "piškote 48 komada",
      "jaka crna kafa 250ml",
      "rum malo",
      "žumanca 4",
      "kakao prah za posipanje"
    ],
    steps: [
      { text: "Žumanca umutite sa šećerom u prahu, pa stavite smesu da se kuva na pari uz povremeno mešanje. Kuvajte oko 15 do 20 minuta, odnosno dok se smesa ne zgusne.", image: "" },
      { text: "Skuvanu smesu od žumanaca i šećera ostavite da se potpuno ohladi. Zatim dodajte mascarpone sir i kratko umutite mikserom dok se sastojci ne sjedine.", image: "" },
      { text: "U posebnoj posudi umutite slatku pavlaku, pa je dodajte smesi sa mascarpone sirom. Sve zajedno kratko umutite dok ne dobijete čvrst i kremast fil.", image: "" },
      { text: "Skuvajte jaku crnu kafu, procedite je i ostavite da se malo ohladi. Dodajte malo ruma i promešajte.", image: "" },
      { text: "Piškote kratko umakajte u kafu sa rumom, pazeći da ne upiju previše tečnosti i ne postanu gnjecave. Ređajte polovinu piškota na tacnu, u dva reda po 12 komada.", image: "" },
      { text: "Preko prvog sloja piškota ravnomerno rasporedite polovinu pripremljenog krema.", image: "" },
      { text: "Preko krema poređajte drugu polovinu piškota, takođe prethodno kratko umočenih u kafu sa rumom.", image: "" },
      { text: "Preko drugog sloja piškota rasporedite ostatak krema i poravnajte površinu.", image: "" },
      { text: "Tiramisu obilno pospite kakao prahom i stavite u frižider da se dobro ohladi i stegne pre služenja.", image: "" },
      { text: "Ako pravite duplu meru, krem pripremajte i mutite odvojeno za svaku meru. Veća količina odjednom može rezultirati mekšim kremom koji se neće dovoljno čvrsto umutiti.", image: "" }
    ]
  },
  {
    id: "japanski-vetar-torta",
    title: "Japanski vetar torta",
    tags: ["dezert", "torta", "kremasta torta", "lešnik", "belanca"],
    image: "images/japanski-vetar-torta.jpg",
    description: "Bogata i vazdušasta torta sa dve kore od belanaca, hrskavim spoljašnjim slojem i nežnom sredinom. Između kora nalaze se dva sloja vanila fila – jedan obogaćen mlevenim lešnicima, a drugi klasičan, žuti krem. Završava se obilnim slojem umućene slatke pavlake. Spoj lagane beze kore i bogatog fila čini je pravim svečanim desertom.",
    ingredients: [
      "ZA KORE:",
      "12 belanaca, sobne temperature",
      "400 g kristal šećera",
      "1 kašika sirćeta",
      "ZA FIL:",
      "12 žumanaca ,(6 ako se kupuju gotove bele kore)",
      "12 kašika šećera",
      "1 l mleka",
      "3 kesice pudinga od vanile",
      "300 g mlevenih lešnika",
      "250 g putera",
      "ZA UKRAŠAVANJE:",
      "250 ml slatke pavlake za šlag"
    ],
    steps: [
      {
        text: "Belanca odvojite od žumanaca i ostavite ih nekoliko sati na sobnoj temperaturi. Važno je da ne budu hladna kako bi se lepo umutila. Rernu zagrejte na 250°C.",
        image: ""
      },
      {
        text: "Belanca umutite mikserom u čvrst sneg. Postepeno dodajte šećer, sve vreme muteći, dok ne dobijete veoma čvrstu, sjajnu smesu u kojoj se šećer što bolje rastopio. Pred kraj dodajte sirće i još kratko mutite.",
        image: ""
      },
      {
        text: "Veliki pleh od rerne premažite puterom, obložite papirom za pečenje, pa i papir lagano premažite puterom. Rasporedite umućena belanca po plehu i poravnajte površinu.",
        image: ""
      },
      {
        text: "Stavite pleh u zagrejanu rernu i odmah smanjite temperaturu na 150°C. Sušite koru oko sat vremena, zatim smanjite temperaturu na 100°C i sušite još 30 minuta.",
        image: ""
      },
      {
        text: "Isključite rernu, blago otvorite vrata i ostavite koru unutra dok se rerna potpuno ne ohladi. Možete je ostaviti i preko noći. Kada se ohladi, pažljivo je izvadite i presecite na dva jednaka dela kako biste dobili dve kore.",
        image: ""
      },
      {
        text: "Za fil odvojite oko 200 ml mleka, a preostalih 800 ml sipajte u šerpu. Dodajte šećer i zagrevajte do ključanja, uz povremeno mešanje.",
        image: ""
      },
      {
        text: "Žumanca umutite sa preostalih 200 ml mleka i pudingom od vanile, dok ne dobijete glatku smesu bez grudvica.",
        image: ""
      },
      {
        text: "Kada mleko provri, sklonite šerpu sa vatre i postepeno dodajte smesu sa žumancima i pudingom, neprestano mešajući žicom. Vratite na laganu vatru i kuvajte uz stalno mešanje dok se fil ne zgusne.",
        image: ""
      },
      {
        text: "Skuvani fil prekrijte providnom folijom tako da folija dodiruje njegovu površinu, kako se ne bi stvorila korica. Ostavite da se potpuno ohladi.",
        image: ""
      },
      {
        text: "Puter sobne temperature penasto umutite mikserom. Postepeno dodajte ohlađeni fil i mutite dok ne dobijete gladak i ujednačen krem.",
        image: ""
      },
      {
        text: "Dobijeni fil podelite na dva jednaka dela. U jedan deo umešajte mlevene lešnike, a drugi ostavite žut, bez dodataka.",
        image: ""
      },
      {
        text: "Na tacnu za tortu postavite prvu koru. Preko nje ravnomerno rasporedite fil sa lešnicima, a zatim preko njega žuti fil.",
        image: ""
      },
      {
        text: "Preko fila pažljivo postavite drugu koru, pa ponovite postupak: prvo fil sa lešnicima, a zatim žuti fil.",
        image: ""
      },
      {
        text: "Slatku pavlaku umutite u čvrst šlag i premažite njome gornju površinu torte. Po želji možete ukrasiti i stranice.",
        image: ""
      },
      {
        text: "Tortu ostavite u frižideru nekoliko sati, najbolje preko noći, kako bi se kore i fil lepo povezali i torta se stegla. Secite je pažljivo oštrim nožem i poslužite dobro rashlađenu.",
        image: ""
      }
    ]
  },
  {
    id: "kotorska-krempita",
    title: "Kotorska krempita",
    tags: ["dezert", "kolač", "tradicionalni recept", "lisnato testo", "vanila krem", "Boka Kotorska"],
    image: "images/kotorska-krempita.jpg",
    description: "Tradicionalna kotorska krempita sa tri tanke, hrskave kore od domaćeg lisnatog testa pripremljenog sa svinjskom mašću i bogatim žutim kremom od mleka, jaja i brašna. Za razliku od klasične krempite, fil ne sadrži puding ni šlag, već svoju vazdušastu strukturu dobija od umućenih belanaca. Posuta šećerom u prahu, predstavlja pravi klasik bokeljske poslastičarske tradicije.",
    ingredients: [
      "ZA LISNATO TESTO (3 KORE):",
      "500 g mekog brašna, tip 400",
      "350–400 g bele, čiste svinjske masti, dobro ohlađene",
      "200–250 ml ledene vode",
      "1/2 ravne kašičice soli",
      "Malo brašna za posipanje radne površine",
      "ZA TRADICIONALNI ŽUTI FIL:",
      "1 l punomasnog mleka",
      "4 krupna jaja",
      "250–300 g kristal šećera",
      "150–170 g mekog brašna, prosejanog",
      "3 kesice vanilin šećera",
      "ZA POSIPANJE:",
      "Šećer u prahu"
    ],
    steps: [
      {
        text: "Pripremite masni blok. Hladnu svinjsku mast sjedinite rukama sa 100 g brašna, tek toliko da dobijete kompaktnu masu. Oblikujte pravougaonik približnih dimenzija 15 × 20 cm, umotajte ga u providnu foliju i ostavite u frižideru oko 30 minuta da se ponovo stegne.",
        image: ""
      },
      {
        text: "Od preostalih 400 g brašna, soli i ledene vode umesite glatko, srednje tvrdo testo. Vodu dodajte postepeno, jer potrebna količina zavisi od brašna. Oblikujte loptu, pokrijte je folijom ili činijom i ostavite da odmori oko 20 minuta na sobnoj temperaturi.",
        image: ""
      },
      {
        text: "Testo razvucite na pobrašnjenoj površini u pravougaonik dovoljno veliki da u njega možete da umotate blok masti. Stavite blok na sredinu, pa levu i desnu stranu testa preklopite preko njega, kao pismo. Spojite i pritisnite ivice da mast ne bi izlazila.",
        image: ""
      },
      {
        text: "Pažljivo razvucite testo oklagijom u duži pravougaonik, vodeći računa da mast ne probije testo. Preklopite ga na trećine: donju trećinu prema sredini, a zatim gornju preko nje. Umotajte u foliju i ostavite u frižideru 20–30 minuta.",
        image: ""
      },
      {
        text: "Izvadite testo, okrenite ga za 90 stepeni u odnosu na prethodno razvlačenje i ponovite postupak: razvucite u pravougaonik i preklopite na trećine. Ponovo ohladite 20–30 minuta.",
        image: ""
      },
      {
        text: "Ponavljajte razvlačenje, preklapanje i hlađenje ukupno 4–6 puta. Nakon poslednjeg preklapanja testo dobro umotajte i ostavite u frižideru najmanje 2 sata, a najbolje preko noći.",
        image: ""
      },
      {
        text: "Ohlađeno testo podelite na tri jednaka dela. Svaki deo razvucite veoma tanko, na debljinu oko 2–3 mm, malo šire od dimenzija pleha jer će se tokom pečenja skupiti.",
        image: ""
      },
      {
        text: "Svaku koru prebacite na obrnut pleh obložen papirom za pečenje. Gusto je izbockajte viljuškom po celoj površini kako se ne bi previše naduvala tokom pečenja.",
        image: ""
      },
      {
        text: "Kore pecite pojedinačno u prethodno dobro zagrejanoj rerni na 200–220°C oko 12–15 minuta, dok ne dobiju lepu zlatno-rumenu boju. Ostavite ih da se ohlade.",
        image: ""
      },
      {
        text: "Za fil odvojite žumanca od belanaca. Od ukupne količine mleka izdvojite oko 200 ml, a preostalih 800 ml sipajte u šerpu sa debljim dnom i zagrevajte do ključanja.",
        image: ""
      },
      {
        text: "Žumanca umutite sa kristal šećerom. Dodajte prosejano brašno i odvojenih 200 ml hladnog mleka, pa sve dobro sjedinite žicom dok ne dobijete potpuno glatku smesu bez grudvica.",
        image: ""
      },
      {
        text: "Kada mleko provri, smanjite temperaturu i polako ulivajte smesu sa žumancima, neprestano mešajući žicom. Kuvajte na tihoj vatri oko 5–7 minuta, uz stalno mešanje po dnu i ivicama šerpe, dok se krem ne zgusne i brašno termički ne obradi.",
        image: ""
      },
      {
        text: "Dok se krem kuva, belanca umutite u čvrst sneg. Pred kraj mućenja dodajte vanilin šećer i kratko nastavite da mutite.",
        image: ""
      },
      {
        text: "Sklonite skuvani žuti krem sa ringle. U još vruć krem postepeno, iz dva do tri puta, dodajte sneg od belanaca. Lagano mešajte žicom ili špatulom dok se sve ne sjedini u vazdušastu, ujednačenu masu.",
        image: ""
      },
      {
        text: "Vratite šerpu na tihu vatru i uz lagano mešanje zagrevajte još 1–2 minuta, tek toliko da fil ponovo dostigne ključanje. Nemojte ga dugo kuvati kako bi zadržao vazdušastu strukturu.",
        image: ""
      },
      {
        text: "Na tacnu ili u pleh odgovarajućih dimenzija postavite prvu koru. Preko nje dok je još topao rasporedite polovinu fila. Stavite drugu koru, pa rasporedite preostali fil.",
        image: ""
      },
      {
        text: "Treću koru možete unapred iseći na kocke i zatim složiti preko fila. Tako ćete kasnije lakše seći krempitu, bez pritiskanja i istiskivanja krema.",
        image: ""
      },
      {
        text: "Ostavite krempitu da se potpuno ohladi na sobnoj temperaturi, a zatim je prebacite u frižider na najmanje 6 sati, najbolje preko noći, kako bi se fil lepo stegao.",
        image: ""
      },
      {
        text: "Neposredno pre služenja obilno pospite šećerom u prahu. Secite po unapred zasečenim komadima i poslužite dobro rashlađenu.",
        image: ""
      }
    ]
  },
  {
    id: "portokalopita",
    title: "Portokalopita – grčka pita sa pomorandžom",
    tags: ["dezert", "grčka kuhinja", "pomorandža", "pita", "sirup"],
    image: "images/portokalopita.jpg",
    description: "Sočna i mirisna grčka pita od tankih kora, grčkog jogurta i pomorandže. Prosušene trakice kora mešaju se sa bogatom smesom od jaja, jogurta i putera, a nakon pečenja preliva se aromatičnim sirupom od sveže ceđenog soka pomorandže i cimeta. Po želji se može završiti čokoladnom glazurom.",
    ingredients: [
      "ZA PITU:",
      "450–500 g kora za baklavu",
      "4–5 jaja, u zavisnosti od veličine",
      "200 g kristal šećera",
      "250 g ulja, putera ili margarina, po izboru",
      "200 g grčkog jogurta",
      "1 kesica praška za pecivo",
      "1/2 kašičice sode bikarbone",
      "1–2 kesice vanilin šećera",
      "malo soli",
      "ZA SIRUP:",
      "300 ml sveže ceđenog soka od pomorandže",
      "150 ml vode",
      "400 g kristal šećera",
      "kora od 2 pomorandže",
      "2 štapića cimeta",
      "malo konjaka, po želji",
      "ZA ČOKOLADNU GLAZURU (OPCIONO):",
      "125 g čokolade za kuvanje ili kuverture",
      "4 kašike mleka",
      "50 g putera"
    ],
    steps: [
      {
        text: "Najpre pripremite sirup. U šerpu sipajte sok od pomorandže, vodu i šećer. Dodajte koru od dve pomorandže i štapiće cimeta. Kada provri, smanjite temperaturu i kuvajte lagano oko 10 minuta. Po želji dodajte malo konjaka. Sklonite sa vatre i ostavite da se potpuno ohladi.",
        image: ""
      },
      {
        text: "Dok su kore još urolane, oštrim nožem ih isecite na trakice širine oko 2–3 cm. Trakice razdvojite prstima i rasporedite ih po velikom plehu ili radnoj površini. Ostavite ih nekoliko sati da se prosuše. Ovaj korak je veoma važan jer prosušene kore daju kolaču bolju teksturu. Ako želite da ubrzate postupak, možete ih kratko prosušiti u rerni na niskoj temperaturi, vodeći računa da ne porumene i ne izgore.",
        image: ""
      },
      {
        text: "U većoj posudi kratko umutite jaja sa šećerom i vanilin šećerom. Dodajte grčki jogurt, prašak za pecivo, so i omekšali puter ili drugu odabranu masnoću. Sodu bikarbonu razmutite u jednoj kašici soka od pomorandže, pa je dodajte u smesu. Sve dobro promešajte dok ne dobijete ujednačenu smesu.",
        image: ""
      },
      {
        text: "Postepeno dodajte prosušene trakice kora u pripremljenu smesu. Najlakše je da ih umešavate pomoću dve viljuške, lagano podižući i razdvajajući trakice kako bi se ravnomerno obložile smesom.",
        image: ""
      },
      {
        text: "Tepsiju dimenzija približno 33 × 23 cm premažite puterom, margarinom ili masnoćom koju ste koristili u kolaču. Prebacite smesu u tepsiju i lagano je rasporedite viljuškama. Nemojte je sabijati; dovoljno je da bude ravnomerno raspoređena po celoj tepsiji. Blage neravnine na površini su poželjne.",
        image: ""
      },
      {
        text: "Rernu prethodno zagrejte na 190°C. Pecite kolač oko 35 minuta, odnosno dok ne dobije lepu zlatno-smeđu boju i ne bude pečen u sredini.",
        image: ""
      },
      {
        text: "Čim izvadite kolač iz rerne, dok je još vreo, ravnomerno ga prelijte potpuno ohlađenim sirupom. Ostavite ga nekoliko sati da upije sirup i potpuno se ohladi pre sečenja.",
        image: ""
      },
      {
        text: "Po želji pripremite čokoladnu glazuru: na tihoj vatri ili na pari otopite čokoladu sa mlekom i puterom, mešajući dok ne dobijete glatku smesu. Prelijte preko ohlađenog kolača i ostavite da se glazura stegne.",
        image: ""
      }
    ],
    serving: "Isecite na kocke i poslužite samostalno, uz kuglu sladoleda ili malo slatka od kore pomorandže. Kolač je posebno osvežavajući kada se dobro ohladi."
  },
  {
    id: "tres-leches-sa-karamelom",
    title: "Tres Leches sa karamelom",
    tags: ["dezert", "slatko", "kremasto"],
    image: "images/tres-leches-karamel.jpg",
    description: "Sočan i kremast kolač sa mekanim pandispanom natopljenim mešavinom mleka i kondenzovanog mleka, slatkom pavlakom i bogatim slojem karamel krema. Najbolji je dobro ohlađen.",
    ingredients: [
      "jaja 6",
      "šećer 100g",
      "brašno 200g",
      "prašak za pecivo 1/2 kesice",
      "vanilin šećer 1 kesica",
      "slatka pavlaka 400ml",
      "kondenzovano mleko 300ml",
      "mleko 800ml",
      "karamel krem 300g"
    ],
    steps: [
      { text: "Umutite belanca, pa postepeno dodajte šećer i vanilin šećer. Kada dobijete čvrst sneg, dodajte jedno po jedno žumance i lagano umutite nakon svakog.", image: "" },
      { text: "Brašno pomešajte sa praškom za pecivo. Postepeno ga dodajte u umućena jaja i lagano mešajte na najmanjoj brzini miksera, samo dok se sastojci ne sjedine.", image: "" },
      { text: "Smesu sipajte u tepsiju dimenzija oko 20x30 cm obloženu papirom za pečenje. Pecite u prethodno zagrejanoj rerni na 180°C oko 20 do 25 minuta, odnosno dok pandispan ne bude pečen.", image: "" },
      { text: "Pečeni pandispan ostavite da se malo ohladi, zatim ga izvadite iz tepsije i izbodite nožem ili viljuškom na više mesta kako bi bolje upio preliv.", image: "" },
      { text: "U tepsiju sipajte slatku pavlaku, a zatim pandispan okrenite naopako i vratite ga u tepsiju tako da strana koja je tokom pečenja bila na vrhu sada bude okrenuta nadole. Ostavite oko 10 minuta.", image: "" },
      { text: "Pomešajte mleko i kondenzovano mleko, pa ravnomerno prelijte pandispan. Ostavite kolač da odstoji kako bi pandispan dobro upio mlečni preliv.", image: "" },
      { text: "Preko natopljenog pandispana pažljivo rasporedite karamel krem i ravnomerno ga zagladite.", image: "" },
      { text: "Kolač dobro ohladite u frižideru pre služenja. Najbolje je da odstoji nekoliko sati kako bi se ukusi sjedinili, a pandispan potpuno upio preliv.", image: "" }
    ]
  },
  {
    id: "socni-cokoladni-kolac-sa-dva-preljeva",
    title: "Sočni čokoladni kolač sa dva preliva",
    tags: ["dezert", "čokolada", "čokoladni kolač", "sočno", "domaći kolači"],
    image: "images/socni-cokoladni-kolac.jpg",
    description: "Izuzetno sočan i bogat čokoladni kolač sa mekanim kakaovim biskvitom i dva različita čokoladna preliva. Prvi preliv se upija u vrući biskvit i daje mu sočnost, dok drugi, gušći i intenzivniji čokoladni sloj zaokružuje ceo kolač. Najukusniji je dok je još blago topao.",
    ingredients: [
      "BISKVIT:",
      "4 jaja",
      "200 g šećera",
      "1 kesica vanilin šećera",
      "200 ml mleka",
      "100 ml ulja",
      "3 kašike kakaa",
      "220 g glatkog brašna",
      "1 kesica praška za pecivo",
      "PRVI ČOKOLADNI PRELIV:",
      "200 ml slatke pavlake za šlag",
      "300 ml mleka",
      "100 ml ulja",
      "80 g šećera",
      "2 kašike kakaa",
      "100 g čokolade za kuvanje",
      "DRUGI ČOKOLADNI PRELIV:",
      "400 ml mleka",
      "30 g šećera",
      "2 kašike kakaa",
      "1,5 kašika glatkog brašna",
      "100 g čokolade za kuvanje"
    ],
    steps: [
      {
        text: "Rernu zagrejte na 180°C. Pripremite pleh ili kalup odgovarajuće veličine i premažite ga uljem ili puterom.",
        image: ""
      },
      {
        text: "U većoj posudi umutite jaja, šećer i vanilin šećer dok se sastojci lepo ne sjedine. Dodajte mleko i ulje, pa kratko promešajte.",
        image: ""
      },
      {
        text: "Dodajte kakao, brašno i prašak za pecivo. Sve lagano umutite dok ne dobijete glatku, ujednačenu smesu bez grudvica.",
        image: ""
      },
      {
        text: "Smesu izlijte u pripremljeni kalup, ravnomerno je rasporedite i pecite na 180°C oko 20 minuta. Proverite čačkalicom da li je biskvit pečen.",
        image: ""
      },
      {
        text: "Dok se biskvit peče, pripremite prvi čokoladni preliv. U šerpu sipajte slatku pavlaku, mleko i ulje, pa dodajte šećer i kakao. Zagrevajte na laganoj vatri uz mešanje dok se sastojci ne sjedine i šećer ne rastopi.",
        image: ""
      },
      {
        text: "Dodajte 100 g izlomljene čokolade za kuvanje i mešajte žicom dok se potpuno ne otopi i ne dobijete gladak, tečan čokoladni preliv. Nemojte dozvoliti da smesa jako provri.",
        image: ""
      },
      {
        text: "Kada je biskvit pečen, izvadite ga iz rerne i dok je još vruć isecite na kocke. Viljuškom ili čačkalicom izbockajte površinu što više, kako bi preliv mogao dobro da prodre u unutrašnjost kolača.",
        image: ""
      },
      {
        text: "Preko vrućeg biskvita ravnomerno prelijte ceo prvi, takođe vruć čokoladni preliv. Ostavite kolač sa strane da malo prohladi i upije preliv.",
        image: ""
      },
      {
        text: "U međuvremenu pripremite drugi čokoladni preliv. U šerpi pomešajte mleko, šećer, kakao i brašno. Zagrevajte na laganoj vatri uz neprestano mešanje žicom kako se ne bi stvorile grudvice.",
        image: ""
      },
      {
        text: "Pred kraj kuvanja dodajte izlomljenu čokoladu za kuvanje i mešajte dok se potpuno ne otopi. Nastavite da kuvate dok se preliv blago ne zgusne, a zatim sklonite sa vatre.",
        image: ""
      },
      {
        text: "Ostavite drugi preliv da se prohladi minut ili dva, pa ga ravnomerno sipajte preko kolača.",
        image: ""
      },
      {
        text: "Kolač možete poslužiti dok je još topao, kada je posebno mekan i sočan. Po želji ga ostavite da se potpuno ohladi kako bi se prelivi dodatno steg­li.",
        image: ""
      }
    ]
  },
  {
    id: "nevidljivi-kolac-sa-jabukama",
    title: "Nevidljivi kolač sa jabukama (Gâteau Invisible)",
    tags: ["dezert", "slatko", "voćno", "jabuke"],
    image: "images/nevidljivi-kolac-jabuke.jpg",
    description: "Nežan i sočan francuski kolač sa veoma tankim slojevima jabuka obavijenim laganim, kremastim testom nalik pudingu. Tokom pečenja jabuke upijaju testo i stvaraju karakteristične slojeve, zbog čega je kolač poznat kao nevidljivi kolač. Najlepši je dobro ohlađen.",
    ingredients: [
      "jabuke 4–5 velikih",
      "jaja 3",
      "mleko 120ml",
      "puter 40g, istopljen",
      "šećer 100g",
      "brašno 65g",
      "prašak za pecivo 1 kašičica",
      "ekstrakt vanile 1 kašičica",
      "cimet 1/2 kašičice",
      "so 1/4 kašičice",
      "šećer u prahu za posipanje"
    ],
    steps: [
      { text: "Rernu prethodno zagrejte na 175°C. Manji kalup za hleb, dimenzija približno 23 × 13 cm, obložite papirom za pečenje.", image: "" },
      { text: "Jabuke oljuštite, odstranite im sredinu sa semenkama i isecite na veoma tanke listiće, debljine oko 1–2 mm. Najlakše je koristiti mandolinu za sečenje.", image: "" },
      { text: "U većoj posudi penasto umutite jaja sa šećerom dok smesa ne postane svetla i blago vazdušasta.", image: "" },
      { text: "Dodajte istopljeni i prohlađeni puter, mleko i ekstrakt vanile, pa sve dobro sjedinite.", image: "" },
      { text: "U posebnoj posudi pomešajte brašno, prašak za pecivo, cimet i so. Dodajte suve sastojke u smesu sa jajima i mešajte žicom dok ne dobijete glatko, retko testo, slično testu za palačinke.", image: "" },
      { text: "U pripremljeno testo dodajte tanke listiće jabuka i pažljivo promešajte špatulom kako bi svaki listić bio obložen testom, a da se pritom ne polomi.", image: "" },
      { text: "Smesu sa jabukama prebacite u pripremljeni kalup. Pažljivo rasporedite i poravnajte jabuke, blago pritiskajući slojeve kako bi se uklonili veći džepovi vazduha. Prelijte preostalim testom iz posude.", image: "" },
      { text: "Pecite u prethodno zagrejanoj rerni na 175°C oko 50–60 minuta, dok površina ne dobije lepu zlatnu boju, a sredina se ne stegne. Ako vrh počne prebrzo da tamni, prekrijte ga aluminijumskom folijom.", image: "" },
      { text: "Izvadite kolač iz rerne i ostavite ga da se potpuno ohladi u kalupu na sobnoj temperaturi.", image: "" },
      { text: "Ohlađeni kolač stavite u frižider na najmanje 2–3 sata, a najbolje preko noći, kako bi se slojevi jabuka lepo steg­nuli i povezali.", image: "" },
      { text: "Pažljivo izvadite kolač iz kalupa, pospite šećerom u prahu i isecite na tanke kriške. Poslužite dobro ohlađen.", image: "" }
    ]
  },
  {
    id: "pavlova-sa-vocem",
    title: "Pavlova sa vanila kremom i voćem",
    tags: ["dezert", "slatko", "voćno"],
    image: "images/pavlova.jpg",
    description: "Lagani i elegantni desert sa hrskavom korom od beze mase, kremastim vanila filom, slatkom pavlakom i svežim voćem. Kora je spolja hrskava, a iznutra mekana i vazdušasta.",
    ingredients: [
      "belanca 6",
      "so prstohvat",
      "šećer 250g",
      "sirće 1 kašika",
      "mleko 500ml",
      "žumanca 4",
      "šećer 4 kašike ili po ukusu",
      "gustin 50g",
      "maslac 100g",
      "ekstrakt vanile 1 kašičica",

      "mlečna slatka pavlaka 250ml",
      "kremfiks 1 kesica (nije obavezno)",
      "vanilin šećer 1 kesica (10g)",

      "voće po želji",
      "sveža menta za dekoraciju"
    ],
    steps: [
      { text: "Rernu zagrejte na 150°C. Belanca umutite sa prstohvatom soli dok ne postanu čvrsta. Postepeno dodajte šećer i mutite dok ne dobijete gustu, sjajnu i potpuno glatku beze masu. Pred kraj dodajte sirće i mutite još kratko.", image: "" },
      { text: "Na papiru za pečenje nacrtajte krug prečnika oko 22 cm, okrenite papir tako da nacrtana strana bude okrenuta nadole i stavite ga na pleh. Rasporedite beze masu unutar kruga i u sredini napravite udubljenje za fil.", image: "" },
      { text: "Stavite koru u rernu i odmah smanjite temperaturu na 100°C. Sušite oko 1 sat i 30 minuta, dok kora ne dobije blago zlatastu boju. Ako je rerna slabija, koru možete sve vreme sušiti na 150°C.", image: "" },
      { text: "Kada je kora gotova, isključite rernu i ostavite je unutra još oko 15 minuta kako bi postala hrskavija. Zatim je izvadite i potpuno ohladite.", image: "" },
      { text: "Za prvi fil umutite žumanca sa šećerom, dodajte gustin i oko 2 dcl hladnog mleka, pa dobro promešajte da nema grudvica. Preostalih 3 dcl mleka stavite da provri.", image: "" },
      { text: "Kada mleko provri, smanjite temperaturu i uz neprestano mešanje dodajte smesu sa žumancima. Kuvajte dok ponovo ne provri, a zatim još 1 do 2 minuta uz mešanje.", image: "" },
      { text: "Skinite fil sa ringle i odmah umešajte maslac i ekstrakt vanile. Prekrijte površinu providnom folijom i ostavite da se potpuno ohladi. Ohlađeni fil kratko umutite mikserom.", image: "" },
      { text: "Slatku pavlaku dobro ohladite pre mućenja. Po želji je možete staviti u zamrzivač oko 10 minuta, zajedno sa posudom i žicama miksera, ali pazite da se pavlaka ne zaledi.", image: "" },
      { text: "U hladnoj, dubokoj posudi kratko umutite slatku pavlaku na najmanjoj, a zatim na srednjoj brzini. Dodajte kremfiks i vanilin šećer i mutite još kratko na srednjoj brzini, samo dok se pavlaka ne zgusne. Pazite da je ne premutite.", image: "" },
      { text: "Na potpuno ohlađenu beze koru prvo rasporedite vanila fil, zatim preko njega nanesite umućenu slatku pavlaku.", image: "" },
      { text: "Preko pavlake rasporedite voće po želji i ukrasite listićima sveže mente.", image: "" },
      { text: "Pavlovu možete odmah poslužiti ili je pre služenja kratko ohladiti u frižideru.", image: "" }
    ]
  }
]
