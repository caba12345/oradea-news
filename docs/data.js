// Generat/actualizat automat de routine-ul „Radar Finanțări Oradea".
// Schema item: {date, sev: "rosu|portocaliu|galben|verde", cat: "sun|finantari|oradea|alte",
//               title, summary (max ~15 cuvinte, cifre concrete), why (max ~12 cuvinte),
//               url (DEEP LINK exact la articol/anunț — niciodată homepage), source, pub}
// Itemi noi se ADAUGĂ LA ÎNCEPUTUL listei. Dedup după url și subiect.
window.RADAR_ITEMS = [
  {
    "date": "2027-01-01", "sev": "portocaliu", "cat": "sun",
    "title": "UPDATE: Legea bugetului de stat pe 2027 promulgată pe 29 decembrie — confirmă ~1,26 mld. lei alocați pentru Start-Up Nation",
    "summary": "Promulgare 29 dec 2026, după respingerea sesizării AUR la CCR; suma din proiect rămâne neschimbată, fără ediție nouă anunțată.",
    "why": "Finanțarea grantului tău de 250.000 lei e acum garantată prin lege, nu doar propusă.",
    "url": "https://www.economica.net/presedintele-nicusor-dan-a-promulgat-legea-bugetului-de-stat-pe-2027_1009166.html", "source": "economica.net · Forbes România · Agerpres", "pub": "2026-12-29"
  },
  {
    "date": "2026-12-30", "sev": "rosu", "cat": "sun",
    "title": "UPDATE: ULTIMA ZI — înscrierea la cursul SUN Sesiunea 2 se închide AZI, 30 decembrie, ora 20:00",
    "summary": "Azi e termenul final 30 dec 2026, 20:00, doar categoriile cu locuri rămase; cererea semnată trebuie încărcată.",
    "why": "Dacă nu te-ai înscris la curs, trebuie făcut AZI — nu mai există altă fereastră.",
    "url": "https://financiarul.ro/fonduri-europene/inscrierile-la-cursurile-start-up-nation-au-fost-prelungite-pana-pe-30-decembrie-doar-in-categoriile-cu-locuri/", "source": "financiarul.ro · MEDAT · StartupCafe", "pub": "2026-12-01"
  },
  {
    "date": "2026-12-11", "sev": "verde", "cat": "finantari",
    "title": "PR Nord-Vest prelungește apelul 132.A.2 (investiții IMM în parcuri de specializare inteligentă) până pe 31 mai 2027",
    "summary": "Instrucțiunea 86/27.11.2026; termen nou 31 mai 2027 (fost 31 dec 2026); buget 49,5 mil. EUR regional.",
    "why": "Necesită locație în parc + CAEN RIS3; prag/eligibilitate neclare pentru un newco solo.",
    "url": "https://oportunitati-ue.gov.ro/pr-nord-vest-publica-instructiunea-86-27-11-2026-privind-prelungirea-perioadei-de-depunere-a-cererilor-de-finantare-pentru-apelul-de-proiecte-prnv-2024-132-a-2-1-sprijinirea-dezvoltarii-unor/", "source": "oportunitati-ue.gov.ro · PR Nord-Vest", "pub": "2026-11-27"
  },
  {
    "date": "2026-12-14", "sev": "galben", "cat": "finantari",
    "title": "UPDATE: Nucleo Ventures precizează cifrele granturilor catalitice — ~20 granturi a 50.000-150.000 EUR, cuplate obligatoriu cu investiție",
    "summary": "1,76 mil. EUR din fonduri publice, ~20 granturi de 50.000-150.000 EUR; mereu alături de investiție de capital, nu grant simplu.",
    "why": "Confirmă: neaccesibil fără accelerator/parcurs de investiție — nu un apel deschis direct.",
    "url": "https://startupcafe.ro/intre-50000-150000-euro-startup-uri-tech-nucleo-ventures-1-76-milioane-euro-granturi-catalitice-111552", "source": "StartupCafe · economica.net · Nucleo Ventures", "pub": "2026-12-10"
  },
  {
    "date": "2026-12-04", "sev": "rosu", "cat": "sun",
    "title": "UPDATE: Înscrierea la cursul SUN Sesiunea 2 NU s-a închis — prelungită până pe 30 decembrie 2026, ora 20:00, cu locuri la categoria ta",
    "summary": "Termen nou 30 dec 20:00; 6.150 locuri libere (27 nov) la tineri din regiuni mai puțin dezvoltate, non-romi.",
    "why": "Te mai poți înscrie la curs acum — pas obligatoriu înainte de cererea de 250.000 lei.",
    "url": "https://economie.gov.ro/start-up-nation-inscrierile-la-cursurile-gratuite-de-formare-antreprenoriala-continua-pana-la-finalul-anului-peste-8-600-de-aplicanti-inscrisi-cu-succes/", "source": "economie.gov.ro · MEDAT", "pub": "2026-11-27"
  },
  {
    "date": "2026-11-27", "sev": "rosu", "cat": "sun",
    "title": "UPDATE: ULTIMA ZI — înscrierea la cursul SUN Sesiunea 2 se închide azi, 27 noiembrie, ora 20:00",
    "summary": "Nicio prelungire nouă găsită; termenul rămâne azi, ora 20:00, pe minimis.imm.gov.ro.",
    "why": "Dacă nu te-ai înscris la curs, e ultima fereastră azi.",
    "url": "https://economie.gov.ro/termenul-de-inscriere-in-programul-start-up-nation-a-fost-prelungit/", "source": "economie.gov.ro · MEDAT", "pub": "2026-11-05"
  },
  {
    "date": "2026-11-25", "sev": "verde", "cat": "oradea",
    "title": "FIORA5 (Oradea, procesoare RISC-V pentru edge/AI) strânge finanțare printr-o campanie pe Growceanu",
    "summary": "Companie tech din Oradea; rundă seed 500.000-1.000.000 EUR, deja 150.000 EUR de la Vest Ventures.",
    "why": "Context ecosistem local — nu e sursă de finanțare pentru Paul.",
    "url": "https://financiarul.ro/investitii/fiora5-a-primit-150-000-de-euro-pentru-designuri-de-procesoare-intr/", "source": "financiarul.ro", "pub": "2026-11-24"
  },
  {
    "date": "2026-11-06", "sev": "rosu", "cat": "sun",
    "title": "MEDAT prelungește cu 3 săptămâni înscrierea la cursul SUN Sesiunea 2 — termen nou 27 noiembrie, ora 20:00",
    "summary": "Înscriere curs prelungită până pe 27 nov, ora 20:00; peste 11.400 locuri libere din 17.600 (4 nov).",
    "why": "Mai ai timp sigur — dacă nu te-ai înscris la curs, fă-o acum.",
    "url": "https://economie.gov.ro/termenul-de-inscriere-in-programul-start-up-nation-a-fost-prelungit/", "source": "economie.gov.ro · MEDAT", "pub": "2026-11-05"
  },
  {
    "date": "2026-10-09", "sev": "rosu", "cat": "sun",
    "title": "UPDATE: După 24h, doar 14% din cele 17.600 de locuri la cursul SUN Sesiunea 2 ocupate (2.467 aplicanți)",
    "summary": "La 24h de la deschidere (7 oct, 12:09): 2.467 aplicanți, 14% din locuri, 15.133 rămase.",
    "why": "Ritm lejer — încă mult timp să te înscrii la curs, nu amâna complet.",
    "url": "https://startupcafe.ro/startup-nation-2026-blocaj-temporar-pe-platforma-oficiala-la-debutul-sesiunii-de-inscrieri-la-cursurile-de-antreprenoriat-pentru-tinerii-care-vor-sa-se-faca-patroni-cu-ajutor-de-250-000-lei-107950", "source": "StartupCafe · MEDAT", "pub": "2026-10-07"
  },
  {
    "date": "2026-10-05", "sev": "portocaliu", "cat": "sun",
    "title": "MEDAT a publicat lista oficială a celor 113 furnizori de curs acreditați pentru Sesiunea 2 SUN",
    "summary": "Lista cu 113 furnizori (nume, locații, format curs) disponibilă pe minimis.imm.gov.ro înainte de 6 oct.",
    "why": "Alege furnizorul din timp, înainte să te înscrii mâine la ora 10:00.",
    "url": "https://economie.gov.ro/start-up-nation-medat-publica-lista-furnizorilor-de-formare-profesionala/", "source": "economie.gov.ro · MEDAT", "pub": "2026-10-03"
  },
  {
    "date": "2026-09-25", "sev": "verde", "cat": "finantari",
    "title": "TechUp România: schemă de stat de 1 mld. EUR pentru tehnologii avansate (HG 643/2026) — prag minim 5 mil. lei",
    "summary": "Proiect eligibil 5-50 mil. lei costuri, min. 2 mil. cercetare + 3 mil. producție, cofinanțare 25%.",
    "why": "Neeligibil acum — scară de firmă mare, mult peste un startup solo.",
    "url": "https://startupcafe.ro/programul-techup-romania-cu-ajutoare-de-1-miliard-eur-pentru-firmele-de-tehnologie-publicat-in-monitorul-oficial-descarca-hg-643-2026-cu-lista-domeniilor-eligibile-finantarea-maxima-pe-judete-si-c-105604", "source": "StartupCafe · HG 643/2026", "pub": "2026-08-24"
  },
  {
    "date": "2026-09-23", "sev": "galben", "cat": "sun",
    "title": "Taină (Min. Economiei): sesiunea 2 SUN „foarte probabil chiar în zilele următoare” pe site-ul ministerului",
    "summary": "22 sept: director general anunță lansare „în zilele următoare”, tot fără dată exactă; ~3.000 contracte sesiunea 1 semnate săptămâna asta.",
    "why": "Cel mai strâns termen anunțat până acum — verifică zilnic economie.gov.ro.",
    "url": "https://agerpres.ro/economic/2026/09/22/taina-ministerul-economiei-aproximativ-3-000-de-contracte-start-up-nation-vor-fi-lansate-in-aceasta---1595794", "source": "AGERPRES · declarație Camelia Taină", "pub": "2026-09-22"
  },
  {
    "date": "2026-09-18", "sev": "verde", "cat": "alte",
    "title": "Rubik Hub deschide Acceleratorul MVP cu Nucleo Ventures — investiție posibilă de 150.000 EUR, termen 30 sept",
    "summary": "Cere MVP funcțional + minim 2 co-fondatori cu tracțiune; program gratuit, deadline 30 septembrie 2026.",
    "why": "Neeligibil acum — nu ai MVP funcțional nici co-fondator, doar idee.",
    "url": "https://startupcafe.ro/inscrieri-2026-fondatori-startup-uri-prototipuri-functionale-romania-italia-accelerator-106875", "source": "StartupCafe · Rubik Hub / Nucleo Ventures", "pub": "2026-09-16"
  },
  {
    "date": "2026-09-16", "sev": "galben", "cat": "sun",
    "title": "Darău confirmă amploarea Sesiunii 2 SUN: ~10.000 locuri curs, ~2.000 granturi de 250.000 lei — tot fără dată",
    "summary": "Anunțat 14 sept la conferință de presă: ~10.000 locuri curs, ~2.000 granturi a 250.000 lei.",
    "why": "Confirmă scara reală a sesiunii, dar tot nu știi când te poți înscrie.",
    "url": "https://startupcafe.ro/startup-nation-2026-vom-lansa-si-a-doua-sesiune-in-toamna-aceasta-ministrul-economiei-106760", "source": "StartupCafe · declarație ministru Darău", "pub": "2026-09-14"
  },
  {
    "date": "2026-09-11", "sev": "galben", "cat": "finantari",
    "title": "Regio Nord-Vest deschide apelul 961 STEP (tehnologii strategice) — depunere până 12 oct 2026",
    "summary": "Buget 20,95 mil. EUR; grant 200.000–1.500.000 EUR/proiect; firma se poate înființa până la prima plată.",
    "why": "Prag minim 200.000 EUR, personal R&D propriu — greu accesibil fără capital.",
    "url": "https://regionordvest.ro/en/apelul-de-proiecte-dedicat-investitiilor-in-tehnologii-strategice-step-este-deschis-de-la-ora-1000/", "source": "regionordvest.ro · ADR Nord-Vest (Ghid 961)", "pub": "2026-08-28"
  },
  {
    "date": "2026-09-09", "sev": "portocaliu", "cat": "oradea",
    "title": "ADLO lansează Apelul de selecție nr. 8 pentru incubatorul CRESC Oradea Mare — termen 4 oct 2026",
    "summary": "Preincubare cu idee de afacere; depunere până 4 oct ora 23:00, rezultate 6 oct, interviuri 9 oct.",
    "why": "Aplici doar cu idee, fără firmă — verifică dacă CAEN tău e pe lista industrii creative.",
    "url": "https://crescoradea.ro/depunere-a-candidaturilor/", "source": "crescoradea.ro · ADLO", "pub": "2026-09-07"
  },
  {
    "date": "2026-08-21", "sev": "galben", "cat": "finantari",
    "title": "Apel Regio NV 112/2 „întreprinderi nou-înființate inovatoare” — estimat pentru toamna 2026",
    "summary": "Calendar MIPE estimează depunere aug-sept 2026; fără lansare oficială confirmată de ADR NV.",
    "why": "Cere 1 an istoric financiar — aplicabil abia după înființarea firmei.",
    "url": "https://www.fonduri-structurale.ro/stiri/39408/aproape-300-de-apeluri-ar-urma-sa-se-lanseze-in-2026-afla-cate-dintre-acestea-sunt-dedicate-imm-urilor", "source": "Fonduri-structurale.ro · calendar MIPE 2026", "pub": "2026-08"
  },
  {
    "date": "2026-08-21", "sev": "verde", "cat": "finantari",
    "title": "UPDATE: SME Eco-Tech elimină pragul de 2 mil. lei CA pentru microîntreprinderi (Ordin 1241/2026)",
    "summary": "13 aug: eliminat pragul de 2 mil. lei CA; termen depunere extins la 24 sept.",
    "why": "Tot neeligibil — cere firmă înființată până la 31 dec 2021.",
    "url": "https://startupcafe.ro/noua-concesie-la-sme-eco-tech-s-a-mai-eliminat-o-conditie-care-bloca-multe-firme-micro-la-fondurile-elvetiene-de-288-milioane-lei-105082", "source": "StartupCafe · Ordin MEDAT 1241/2026", "pub": "2026-08-13"
  },
  {
    "date": "2026-08-14", "sev": "verde", "cat": "finantari",
    "title": "Program nou: „Diaspora investește acasă” — 100 mil. EUR, doar pentru români reveniți din străinătate",
    "summary": "HG 601/2026 (12 aug): grant 200.000 EUR pentru diaspora, asociat cu 12 luni în străinătate.",
    "why": "Neeligibil — nu ești diasporă; arată doar apetit MEDAT pentru scheme noi.",
    "url": "https://startupcafe.ro/finantari-100-milioane-euro-romani-strainatate-firme-romania-descarca-hg-601-2026-reguli-program-diaspora-investeste-acasa-monitorul-oficial-105025", "source": "StartupCafe · HG 601/2026", "pub": "2026-08-12"
  },
  {
    "date": "2026-07-10", "sev": "galben", "cat": "sun",
    "title": "MEDAT a publicat listele Sesiunii 1: peste 5.800 locuri de finanțare, ierarhizate pe punctaj",
    "summary": "4 iulie: liste RUE cu firme înscrise — 2.561 locuri pt. 18-30 ani din regiuni mai puțin dezvoltate.",
    "why": "Semnal că Sesiunea 1 se încheie — Sesiunea 2 ar putea urma curând.",
    "url": "https://economie.gov.ro/medat-publica-listele-persoanelor-juridice-inscrise-la-finantare-in-cadrul-primei-sesiuni-a-editiei-a-iv-a-a-programului-start-up-nation-2/", "source": "economie.gov.ro · MEDAT", "pub": "2026-07-04"
  },
  {
    "date": "2026-07-10", "sev": "verde", "cat": "finantari",
    "title": "UPDATE: PR Nord-Vest 131.H — termen extins de la 10 la 15 iulie, tot doar preselectați",
    "summary": "Instrucțiunea 76/9 iulie 2026 prelungește depunerea până pe 15 iulie, exclusiv microîntreprinderi Crowd4SME.",
    "why": "Neeligibil — arată doar activitate constantă ADR Nord-Vest pe microîntreprinderi.",
    "url": "https://regionordvest.ro/instructiunea-76-09-07-2026-privind-actualizarea-ghidului-solicitantului-131-h-sprijin-pentru-microintreprinderile-selectate-prin-proiectul-crowd4sme-nw-in-cadrul-crowdfundmatch/", "source": "regionordvest.ro · ADR Nord-Vest", "pub": "2026-07-09"
  },
  {
    "date": "2026-07-07", "sev": "portocaliu", "cat": "oradea",
    "title": "Bright Labs a devenit „Startup Fortress” — program continuu, fără cohorte",
    "summary": "3 luni mentorat, cazare și coworking gratuite, grant până la 5.000 EUR, acces la investiții de 100–300k EUR.",
    "why": "Aplici oricând, doar cu ideea — fără firmă, fără să pierzi punctele de debut.",
    "url": "https://www.romania-insider.com/startup-fortress-oradea-oct-2025", "source": "Romania Insider · brightlabs.build", "pub": "2025-10"
  },
  {
    "date": "2026-07-07", "sev": "portocaliu", "cat": "finantari",
    "title": "Nucleo Ventures: fond de 34 mil. EUR pentru Nord-Vest, cu granturi pre-seed",
    "summary": "Lansat pe 23 iunie la Cluj; 1,7 mil. EUR granturi de validare pre-seed, fără cedare de acțiuni, prin rețeaua Make IT in Oradea.",
    "why": "Rută de validare a ideii IoT, complementară Start-Up Nation.",
    "url": "https://www.forbes.ro/fortech-ventures-devine-nucleo-ventures-si-lanseaza-un-fond-de-34-de-milioane-de-euro-pentru-regiunea-nord-vest-507982", "source": "Forbes.ro · ADR Nord-Vest", "pub": "2026-06-23"
  },
  {
    "date": "2026-07-07", "sev": "portocaliu", "cat": "sun",
    "title": "Ordinul MEDAT 922/2026: termen final 8 dec 2027 + Sesiunea 2 confirmată",
    "summary": "Implementarea proiectelor prelungită până la 8 decembrie 2027; ministerul confirmă pregătirea Sesiunii 2 de înscrieri la cursuri.",
    "why": "Programul continuă — Sesiunea 2 e drumul tău spre 250.000 lei.",
    "url": "https://startupcafe.ro/startup-nation-2026-modificat-procedura-accesare-granturi-imm-250000-lei-ordin-medat-922-monitorul-oficial-102394", "source": "StartupCafe · M.Of. 26 iun", "pub": "2026-06-26"
  },
  {
    "date": "2026-07-07", "sev": "galben", "cat": "sun",
    "title": "Sesiunea 2 Start-Up Nation: încă fără dată",
    "summary": "Din peste 16.000 de absolvenți de curs, doar ~5.500 de firme au cerut finanțare la >5.800 de locuri — restul se reportează.",
    "why": "Înscrierea la curs va fi primul-venit-primul-servit — ziua 1 contează.",
    "url": "https://startupcafe.ro/startup-nation-2026-ramas-locuri-libere-deschide-noua-sesiune-inscrieri-termen-29-mai-2026-absolventi-aplice-finantare-50000-eur-100085", "source": "StartupCafe", "pub": "2026-05-21"
  },
  {
    "date": "2026-07-07", "sev": "galben", "cat": "finantari",
    "title": "POCIDIF 2.1: granturi 200.000–3.000.000 EUR pentru produse AI/IoT — depunere până 30 sept",
    "summary": "Sesiune deschisă din 30 iunie în MySMIS; pentru IMM-uri cu CAEN ICT care dezvoltă produse AI, IoT, AR/VR, robotică.",
    "why": "Fix profilul tău IoT, dar prea mare pentru o firmă nouă — programul „anului 2”.",
    "url": "https://startupcafe.ro/granturi-imm-2026-200000-3-milioane-eur-proiecte-inteligenta-artificiala-roboti-tehnologii-varf-perioada-depunere-102814", "source": "StartupCafe · POCIDIF", "pub": "2026-06-30"
  },
  {
    "date": "2026-07-07", "sev": "galben", "cat": "finantari",
    "title": "PEO val 2: administratorii de grant se selectează până pe 31 iulie",
    "summary": "Apelurile PEO (antreprenoriat + întreprinderi sociale urban) sunt deschise pentru organizații; concursurile pentru persoane fizice urmează, probabil în 2027.",
    "why": "De aici vin viitoarele minimis-uri de 60–100k EUR în Nord-Vest.",
    "url": "https://mfe.gov.ro/consultare-publica-peo-ghidul-solicitantului-sprijin-pentru-infiintarea-de-intreprinderi-sociale-in-mediul-urban/", "source": "mfe.gov.ro", "pub": "2026-04-30"
  },
  {
    "date": "2026-07-07", "sev": "galben", "cat": "finantari",
    "title": "Innotech Student ediția 2 — anunțată, nedeschisă",
    "summary": "Granturi pentru firme înființate de studenți și masteranzi; la ediția 1: 40.000–100.000 EUR, în funcție de joburile create.",
    "why": "Ca masterand UBB ești exact grupul țintă — urmărește SAS UBB.",
    "url": "https://www.avocatnet.ro/articol_68975/", "source": "Avocatnet · MIPE", "pub": "2026-04-15"
  }
];
