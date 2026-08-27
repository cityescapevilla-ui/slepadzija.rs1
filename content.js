/* Šlepadžija — sadržaj sa www.slepadzija.rs, 4 jezika.
   Srpski je originalni tekst sa sajta (doteran); EN/BG/TR su prevodi — proveriti. */
(function () {
  var PHONE = "+381 63 444 094";
  var PHONE_RAW = "+38163444094";
  var AREAS = ["Žarkovo","Voždovac","Rakovica","Banjica","Miljakovac","Leštane","Pinosava","Železnik","Grocka","Boleč","Kaluđerica","Ripanj","Ostružnica","Jajinci","Jakovo","Vrčin","Braće Jerković","Resnik","Kanarevo brdo","Cerak","Umka","Sremčica","Kumodraž"];

  var sr = {
    code: "sr", label: "SRB",
    nav: { services: "Usluge", coverage: "Pokrivenost", fleet: "Vozni park", about: "O nama", faq: "Pitanja", contact: "Kontakt" },
    availability: "Dostupni 24 sata, 365 dana",
    hero: {
      kicker: "Šlep služba · Beograd · 00–24",
      h1a: "Šlep služba",
      h1b: "Beograd 24/7",
      sub: "Pokvarilo se, udarilo, neće da krene? Jedan poziv i naš šleper je na putu. Stižemo za 20–30 minuta, u svako doba dana i noći.",
      price: "Cena već od 4.500 RSD",
      call: "Pozovi odmah",
      secondary: "Vidi usluge",
      note: "Bez skrivenih troškova — cenu znate pre dolaska."
    },
    badges: ["Dolazak 20–30 min", "Od 4.500 RSD", "Viber i WhatsApp", "Beograd i cela Srbija"],
    stats: [
      { v: "10", l: "godina iskustva" },
      { v: "10", l: "radnika eksperata" },
      { v: "25.000", l: "zadovoljnih klijenata" },
      { v: "25.000", l: "uspešnih poslova" }
    ],
    services: {
      kicker: "Usluge",
      title: "Šlepamo praktično sve što ima kola",
      intro: "Od gradskog automobila do građevinske mašine. Ako se ne pomera samo — pomeramo ga mi.",
      items: [
        { n: "01", name: "Šlepanje automobila", desc: "Putnička vozila svih marki, uključujući vozila sa automatskim menjačem i bez tablica." },
        { n: "02", name: "Kombi i kamioni", desc: "Dostavna i teretna vozila, kombi prevoz i transport robe." },
        { n: "03", name: "Motori i skuteri", desc: "Dvotočkaši i četvorotočkaši, sa fiksiranjem koje ne ostavlja tragove." },
        { n: "04", name: "Pomoć na putu", desc: "Akumulator, probušena guma, zaključani ključevi u vozilu — često rešimo na licu mesta, bez šlepanja." },
        { n: "05", name: "Havarisana vozila", desc: "Izvlačenje i transport posle saobraćajne nezgode, bezbedno i bez dodatnih oštećenja." },
        { n: "06", name: "Mašine i čamci", desc: "Male i velike građevinske mašine, viljuškari, čamci i plovila na prikolici." },
        { n: "07", name: "Prevoz iz inostranstva", desc: "Dovoz kupljenog ili pokvarenog vozila iz Evrope do vaše adrese ili servisa." }
      ],
      chips: ["Automobili","Kombi vozila","Motori","Skuteri","Čamci","Četvorotočkaši","Građevinske mašine","Kamioni","Vozila bez tablica","Havarisana vozila","Automatski menjač","Prevoz do servisa","Vozila iz inostranstva","Prevoz putnika","Prevoz stvari"]
    },
    always: {
      kicker: "00–24",
      title: "Dostupni smo 24/7",
      body: "Bez obzira na doba dana ili noći, naša šlep služba u Beogradu vam je na raspolaganju. Bilo da vam je potreban prevoz pokvarenog vozila, pomoć na putu ili hitan transport — možete računati na nas u bilo koje vreme.",
      point: "Stižemo za 20–30 minuta i garantujemo brzu intervenciju uz povoljne cene."
    },
    coverage: {
      kicker: "Pokrivenost",
      title: "Ceo Beograd, poseban fokus na jug i zapad",
      body: "Naša šlep služba pokriva čitav Beograd, a najbrži smo u južnim i zapadnim delovima grada. Bez obzira gde se nalazite, stižemo brzo i efikasno.",
      areas: AREAS,
      more: "…i svuda drugde u Beogradu i Srbiji"
    },
    fleet: {
      kicker: "Vozni park",
      title: "Moderna flota, iskusan tim",
      body: "Šlepadžija je vaša pouzdana vučna služba i transport u Beogradu. Sa iskusnim timom i modernom flotom vozila garantujemo bezbednost i udobnost na svakom kilometru."
    },
    about: {
      kicker: "O nama",
      title: "Vaš put, naš pogled. Zajedno stižemo dalje.",
      body: "U Šlep službi verujemo da pomoć na putu treba da bude brza i pouzdana. Naš posvećeni tim je tu da vam pruži efikasnu i profesionalnu uslugu, bilo da je u pitanju šlepanje vozila ili pomoć u hitnim situacijama. Staramo se da vaša bezbednost i spokoj budu na prvom mestu, dok vam omogućavamo da se što pre vratite na put.",
      signature: "Šlepadžija — vaše putovanje, naša briga."
    },
    faq: {
      kicker: "Česta pitanja",
      title: "Pitanja koja najčešće dobijamo",
      items: [
        { q: "Koliko brzo dolazite?", a: "U Beogradu obično za 20–30 minuta od poziva, u zavisnosti od lokacije i saobraćaja." },
        { q: "Radite li noću, nedeljom i praznicima?", a: "Da. Dežurni smo 00–24, svakog dana u godini." },
        { q: "Koliko košta šlepanje?", a: "Od 4.500 RSD. Cenu vam kažemo odmah pri pozivu, na osnovu lokacije i vrste vozila — bez skrivenih troškova." },
        { q: "Šlepate li vozilo bez tablica ili havarisano vozilo?", a: "Da. Šlepamo i vozila bez tablica, havarisana vozila i vozila sa automatskim menjačem." },
        { q: "Možete li dovući vozilo iz inostranstva?", a: "Da, organizujemo dovoz vozila iz Evrope do vaše adrese ili servisa." }
      ]
    },
    gallery: {
      kicker: "Galerija",
      title: "Sa terena, iz prve ruke",
      body: "Svaka fotografija je naš posao — od gradskih ulica do prilaza kuće.",
      cta: "Vidi sve"
    },
    reviews: {
      kicker: "Recenzije",
      title: "Šta kažu klijenti",
      note: "Ocene sa Google-a",
      items: [
        { name: "Marko J.", meta: "Google recenzija", text: "Pozvao sam u dva ujutru, stigli za dvadesetak minuta. Brzo, korektno i povoljno — svaka preporuka." },
        { name: "Ivana P.", meta: "Google recenzija", text: "Havarisan auto posle udesa, momci sve odradili profesionalno i pažljivo. Cena tačno kako su rekli, bez iznenađenja." },
        { name: "Nenad S.", meta: "Google recenzija", text: "Ljubazni i brzi, izvukli su mi kombi sa nepristupačnog terena bez problema. Zvaću ih opet." }
      ]
    },
    contact: {
      kicker: "Kontakt",
      title: "Zovite. Odmah krećemo.",
      body: "Najbrži način je telefon — javljamo se u svako doba. Ako vam je lakše, pišite na Viber ili WhatsApp.",
      call: "Pozovi " + PHONE,
      hours: "Radno vreme: 00–24, svaki dan",
      company: "Kompanija"
    },
    footer: { rights: "Sva prava zadržana.", made: "Redizajn sajta" },
    langNote: "Jezik"
  };

  var en = {
    code: "en", label: "ENG",
    nav: { services: "Services", coverage: "Coverage", fleet: "Fleet", about: "About", faq: "FAQ", contact: "Contact" },
    availability: "Available 24 hours, 365 days",
    hero: {
      kicker: "Towing service · Belgrade · 00–24",
      h1a: "Towing service",
      h1b: "Belgrade 24/7",
      sub: "Broken down, crashed, won't start? One call and our truck is on the way. We arrive in 20–30 minutes, any hour of the day or night.",
      price: "From 4,500 RSD",
      call: "Call now",
      secondary: "See services",
      note: "No hidden costs — you know the price before we arrive."
    },
    badges: ["Arrival in 20–30 min", "From 4,500 RSD", "Viber & WhatsApp", "Belgrade & all Serbia"],
    stats: [
      { v: "10", l: "years of experience" },
      { v: "10", l: "expert staff" },
      { v: "25,000", l: "happy clients" },
      { v: "25,000", l: "jobs completed" }
    ],
    services: {
      kicker: "Services",
      title: "We tow practically anything on wheels",
      intro: "From a city car to a construction machine. If it won't move on its own — we move it.",
      items: [
        { n: "01", name: "Car towing", desc: "Passenger vehicles of every make, including automatic transmissions and cars without plates." },
        { n: "02", name: "Vans & trucks", desc: "Delivery and freight vehicles, van transport and cargo hauling." },
        { n: "03", name: "Motorcycles & scooters", desc: "Two- and four-wheelers, secured so nothing is scratched." },
        { n: "04", name: "Roadside assistance", desc: "Flat battery, punctured tyre, keys locked inside — often solved on the spot, no towing needed." },
        { n: "05", name: "Crashed vehicles", desc: "Recovery and transport after an accident, safely and without further damage." },
        { n: "06", name: "Machines & boats", desc: "Small and large construction machines, forklifts, boats and trailered craft." },
        { n: "07", name: "Transport from abroad", desc: "We bring a purchased or broken-down vehicle from Europe to your address or garage." }
      ],
      chips: ["Cars","Vans","Motorcycles","Scooters","Boats","Quads","Construction machines","Trucks","Vehicles without plates","Crashed vehicles","Automatic gearbox","Transport to a garage","Vehicles from abroad","Passenger transport","Goods transport"]
    },
    always: {
      kicker: "00–24",
      title: "We are available 24/7",
      body: "Whatever the hour, our towing service in Belgrade is at your disposal. Whether you need a broken-down vehicle moved, roadside assistance or urgent transport — you can count on us at any time.",
      point: "We arrive in 20–30 minutes and guarantee a fast response at a fair price."
    },
    coverage: {
      kicker: "Coverage",
      title: "All of Belgrade, fastest in the south and west",
      body: "Our towing service covers the whole of Belgrade, and we are quickest in the southern and western parts of the city. Wherever you are, we get there fast.",
      areas: AREAS,
      more: "…and everywhere else in Belgrade and Serbia"
    },
    fleet: {
      kicker: "Fleet",
      title: "A modern fleet and an experienced crew",
      body: "Šlepadžija is your reliable towing and transport service in Belgrade. With an experienced team and a modern fleet we guarantee safety and comfort on every kilometre."
    },
    about: {
      kicker: "About us",
      title: "Your road, our watch. Together we get further.",
      body: "We believe roadside help should be fast and dependable. Our dedicated team is here to give you efficient, professional service — whether that means towing a vehicle or helping in an emergency. Your safety and peace of mind come first, so you can get back on the road as soon as possible.",
      signature: "Šlepadžija — your journey, our care."
    },
    faq: {
      kicker: "FAQ",
      title: "The questions we get most",
      items: [
        { q: "How fast do you arrive?", a: "In Belgrade usually within 20–30 minutes of your call, depending on location and traffic." },
        { q: "Do you work nights, Sundays and holidays?", a: "Yes. We are on duty 00–24, every day of the year." },
        { q: "How much does towing cost?", a: "From 4,500 RSD. We quote you on the call, based on location and vehicle type — no hidden costs." },
        { q: "Will you tow a car without plates or a crashed vehicle?", a: "Yes. We tow vehicles without plates, crashed vehicles and cars with automatic gearboxes." },
        { q: "Can you bring a vehicle from abroad?", a: "Yes, we arrange transport from Europe to your address or garage." }
      ]
    },
    gallery: {
      kicker: "Gallery",
      title: "Straight from the job",
      body: "Every photograph is our own work — from city streets to a driveway.",
      cta: "See all"
    },
    reviews: {
      kicker: "Reviews",
      title: "What clients say",
      note: "Ratings from Google",
      items: [
        { name: "Marko J.", meta: "Google review", text: "Called at two in the morning and they arrived in about twenty minutes. Fast, fair and affordable — highly recommend." },
        { name: "Ivana P.", meta: "Google review", text: "Car wrecked after an accident; the crew handled everything professionally and carefully. The price was exactly as quoted, no surprises." },
        { name: "Nenad S.", meta: "Google review", text: "Friendly and quick, pulled my van out of a tight spot with no trouble. Will call them again." }
      ]
    },
    contact: {
      kicker: "Contact",
      title: "Call us. We set off immediately.",
      body: "The fastest way is the phone — we answer at any hour. If it's easier, message us on Viber or WhatsApp.",
      call: "Call " + PHONE,
      hours: "Open 00–24, every day",
      company: "Company"
    },
    footer: { rights: "All rights reserved.", made: "Website redesign" },
    langNote: "Language"
  };

  var bg = {
    code: "bg", label: "BG",
    nav: { services: "Услуги", coverage: "Покритие", fleet: "Автопарк", about: "За нас", faq: "Въпроси", contact: "Контакт" },
    availability: "На разположение 24 часа, 365 дни",
    hero: {
      kicker: "Пътна помощ · Белград · 00–24",
      h1a: "Пътна помощ",
      h1b: "Белград 24/7",
      sub: "Аварирало, ударено или не запалва? Едно обаждане и нашият автовоз е на път. Пристигаме за 20–30 минути, по всяко време на денонощието.",
      price: "Цена от 4 500 RSD",
      call: "Обадете се сега",
      secondary: "Вижте услугите",
      note: "Без скрити разходи — знаете цената преди да дойдем."
    },
    badges: ["Пристигане 20–30 мин", "От 4 500 RSD", "Viber и WhatsApp", "Белград и цяла Сърбия"],
    stats: [
      { v: "10", l: "години опит" },
      { v: "10", l: "експерти в екипа" },
      { v: "25 000", l: "доволни клиенти" },
      { v: "25 000", l: "успешни курса" }
    ],
    services: {
      kicker: "Услуги",
      title: "Транспортираме практически всичко на колела",
      intro: "От градски автомобил до строителна машина. Ако не се движи само — ние го местим.",
      items: [
        { n: "01", name: "Теглене на автомобили", desc: "Леки автомобили от всички марки, включително с автоматична скоростна кутия и без регистрационни номера." },
        { n: "02", name: "Ванове и камиони", desc: "Товарни и доставни автомобили, транспорт на стоки." },
        { n: "03", name: "Мотори и скутери", desc: "Двуколесни и четириколесни, закрепени без следи по машината." },
        { n: "04", name: "Пътна помощ", desc: "Акумулатор, спукана гума, заключени ключове в колата — често решаваме на място, без теглене." },
        { n: "05", name: "Аварирали автомобили", desc: "Изваждане и транспорт след пътен инцидент, безопасно и без допълнителни щети." },
        { n: "06", name: "Машини и лодки", desc: "Малки и големи строителни машини, мотокари, лодки и плавателни съдове на ремарке." },
        { n: "07", name: "Транспорт от чужбина", desc: "Докарваме купено или аварирало превозно средство от Европа до вашия адрес или сервиз." }
      ],
      chips: ["Автомобили","Ванове","Мотори","Скутери","Лодки","ATV","Строителни машини","Камиони","Без номера","Аварирали","Автоматик","Транспорт до сервиз","От чужбина","Превоз на пътници","Превоз на вещи"]
    },
    always: {
      kicker: "00–24",
      title: "На разположение сме 24/7",
      body: "По всяко време на денонощието нашата пътна помощ в Белград е на ваше разположение. Независимо дали ви трябва транспорт на аварирал автомобил, помощ на пътя или спешен превоз — можете да разчитате на нас.",
      point: "Пристигаме за 20–30 минути и гарантираме бърза намеса на изгодна цена."
    },
    coverage: {
      kicker: "Покритие",
      title: "Целият Белград, най-бързо на юг и запад",
      body: "Нашата служба покрива целия Белград, а сме най-бързи в южните и западните части на града. Където и да сте, стигаме бързо и ефикасно.",
      areas: AREAS,
      more: "…и навсякъде другаде в Белград и Сърбия"
    },
    fleet: {
      kicker: "Автопарк",
      title: "Модерен автопарк, опитен екип",
      body: "Šlepadžija е вашата надеждна служба за теглене и транспорт в Белград. С опитен екип и модерен автопарк гарантираме безопасност и спокойствие на всеки километър."
    },
    about: {
      kicker: "За нас",
      title: "Вашият път, нашият поглед. Заедно стигаме по-далеч.",
      body: "Вярваме, че помощта на пътя трябва да е бърза и надеждна. Нашият екип е тук, за да ви даде ефикасна и професионална услуга — независимо дали става дума за теглене или помощ при спешен случай. Вашата безопасност и спокойствие са на първо място, за да се върнете на пътя възможно най-скоро.",
      signature: "Šlepadžija — вашето пътуване, нашата грижа."
    },
    faq: {
      kicker: "Чести въпроси",
      title: "Въпросите, които получаваме най-често",
      items: [
        { q: "Колко бързо пристигате?", a: "В Белград обикновено до 20–30 минути след обаждането, според локацията и трафика." },
        { q: "Работите ли нощем, в неделя и на празници?", a: "Да. Дежурни сме 00–24, всеки ден от годината." },
        { q: "Колко струва тегленето?", a: "От 4 500 RSD. Казваме цената още при обаждането, според локация и вид на превозното средство — без скрити разходи." },
        { q: "Теглите ли автомобил без номера или аварирал?", a: "Да. Теглим и автомобили без регистрационни номера, аварирали и с автоматична скоростна кутия." },
        { q: "Можете ли да докарате автомобил от чужбина?", a: "Да, организираме транспорт от Европа до вашия адрес или сервиз." }
      ]
    },
    gallery: {
      kicker: "Галерия",
      title: "Директно от работата",
      body: "Всяка снимка е наша работа — от градските улици до двора на къщата.",
      cta: "Виж всички"
    },
    reviews: {
      kicker: "Отзиви",
      title: "Какво казват клиентите",
      note: "Оценки от Google",
      items: [
        { name: "Марко Й.", meta: "Google отзив", text: "Обадих се в два през нощта и дойдоха за около двадесет минути. Бързо, коректно и изгодно — горещо препоръчвам." },
        { name: "Ивана П.", meta: "Google отзив", text: "Колата смачкана след катастрофа; момчетата свършиха всичко професионално и внимателно. Цената точно както казаха, без изненади." },
        { name: "Ненад С.", meta: "Google отзив", text: "Любезни и бързи, извадиха вана ми от труднодостъпно място без проблем. Ще ги потърся пак." }
      ]
    },
    contact: {
      kicker: "Контакт",
      title: "Обадете се. Тръгваме веднага.",
      body: "Най-бързо е по телефона — отговаряме по всяко време. Ако предпочитате, пишете във Viber или WhatsApp.",
      call: "Обадете се " + PHONE,
      hours: "Работно време: 00–24, всеки ден",
      company: "Фирма"
    },
    footer: { rights: "Всички права запазени.", made: "Редизайн на сайта" },
    langNote: "Език"
  };

  var tr = {
    code: "tr", label: "TR",
    nav: { services: "Hizmetler", coverage: "Hizmet alanı", fleet: "Araç filosu", about: "Hakkımızda", faq: "Sorular", contact: "İletişim" },
    availability: "24 saat, 365 gün hizmetinizde",
    hero: {
      kicker: "Çekici servisi · Belgrad · 00–24",
      h1a: "Çekici servisi",
      h1b: "Belgrad 24/7",
      sub: "Arıza, kaza ya da çalışmayan bir araç mı var? Bir telefon yeter, çekicimiz yola çıkar. Gecenin her saatinde 20–30 dakikada yanınızdayız.",
      price: "4.500 RSD'den başlayan fiyatlar",
      call: "Hemen ara",
      secondary: "Hizmetleri gör",
      note: "Gizli ücret yok — fiyatı gelmeden önce öğrenirsiniz."
    },
    badges: ["20–30 dakikada varış", "4.500 RSD'den", "Viber ve WhatsApp", "Belgrad ve tüm Sırbistan"],
    stats: [
      { v: "10", l: "yıllık deneyim" },
      { v: "10", l: "uzman çalışan" },
      { v: "25.000", l: "memnun müşteri" },
      { v: "25.000", l: "tamamlanan iş" }
    ],
    services: {
      kicker: "Hizmetler",
      title: "Tekerleği olan hemen her şeyi çekiyoruz",
      intro: "Şehir otomobilinden iş makinesine kadar. Kendi başına hareket etmiyorsa — biz taşırız.",
      items: [
        { n: "01", name: "Otomobil çekme", desc: "Her marka binek araç; otomatik şanzımanlı ve plakasız araçlar dahil." },
        { n: "02", name: "Panelvan ve kamyon", desc: "Ticari ve yük araçları, panelvan taşıma ve yük nakliyesi." },
        { n: "03", name: "Motosiklet ve scooter", desc: "İki ve dört tekerlekliler, ize izin vermeyen sabitleme ile." },
        { n: "04", name: "Yol yardımı", desc: "Akü, patlak lastik, araçta kalan anahtar — çoğu zaman yerinde çözüyoruz, çekmeye gerek kalmadan." },
        { n: "05", name: "Kazalı araçlar", desc: "Kaza sonrası kurtarma ve nakliye; güvenli ve ek hasar vermeden." },
        { n: "06", name: "İş makinesi ve tekne", desc: "Küçük ve büyük iş makineleri, forkliftler, tekneler ve römorklu deniz araçları." },
        { n: "07", name: "Yurt dışından nakliye", desc: "Satın alınmış veya arızalı aracı Avrupa'dan adresinize ya da servise getiriyoruz." }
      ],
      chips: ["Otomobil","Panelvan","Motosiklet","Scooter","Tekne","ATV","İş makineleri","Kamyon","Plakasız araç","Kazalı araç","Otomatik şanzıman","Servise nakil","Yurt dışından","Yolcu taşıma","Eşya taşıma"]
    },
    always: {
      kicker: "00–24",
      title: "24/7 hizmetinizdeyiz",
      body: "Gündüz ya da gece, Belgrad'daki çekici servisimiz emrinizde. Arızalı araç nakli, yol yardımı veya acil taşıma — her saatte bize güvenebilirsiniz.",
      point: "20–30 dakikada geliyor, uygun fiyatla hızlı müdahale garanti ediyoruz."
    },
    coverage: {
      kicker: "Hizmet alanı",
      title: "Belgrad'ın tamamı, en hızlı güney ve batı",
      body: "Servisimiz Belgrad'ın tamamını kapsar; şehrin güney ve batı bölgelerinde en hızlıyız. Nerede olursanız olun hızlı ve verimli ulaşırız.",
      areas: AREAS,
      more: "…ve Belgrad ile Sırbistan'ın her yeri"
    },
    fleet: {
      kicker: "Araç filosu",
      title: "Modern filo, deneyimli ekip",
      body: "Šlepadžija, Belgrad'da güvenilir çekici ve nakliye servisinizdir. Deneyimli ekip ve modern filo ile her kilometrede güvenlik ve konfor garanti ederiz."
    },
    about: {
      kicker: "Hakkımızda",
      title: "Sizin yolunuz, bizim gözümüz. Birlikte daha uzağa.",
      body: "Yol yardımının hızlı ve güvenilir olması gerektiğine inanıyoruz. Ekibimiz, araç çekme ya da acil durum yardımı olsun, verimli ve profesyonel hizmet için burada. Güvenliğiniz ve huzurunuz önce gelir; bir an önce yola dönmeniz için çalışırız.",
      signature: "Šlepadžija — yolculuğunuz, bizim işimiz."
    },
    faq: {
      kicker: "Sık sorulan sorular",
      title: "En çok aldığımız sorular",
      items: [
        { q: "Ne kadar hızlı geliyorsunuz?", a: "Belgrad'da genellikle aramanızdan 20–30 dakika sonra; konuma ve trafiğe göre değişir." },
        { q: "Geceleri, pazar ve tatillerde çalışıyor musunuz?", a: "Evet. Yılın her günü 00–24 nöbetteyiz." },
        { q: "Çekme ücreti ne kadar?", a: "4.500 RSD'den başlar. Fiyatı telefonda, konuma ve araç tipine göre söylüyoruz — gizli ücret yok." },
        { q: "Plakasız veya kazalı aracı çekiyor musunuz?", a: "Evet. Plakasız, kazalı ve otomatik şanzımanlı araçları da çekiyoruz." },
        { q: "Yurt dışından araç getirebilir misiniz?", a: "Evet, Avrupa'dan adresinize ya da servise nakliye organize ediyoruz." }
      ]
    },
    gallery: {
      kicker: "Galeri",
      title: "Doğrudan sahadan",
      body: "Her fotoğraf bizim işimiz — şehir sokaklarından ev girişine kadar.",
      cta: "Tümünü gör"
    },
    reviews: {
      kicker: "Yorumlar",
      title: "Müşteriler ne diyor",
      note: "Google puanları",
      items: [
        { name: "Marko J.", meta: "Google yorumu", text: "Gece ikide aradım, yaklaşık yirmi dakikada geldiler. Hızlı, dürüst ve uygun — kesinlikle tavsiye ederim." },
        { name: "Ivana P.", meta: "Google yorumu", text: "Kazadan sonra araç hurdaya döndü; ekip her şeyi profesyonelce ve özenle halletti. Fiyat tam söyledikleri gibiydi, sürpriz yok." },
        { name: "Nenad S.", meta: "Google yorumu", text: "Nazik ve hızlılar, minibüsümü zor bir yerden sorunsuz çıkardılar. Yine arayacağım." }
      ]
    },
    contact: {
      kicker: "İletişim",
      title: "Arayın. Hemen yola çıkıyoruz.",
      body: "En hızlısı telefon — her saatte cevap veriyoruz. Dilerseniz Viber veya WhatsApp'tan yazın.",
      call: "Ara " + PHONE,
      hours: "Çalışma saatleri: 00–24, her gün",
      company: "Şirket"
    },
    footer: { rights: "Tüm hakları saklıdır.", made: "Web sitesi yeniden tasarımı" },
    langNote: "Dil"
  };

  window.SD = {
    phone: PHONE,
    phoneRaw: PHONE_RAW,
    tel: "tel:" + PHONE_RAW,
    viber: "viber://chat?number=%2B38163444094",
    whatsapp: "https://wa.me/+38163444094",
    langs: [sr, en, bg, tr],
    byCode: { sr: sr, en: en, bg: bg, tr: tr }
  };
  window.dispatchEvent(new Event("sd-content"));
})();
