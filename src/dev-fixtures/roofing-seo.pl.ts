// Landing page fixture: pozycjonowanie strony firmy dekarskiej (PL), group
// «roofing-seo». Stage 3 of the GSC marked-queries plan (06.12.2026): EN
// /roofing-seo had no PL version; marked PL phrases «pozycjonowanie firmy
// dekarskiej» and «strona internetowa dla firmy dekarskiej» (demand 0).
//
// Polish market version: searches by roofing material and price per m²
// («wymiana pokrycia dachowego cena za m2», blachodachówka, dachówka
// ceramiczna, papa), asbestos replacement («wymiana eternitu») with municipal
// co-financing — national asbestos removal programme with the 2032 horizon,
// stated only in that general form; storm damage («naprawa dachu po
// wichurze») with photo documentation for the insurer, no legal advice; flat
// roofs and halls as a B2B page; seasonality. No names of manufacturers or
// lead portals.
// Neighbours: /pl/pozycjonowanie-strony-firmy-budowlanej,
// /pl/pozycjonowanie-strony-firmy-budujacej-domy,
// /pl/pozycjonowanie-strony-firmy-fotowoltaicznej.
// Owner's rule: every SEO page covers AI search (GEO, AEO).
import { p, h2, h3, li, link, k } from "./pt";

export const roofingSeoPl = {
  lang: "pl",
  group: "roofing-seo",
  slug: "pozycjonowanie-strony-firmy-dekarskiej",
  title: "Pozycjonowanie strony firmy dekarskiej",
  heading: "Pozycjonowanie strony firmy dekarskiej: wymiana dachu, naprawy, eternit i dachy płaskie",
  excerpt:
    "Zajmuję się pozycjonowaniem stron firm dekarskich: podstrony wymiany i naprawy dachu, rodzajów pokryć, wymiany eternitu i dachów płaskich, naprawy po wichurze, wizytówka Google i widoczność w odpowiedziach AI — mierzone w zapytaniach o wycenę.",
  seo: {
    metaTitle: "Pozycjonowanie firmy dekarskiej — dachy, mapa i AI",
    metaDescription:
      "SEO dla dekarzy: wymiana pokrycia dachu, eternit z dofinansowaniem, naprawa po wichurze, dachy płaskie, wizytówka Google i odpowiedzi AI. Audyt od 1000 zł.",
  },
  stickyCta: true,
  heroLayout: "landing",
  heroChips: ["Firmy dekarskie i dekarze", "Audyt od 1000 zł", "Widoczność w ChatGPT i AI"],
  heroPhonePoints: ["Dekarz w pobliżu", "Wymiana pokrycia — cena za m²", "Wymiana eternitu", "Naprawa po wichurze"],
  offers: [
    { _key: "offer1", _type: "offer", name: "Audyt SEO firmy dekarskiej: strona, wizytówka Google, odpowiedzi AI", price: 1000, currency: "PLN", unit: "one-off" },
    { _key: "offer2", _type: "offer", name: "Jednorazowe prace: podstrony pokryć i usług, eternit, naprawy, dane strukturalne", price: 1000, maxPrice: 3000, currency: "PLN", unit: "one-off" },
    { _key: "offer3", _type: "offer", name: "Stałe pozycjonowanie strony firmy dekarskiej", price: 3500, currency: "PLN", unit: "month" },
  ],
  contentBlocks: [
    {
      _type: "offerListBlock",
      _key: k("b"),
      eyebrow: "Zakres prac",
      title: "Jakie prace obejmuje pozycjonowanie strony firmy dekarskiej?",
      answer: "Pozycjonowanie strony firmy dekarskiej obejmuje podstrony wymiany pokrycia z ceną za metr, rodzajów pokryć i dachów płaskich, wymiany eternitu z informacją o dofinansowaniu, napraw po wichurze, wizytówkę Google ze zdjęciami realizacji, plan na sezon i fakty dla ChatGPT. Audyt od 1000 zł, stałe pozycjonowanie od 3500 zł miesięcznie.",
      items: [
        { _key: k("o"), iconName: "layers", title: "Podstrony pokryć i usług dekarskich", text: "Blachodachówka, dachówka, papa, membrana" },
        { _key: k("o"), iconName: "credit-card", title: "Ceny za metr kwadratowy na stronie", text: "Porównanie, które robi każdy inwestor" },
        { _key: k("o"), iconName: "shield-check", title: "Wymiana eternitu z dofinansowaniem", text: "Fraza, której konkurencja często nie ma" },
        { _key: k("o"), iconName: "activity", title: "Naprawa dachu po wichurze", text: "Pilne zgłoszenia i zdjęcia dla ubezpieczyciela" },
        { _key: k("o"), iconName: "map-pin", title: "Wizytówka Google i realizacje", text: "Zdjęcia dachów z miejscowością" },
        { _key: k("o"), iconName: "sparkles", title: "Odpowiedzi ChatGPT i przeglądu AI", text: "Pokrycia, ceny i obszar do zacytowania" },
      ],
      prices: [
        { _key: k("r"), label: "Audyt SEO firmy dekarskiej", value: "od 1000 zł", note: "jednorazowo" },
        { _key: k("r"), label: "Stałe pozycjonowanie firmy dekarskiej", value: "od 3500 zł / mies.", note: "podstrony, mapa, sezon, AI", highlight: true },
      ],
    },
    {
      _type: "portfolioPickBlock",
      _key: k("b"),
      eyebrow: "Portfolio",
      title: "Portfolio SEO: firmy budowlane, remontowe i usługowe",
      subtitle:
        "Firma remontowo-inwestycyjna, warsztaty pozycjonowane na mapie, przebudowa strony biura architektonicznego i wielojęzyczna strona agencji — ta sama praca, której potrzebuje firma dekarska: podstrony usług, zdjęcia realizacji i zapytania o wycenę.",
      // EN slugs; the Polish case is found through translation.metadata
      picks: [
        "renovation-and-investment-website-with-premium-design",
        "auto-repair-seo-and-ux-boost",
        "felgilab-wordpress-rebuild",
        "architecture-website-rebuild-and-seo-scan",
        "full-multilingual-website-development-and-seo-for-student-services",
      ],
    },
    {
      _type: "quoteFormBlock",
      _key: k("b"),
      title: "Wycena pozycjonowania strony firmy dekarskiej",
      subtitle: "Odpowiadam w ciągu dnia roboczego: co poprawiłbym najpierw na stronie i w wizytówce Google — i za jaką stałą cenę.",
      contextLabel: "Nazwa firmy albo strona",
      contextPlaceholder: "Link lub nazwa",
      buttonText: "Wyślij i poproś o wycenę",
      note: "Albo napisz na WhatsApp — odpowiadam równie szybko.",
      formVariant: "auto",
      quizQuestions: [
        { _key: k("z"), question: "Jakich zleceń chcecie więcej?", options: ["Wymiana pokrycia w domach", "Wymiana eternitu", "Naprawy i serwis dachów", "Dachy płaskie i hale"] },
        { _key: k("z"), question: "Skąd dziś przychodzą zlecenia?", options: ["Z poleceń", "Od firm budowlanych", "Z Google", "Z portali ze zleceniami"] },
      ],
    },
    {
      _type: "textContent",
      _key: k("b"),
      layout: "guide",
      content: [
        p("Zajmuję się pozycjonowaniem stron firm dekarskich i dekarzy pracujących z własną ekipą: strona, wizytówka Google i dane o wyszukiwaniach w Waszym regionie. Wynik liczę w zapytaniach o wycenę: wymiana pokrycia na domu z lat osiemdziesiątych, eternit do zdjęcia z dofinansowaniem z gminy, dach zerwany przez wichurę, membrana na hali."),

        h2("Pozycjonowanie firmy dekarskiej: frazy, którymi szukają właściciele domów i inwestorzy"),
        p("Mało kto wpisuje „firma dekarska”. Właściciel domu wpisuje problem albo materiał, a inwestor — rodzaj dachu i skalę:"),
        li("„wymiana pokrycia dachowego cena za m2”, „ile kosztuje nowy dach na dom 150 m2”"),
        li("„blachodachówka czy dachówka ceramiczna”, „papa termozgrzewalna na dach”, „membrana na dach płaski”"),
        li("„wymiana eternitu dofinansowanie”, „usuwanie azbestu z dachu”"),
        li("„naprawa dachu po wichurze”, „przeciekający dach co robić”, „dekarz [miasto]”"),
        p("Jedna podstrona „Usługi dekarskie” nie wygrywa żadnego z nich. Sprawdzam te frazy w danych wyszukiwania dla Waszego regionu i wybieram te, które strona realnie może wygrać."),

        h2("Wymiana pokrycia dachowego: podstrony z ceną za metr i rodzajem pokrycia"),
        p("Wymiana dachu to największe i najdłużej porównywane zlecenie w branży."),
        p("Inwestor porównuje cenę za metr kwadratowy, więc widełki zapisane tekstem — z informacją, co obejmują: demontaż, więźbę, łaty, obróbki blacharskie, rynny, wywóz — przyciągają tych, którzy u konkurencji ceny nie znaleźli."),
        h3("Blachodachówka, dachówka ceramiczna, papa i membrana: osobne podstrony materiałów"),
        p("Każde pokrycie, które montujecie, to osobne wyszukiwanie i osobna decyzja klienta. Podstrona materiału mówi, do jakiego dachu się nadaje, ile waży, jak długo wytrzymuje, ile kosztuje z montażem i pokazuje Wasze realizacje z tym pokryciem."),
        p("Porównania w rodzaju „blachodachówka czy dachówka” przyciągają klientów na długo przed wyceną."),

        h2("Wymiana eternitu i usuwanie azbestu z dofinansowaniem: osobna podstrona dekarza"),
        p("Na wielu domach w Polsce wciąż leży eternit, a program usuwania azbestu wyznacza horyzont do 2032 roku. Wiele gmin co roku dofinansowuje demontaż i utylizację, więc właściciele szukają razem: „wymiana eternitu z dofinansowaniem [gmina]”, „ile kosztuje zdjęcie eternitu”."),
        p("Podstrona wymiany eternitu wyjaśnia, jak wygląda demontaż i utylizacja, jakie dokumenty dostaje właściciel, jak zwykle wygląda wniosek o dofinansowanie w gminie i ile kosztuje nowe pokrycie po zdjęciu eternitu. Warunki naboru zależą od gminy, więc strona kieruje po szczegóły do urzędu, zamiast obiecywać kwotę."),

        h2("Naprawa dachu po wichurze: podstrona pilnych zgłoszeń i dokumentacji dla ubezpieczyciela"),
        p("Po każdej większej wichurze wyszukiwania „naprawa dachu po wichurze” i „zerwany dach co robić” rosną z dnia na dzień. Podstrona pilnych zgłoszeń pokazuje numer telefonu na górze, mówi, w jakim czasie zabezpieczacie dach, i opisuje dokumentację zdjęciową, której właściciel potrzebuje do zgłoszenia szkody."),
        p("Taka podstrona nie jest poradą w sprawie odszkodowania — opisuje Waszą pracę."),

        h2("Dachy płaskie, hale i obiekty firmowe: osobne podstrony dla klientów biznesowych"),
        p("Właściciel hali, wspólnota mieszkaniowa i zarządca budynku szukają inaczej niż właściciel domu: membrana PVC albo EPDM, papa termozgrzewalna, przeglądy okresowe, umowa serwisowa, referencje i terminy."),
        p("Osobna podstrona dachów płaskich z realizacjami w tej skali trafia do klienta, który wraca co kilka lat po przegląd i naprawę."),

        h2("Wizytówka Google firmy dekarskiej i zdjęcia realizacji"),
        p(
          "Przy „dekarz [miasto]” i „dekarz w pobliżu” telefon często wybiera mapa. Wizytówka potrzebuje właściwej kategorii, obszaru działania, listy usług i dużo zdjęć dachów przed i po, podpisanych miejscowością i rodzajem pokrycia."),
        p("Opinie, które wymieniają pracę — „wymiana eternitu na blachodachówkę, gmina Piaseczno” — pomagają pojawiać się na tę pracę. Mechanikę map opisuję na stronie ",
          link("pozycjonowanie lokalne", "/pl/oferty/pozycjonowanie-lokalne"),
          ".",
        ),

        h2("Sezonowość w pozycjonowaniu firmy dekarskiej: plan na cały rok"),
        p("Zapytania o wymianę dachu rosną wiosną, naprawy — po jesiennych i zimowych wichurach, a eternit — wokół naborów wniosków w gminach. Treści pod sezon muszą być gotowe kilka miesięcy wcześniej, bo nowe podstrony potrzebują czasu, żeby się pozycjonować."),
        p("Zimą jest czas na podstrony materiałów i realizacji, które zbierają ruch na wiosnę."),

        h2("Strona internetowa dla firmy dekarskiej i pozycjonowanie: od czego zacząć"),
        p(
          "Strona internetowa dla firmy dekarskiej z podstronami usług, galerią realizacji podpisanych miejscowością i formularzem, do którego można dołączyć zdjęcia dachu, to podstawa, bez której pozycjonowanie się nie zaczyna. Strony też buduję. Firmy, które obok dachów stawiają całe domy albo montują fotowoltaikę, mają osobne strony: ",
          link("pozycjonowanie strony firmy budującej domy", "/pl/pozycjonowanie-strony-firmy-budujacej-domy"),
          " i ",
          link("pozycjonowanie strony firmy fotowoltaicznej", "/pl/pozycjonowanie-strony-firmy-fotowoltaicznej"),
          ".",
        ),

        h2("Firma dekarska w ChatGPT i odpowiedziach AI (GEO, AEO)"),
        p("Coraz więcej osób pyta ChatGPT, Perplexity, Gemini albo przegląd od AI w Google: „ile kosztuje wymiana eternitu na blachodachówkę na domu 120 m²” albo „dekarz pod Krakowem, który robi dachy płaskie”. Asystent odpowiada z tego, co potrafi przeczytać i sprawdzić. Dla firmy dekarskiej optymalizacja pod odpowiedzi AI (GEO, AEO) oznacza:"),
        li("pokrycia, usługi, obszar działania i ceny za metr zapisane tekstem"),
        li("gwarancję, ubezpieczenie i certyfikaty montażowe na stronie, nie tylko w rozmowie"),
        li("dane strukturalne firmy dekarskiej z usługami"),
        li("te same dane na stronie, w wizytówce Google i w katalogach firm"),
        p(
          "Sprawdzam, jak asystenci opisują firmę przed pracą i po niej. Więcej na stronie ",
          link("widoczność w AI", "/pl/oferty/ai-seo-and-geo-optymalizacja"),
          ".",
        ),

        h2("Ile kosztuje pozycjonowanie strony firmy dekarskiej"),
        li("Audyt SEO strony i wizytówki Google: od 1000 zł jednorazowo, z poprawkami ułożonymi według wpływu."),
        li("Jednorazowe prace — podstrony pokryć i usług, eternit, naprawy, porządek w wizytówce, dane strukturalne: 1000–3000 zł."),
        li("Stałe pozycjonowanie firmy dekarskiej — nowe podstrony i realizacje, plan na sezon, widoczność w AI i raporty z zapytań: od 3500 zł miesięcznie, w największych miastach od 5500 zł."),
        p(
          "Pozycjonowanie dekarza jest trudniejsze niż w wielu branżach lokalnych, bo jedno zlecenie jest warte dużo i konkurencja o nie jest duża, więc stała praca zwykle się tu opłaca. Firmy budowlane mają osobną stronę: ",
          link("pozycjonowanie strony firmy budowlanej", "/pl/pozycjonowanie-strony-firmy-budowlanej"),
          ". Wszystkie ceny są w ",
          link("cenniku", "/pl/cennik"),
          ".",
        ),
      ],
    },
    {
      _type: "faqBlock",
      _key: k("b"),
      title: "Pozycjonowanie strony firmy dekarskiej: najczęstsze pytania",
      faq: {
        _type: "accordionBlock",
        items: [
          ["Ile kosztuje pozycjonowanie strony firmy dekarskiej?", "Audyt kosztuje od 1000 zł, jednorazowe prace 1000–3000 zł, a stałe pozycjonowanie od 3500 zł miesięcznie, w największych miastach od 5500 zł. Stałą cenę podaję po krótkim opisie firmy i regionu."],
          ["Czy podawać ceny za metr dachu na stronie?", "Tak, jako widełki z informacją, co obejmują. Inwestor i tak porównuje cenę za metr, a ceny zapisane tekstem cytują też asystenci AI."],
          ["Czy warto mieć osobną podstronę wymiany eternitu?", "Tak, jeśli wymieniacie eternit. To osobne wyszukiwanie, często połączone z pytaniem o dofinansowanie z gminy, i na wielu stronach dekarzy go brakuje."],
          ["Jak pojawić się na „dekarz w pobliżu”?", "Przez wizytówkę Google: właściwa kategoria, obszar działania, usługi, zdjęcia realizacji podpisane miejscowością i regularne opinie. Strona z podstronami usług wzmacnia wizytówkę."],
          ["Kiedy zacząć pozycjonowanie przed sezonem?", "Najlepiej jesienią albo zimą. Nowe podstrony potrzebują dwóch do czterech miesięcy, żeby się pozycjonować, więc praca zrobiona zimą przynosi zapytania wiosną."],
          ["Czy pisać na stronie o odszkodowaniach po wichurze?", "Opisujcie swoją pracę: zabezpieczenie dachu, naprawę i dokumentację zdjęciową. Porady w sprawie odszkodowań zostawcie ubezpieczycielowi albo prawnikowi."],
          ["Czy klienci znajdą firmę dekarską przez ChatGPT?", "Coraz częściej, jeśli jest co zacytować: pokrycia, usługi, obszar i ceny zapisane tekstem. ChatGPT, Perplexity i Gemini powtarzają to, co potrafią przeczytać i sprawdzić."],
          ["Czy pracujesz z firmami dekarskimi spoza Warszawy?", "Tak, z całej Polski. Pozycjonowanie robię zdalnie: strona, wizytówka i dane o wyszukiwaniach w Waszym regionie."],
        ].map(([question, answer]) => ({ _key: k("q"), question, answer: [p(answer)] })),
      },
    },
    {
      _type: "textContent",
      _key: k("b"),
      content: [
        h2("Zamów pozycjonowanie strony firmy dekarskiej: co mi wysłać"),
        p(
          "Wyślijcie stronę, link do wizytówki Google, region, w którym pracujecie, i rodzaje dachów, których chcecie więcej. Odpowiem, co poprawiłbym najpierw, i podam stałą cenę. Skorzystajcie z ",
          link("formularza powyżej", "#quote"),
          " albo napiszcie na ",
          link("WhatsApp", "https://wa.me/48786517446"),
          ".",
        ),
      ],
    },
  ],
};
